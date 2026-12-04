/* ==========================================================================
   js-runner.worker.js — chạy code JavaScript của người học, cách ly khỏi UI

   Worker cổ điển (không phải module) để tải được cả từ file lẫn từ blob.

   Giới hạn an toàn (roadmap §17 "Safe code execution"):
     • Timeout do main thread áp đặt bằng worker.terminate()
     • Giới hạn số dòng và tổng ký tự output
     • Không có network: fetch/XHR/WebSocket bị vô hiệu hoá bên trong worker
     • Không truy cập DOM (bản chất của worker)
   ========================================================================== */

/* eslint-env worker */

var MAX_LINES = 400;
var MAX_CHARS = 20000;

/* ---------- Chặn network từ code người học ---------- */
(function lockdown() {
  function blocked(name) {
    return function () {
      throw new Error(
        name + ' bị chặn trong Code Lab. Lesson chạy hoàn toàn offline — ' +
        'không có lesson nào cần gọi mạng.'
      );
    };
  }
  try { self.fetch = blocked('fetch'); } catch (e) {}
  try { self.XMLHttpRequest = blocked('XMLHttpRequest'); } catch (e) {}
  try { self.WebSocket = blocked('WebSocket'); } catch (e) {}
  try { self.importScripts = blocked('importScripts'); } catch (e) {}
  try { self.EventSource = blocked('EventSource'); } catch (e) {}
})();

/* ---------- Thu output ---------- */
function makeCollector() {
  var lines = [];
  var chars = 0;
  var truncated = false;

  function fmt(v, depth) {
    depth = depth || 0;
    if (v === null) return 'null';
    if (v === undefined) return 'undefined';
    var t = typeof v;
    if (t === 'string') return depth === 0 ? v : JSON.stringify(v);
    if (t === 'number' || t === 'boolean' || t === 'bigint') return String(v);
    if (t === 'function') return '[Function ' + (v.name || 'anonymous') + ']';
    if (t === 'symbol') return String(v);
    if (v instanceof Error) return v.name + ': ' + v.message;
    if (depth > 4) return '…';
    if (Array.isArray(v)) {
      if (v.length > 100) {
        return '[' + v.slice(0, 100).map(function (x) { return fmt(x, depth + 1); }).join(', ') + `, …${v.length - 100} nữa]`;
      }
      return '[' + v.map(function (x) { return fmt(x, depth + 1); }).join(', ') + ']';
    }
    if (v instanceof Map) return 'Map(' + v.size + ')';
    if (v instanceof Set) return 'Set(' + v.size + ')';
    try {
      var keys = Object.keys(v);
      if (!keys.length) return '{}';
      return '{ ' + keys.slice(0, 40).map(function (k) {
        return k + ': ' + fmt(v[k], depth + 1);
      }).join(', ') + (keys.length > 40 ? ', …' : '') + ' }';
    } catch (e) {
      return String(v);
    }
  }

  function push(kind, args) {
    if (lines.length >= MAX_LINES || chars >= MAX_CHARS) {
      truncated = true;
      return;
    }
    var text = Array.prototype.map.call(args, function (a) { return fmt(a, 0); }).join(' ');
    if (text.length > 2000) text = text.slice(0, 2000) + ' …(dòng bị cắt)';
    chars += text.length;
    lines.push({ kind: kind, text: text });
  }

  return {
    console: {
      log:   function () { push('out', arguments); },
      info:  function () { push('info', arguments); },
      warn:  function () { push('warn', arguments); },
      error: function () { push('err', arguments); },
      debug: function () { push('out', arguments); },
      table: function () { push('out', arguments); },
    },
    result: function () {
      return { lines: lines, truncated: truncated };
    },
    fmt: fmt,
  };
}

/* ---------- So sánh sâu cho test ---------- */
function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a === 'number' && typeof b === 'number') {
    if (Number.isNaN(a) && Number.isNaN(b)) return true;
    // Dung sai cho số thực, để 0.1+0.2 === 0.3 không làm test fail oan.
    if (!Number.isInteger(a) || !Number.isInteger(b)) return Math.abs(a - b) < 1e-9;
    return false;
  }
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  var ka = Object.keys(a);
  var kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  for (var i = 0; i < ka.length; i++) {
    if (!Object.prototype.hasOwnProperty.call(b, ka[i])) return false;
    if (!deepEqual(a[ka[i]], b[ka[i]])) return false;
  }
  return true;
}

/* ---------- Chạy ---------- */
self.onmessage = function (e) {
  var msg = e.data || {};
  var code = String(msg.code || '');
  var tests = Array.isArray(msg.tests) ? msg.tests : [];
  var mode = msg.mode || 'run';

  var col = makeCollector();
  var started = Date.now();

  var payload = {
    ok: false,
    output: { lines: [], truncated: false },
    tests: [],
    error: null,
    ms: 0,
  };

  // Hàm assert để người học dùng trực tiếp trong code.
  var assertCount = 0;
  function assert(cond, message) {
    assertCount++;
    if (!cond) throw new Error('AssertionError: ' + (message || 'assert thất bại'));
  }

  var scope;
  try {
    /* Code người học chạy trong một Function, nhận console/assert được tiêm vào.
       Không dùng eval trực tiếp, nên code không thấy biến cục bộ của worker. */
    var factory = new Function(
      'console', 'assert',
      '"use strict";\n' + code + '\n;return (typeof __exports__ !== "undefined") ? __exports__ : this;'
    );
    scope = factory.call(Object.create(null), col.console, assert);
    payload.ok = true;
  } catch (err) {
    payload.error = {
      name: (err && err.name) || 'Error',
      message: (err && err.message) || String(err),
      stack: err && err.stack ? String(err.stack).split('\n').slice(0, 4).join('\n') : '',
    };
    payload.output = col.result();
    payload.ms = Date.now() - started;
    payload.assertCount = assertCount;
    self.postMessage(payload);
    return;
  }

  /* ---------- Chạy test ----------
     Mỗi test phải chạy lại toàn bộ code để có scope riêng, nghĩa là các lệnh
     console.log ở cấp cao nhất cũng chạy lại theo. Nếu dùng chung collector
     thì người học thấy output của mình lặp lại 4–5 lần và tưởng code chạy
     sai. Nên phần test dùng console câm: chỉ giữ output của lần chạy chính. */
  var quiet = { log(){}, info(){}, warn(){}, error(){}, debug(){}, table(){} };

  if (mode === 'test' && tests.length) {
    for (var i = 0; i < tests.length; i++) {
      var t = tests[i];
      var row = { name: t.name || t.call, pass: false, detail: '' };
      try {
        /* Mỗi test là một biểu thức JS, chạy trong cùng scope với code người học
           bằng cách ghép lại rồi trả về giá trị biểu thức. */
        var runner = new Function(
          'console', 'assert',
          '"use strict";\n' + code + '\n;return (' + t.call + ');'
        );
        var got = runner.call(Object.create(null), quiet, assert);

        if (Object.prototype.hasOwnProperty.call(t, 'expect')) {
          row.pass = deepEqual(got, t.expect);
          if (!row.pass) {
            row.detail = 'kỳ vọng ' + col.fmt(t.expect, 1) + ', nhận được ' + col.fmt(got, 1);
          }
        } else {
          row.pass = !!got;
          if (!row.pass) row.detail = 'biểu thức trả về ' + col.fmt(got, 1);
        }
      } catch (err2) {
        row.pass = false;
        row.detail = ((err2 && err2.name) || 'Error') + ': ' + ((err2 && err2.message) || String(err2));
      }
      payload.tests.push(row);
    }
  }

  payload.output = col.result();
  payload.ms = Date.now() - started;
  payload.assertCount = assertCount;
  self.postMessage(payload);
};
