/* ==========================================================================
   runner.js — phía main thread của Code Lab

   Mỗi lần chạy tạo một worker mới và huỷ nó sau khi xong, nên:
     • Timeout cứng — treo vòng lặp vô hạn không làm đứng UI
     • Mỗi lần chạy bắt đầu từ môi trường sạch, không rò state giữa các lần
   ========================================================================== */

const WORKER_URL = new URL('../workers/js-runner.worker.js', import.meta.url);
export const DEFAULT_TIMEOUT = 4000;

let blobUrl = null;
let workerMode = 'file'; // 'file' | 'blob' | 'unavailable'

/** Dự phòng cho môi trường không tải được worker từ URL file. */
async function getBlobUrl() {
  if (blobUrl) return blobUrl;
  const res = await fetch(WORKER_URL);
  if (!res.ok) throw new Error('Không tải được worker');
  const src = await res.text();
  blobUrl = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
  return blobUrl;
}

async function spawn() {
  if (workerMode === 'file') {
    try { return new Worker(WORKER_URL); }
    catch { workerMode = 'blob'; }
  }
  if (workerMode === 'blob') {
    try { return new Worker(await getBlobUrl()); }
    catch { workerMode = 'unavailable'; }
  }
  throw new Error('Trình duyệt này không tạo được Web Worker, nên Code Lab không chạy được ở đây.');
}

/**
 * Chạy code JavaScript, tuỳ chọn kèm test.
 * Luôn resolve (không bao giờ reject) để UI chỉ có một đường xử lý.
 *
 * @returns {Promise<{ok, output:{lines,truncated}, tests:[], error, ms, timedOut}>}
 */
export function runJs(code, { tests = [], timeout = DEFAULT_TIMEOUT, mode } = {}) {
  const runMode = mode || (tests.length ? 'test' : 'run');

  return new Promise((resolve) => {
    let settled = false;
    let worker = null;
    let timer = null;

    const finish = (payload) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (worker) { try { worker.terminate(); } catch { /* đã chết */ } }
      resolve(payload);
    };

    const fail = (message, extra = {}) =>
      finish({
        ok: false,
        output: { lines: [], truncated: false },
        tests: [],
        error: { name: 'RunnerError', message, stack: '' },
        ms: 0,
        timedOut: false,
        ...extra,
      });

    spawn()
      .then((w) => {
        if (settled) { try { w.terminate(); } catch {} return; }
        worker = w;

        worker.onmessage = (e) => finish({ timedOut: false, ...e.data });

        worker.onerror = (e) => {
          e.preventDefault?.();
          fail(e.message || 'Worker gặp lỗi không xác định');
        };

        timer = setTimeout(() => {
          finish({
            ok: false,
            output: { lines: [], truncated: false },
            tests: [],
            error: {
              name: 'TimeoutError',
              message:
                `Code chạy quá ${timeout} ms nên đã bị dừng. ` +
                'Nguyên nhân phổ biến nhất là vòng lặp vô hạn — kiểm tra xem điều kiện dừng có bao giờ thành false không.',
              stack: '',
            },
            ms: timeout,
            timedOut: true,
          });
        }, timeout);

        worker.postMessage({ code: String(code || ''), tests, mode: runMode });
      })
      .catch((err) => fail(err.message || 'Không khởi tạo được runner'));
  });
}

/** Code Lab có dùng được trong môi trường này không? */
export function runnerAvailable() {
  return typeof Worker !== 'undefined' && workerMode !== 'unavailable';
}

/* ---------- Bài tập JavaScript chạy được trong Code Lab ----------
   Curriculum dạy Python (roadmap §17), nhưng Release 1 chỉ chạy JavaScript
   trong browser. Nên Code Lab có bộ drill JS riêng, song song với các khái
   niệm của Foundation, để người học có phản hồi tức thì. Python chạy trong
   browser qua Pyodide thuộc Release 2; lab Python hiện làm trên máy người học
   — và đó cũng chính là mục tiêu của tuần 1–3 (dùng được editor và terminal). */
export const JS_DRILLS = [
  {
    id: 'drill-vars',
    week: 2,
    title: 'Biến và kiểu dữ liệu',
    concept: 'Tương ứng bài f-w2-l1 và f-w2-l2 (Python) — ở đây viết bằng JavaScript.',
    brief: 'Viết hàm `describe(name, age)` trả về chuỗi dạng `"Ken is 20"`.',
    starter:
      '// Trả về chuỗi: tên, chữ " is ", rồi tuổi\nfunction describe(name, age) {\n  // TODO: dùng template literal `${}`\n  return "";\n}\n\nconsole.log(describe("Ken", 20));\n',
    tests: [
      { name: 'describe("Ken", 20) → "Ken is 20"', call: 'describe("Ken", 20)', expect: 'Ken is 20' },
      { name: 'describe("Mai", 7) → "Mai is 7"', call: 'describe("Mai", 7)', expect: 'Mai is 7' },
      { name: 'tuổi 0 vẫn hoạt động', call: 'describe("Zero", 0)', expect: 'Zero is 0' },
    ],
    explainQuestion: 'Vì sao `"20" + 5` cho "205" nhưng `20 + 5` cho 25?',
  },
  {
    id: 'drill-conditions',
    week: 3,
    title: 'Điều kiện',
    concept: 'Tương ứng tuần 3 — if/elif/else và and/or.',
    brief: 'Viết `grade(score)` trả về "A" (≥90), "B" (≥80), "C" (≥70), "D" (≥50), còn lại "F".',
    starter:
      'function grade(score) {\n  // TODO: kiểm tra từ điểm CAO xuống thấp\n  return "F";\n}\n\nconsole.log(grade(85));\n',
    tests: [
      { name: '95 → A', call: 'grade(95)', expect: 'A' },
      { name: '90 → A (biên)', call: 'grade(90)', expect: 'A' },
      { name: '85 → B', call: 'grade(85)', expect: 'B' },
      { name: '70 → C (biên)', call: 'grade(70)', expect: 'C' },
      { name: '50 → D (biên)', call: 'grade(50)', expect: 'D' },
      { name: '30 → F', call: 'grade(30)', expect: 'F' },
    ],
    explainQuestion: 'Nếu đặt `score >= 50` lên dòng đầu thì chuyện gì xảy ra với điểm 95?',
  },
  {
    id: 'drill-loops',
    week: 4,
    title: 'Vòng lặp',
    concept: 'Tương ứng tuần 4 — for, range và accumulator.',
    brief: 'Viết `sumTo(n)` trả về tổng các số từ 1 tới n. `sumTo(0)` phải trả về 0.',
    starter:
      'function sumTo(n) {\n  let total = 0;\n  // TODO: vòng lặp từ 1 tới n\n  return total;\n}\n\nconsole.log(sumTo(5));\n',
    tests: [
      { name: 'sumTo(5) → 15', call: 'sumTo(5)', expect: 15 },
      { name: 'sumTo(1) → 1', call: 'sumTo(1)', expect: 1 },
      { name: 'sumTo(0) → 0 (edge case)', call: 'sumTo(0)', expect: 0 },
      { name: 'sumTo(100) → 5050', call: 'sumTo(100)', expect: 5050 },
    ],
    explainQuestion: 'Vòng lặp của bạn chạy bao nhiêu lần khi n = 5, và vì sao `sumTo(0)` không chạy lần nào?',
  },
  {
    id: 'drill-functions',
    week: 5,
    title: 'Hàm và return',
    concept: 'Tương ứng tuần 5 — một hàm một việc, luôn có return.',
    brief: 'Viết `isEven(n)` và `applyDiscount(price, pct)`. Giá âm hoặc pct ngoài 0–100 phải xử lý an toàn.',
    starter:
      'function isEven(n) {\n  // TODO\n  return false;\n}\n\nfunction applyDiscount(price, pct) {\n  // TODO: guard clause trước, rồi tính\n  return price;\n}\n',
    tests: [
      { name: 'isEven(4) → true', call: 'isEven(4)', expect: true },
      { name: 'isEven(7) → false', call: 'isEven(7)', expect: false },
      { name: 'isEven(0) → true', call: 'isEven(0)', expect: true },
      { name: 'isEven(-2) → true', call: 'isEven(-2)', expect: true },
      { name: 'giảm 10% của 100 → 90', call: 'applyDiscount(100, 10)', expect: 90 },
      { name: 'giảm 0% giữ nguyên giá', call: 'applyDiscount(100, 0)', expect: 100 },
      { name: 'giá âm → 0 (guard clause)', call: 'applyDiscount(-50, 10)', expect: 0 },
      { name: 'pct > 100 → giữ nguyên giá', call: 'applyDiscount(100, 150)', expect: 100 },
    ],
    explainQuestion: 'Guard clause của bạn chặn những đầu vào nào, và vì sao chúng cần bị chặn?',
  },
  {
    id: 'drill-arrays',
    week: 6,
    title: 'Mảng và object',
    concept: 'Tương ứng tuần 6 — list, dict và lọc dữ liệu.',
    brief: 'Viết `total(items)` cộng trường `amount`, và `expensive(items, min)` trả về mảng các món đắt hơn min.',
    starter:
      '// items: [{ name: "Cafe", amount: 5 }, ...]\nfunction total(items) {\n  // TODO: mảng rỗng phải trả về 0\n  return 0;\n}\n\nfunction expensive(items, min) {\n  // TODO: trả về MẢNG MỚI, không sửa items\n  return [];\n}\n',
    tests: [
      { name: 'total mảng rỗng → 0', call: 'total([])', expect: 0 },
      { name: 'total 2 món → 15', call: 'total([{name:"a",amount:5},{name:"b",amount:10}])', expect: 15 },
      { name: 'expensive lọc đúng', call: 'expensive([{name:"a",amount:5},{name:"b",amount:20}], 10)', expect: [{ name: 'b', amount: 20 }] },
      { name: 'expensive không khớp → mảng rỗng', call: 'expensive([{name:"a",amount:5}], 10)', expect: [] },
      { name: 'expensive không sửa mảng gốc', call: '(() => { const xs=[{name:"a",amount:5}]; expensive(xs,1); return xs.length; })()', expect: 1 },
    ],
    explainQuestion: 'Vì sao tạo mảng mới an toàn hơn là xoá phần tử khỏi mảng đang lặp qua?',
  },
  {
    id: 'drill-stack',
    week: 11,
    title: 'Stack: kiểm tra ngoặc cân bằng',
    concept: 'Tương ứng bài core-w11-l2 — stack LIFO.',
    brief: 'Viết `isBalanced(s)` trả về true nếu chuỗi ngoặc `()[]{}` cân bằng và đúng loại.',
    starter:
      'function isBalanced(s) {\n  const stack = [];\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  // TODO: ngoặc mở thì push; ngoặc đóng thì so với đỉnh stack\n  return stack.length === 0;\n}\n',
    tests: [
      { name: 'chuỗi rỗng → true', call: 'isBalanced("")', expect: true },
      { name: '"()" → true', call: 'isBalanced("()")', expect: true },
      { name: '"([{}])" → true', call: 'isBalanced("([{}])")', expect: true },
      { name: '"(]" → false (sai loại)', call: 'isBalanced("(]")', expect: false },
      { name: '"(()" → false (thiếu đóng)', call: 'isBalanced("(()")', expect: false },
      { name: '")(" → false (đóng trước mở)', call: 'isBalanced(")(")', expect: false },
      { name: 'bỏ qua ký tự khác', call: 'isBalanced("a(b)c")', expect: true },
    ],
    explainQuestion: 'Vì sao đếm số ngoặc mở và đóng là không đủ? Cho một ví dụ mà cách đếm sai.',
  },
];

export const findDrill = (id) => JS_DRILLS.find((d) => d.id === id) || null;
export const drillsForWeek = (week) => JS_DRILLS.filter((d) => d.week <= week);
