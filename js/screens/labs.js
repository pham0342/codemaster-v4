/* ==========================================================================
   labs.js — Code Lab (JavaScript) và SQL Lab (SQLite WASM)

   Cả hai chạy hoàn toàn trong máy người học:
     • Code Lab: Web Worker, có timeout, không mạng, không DOM
     • SQL Lab: SQLite WASM đã vendor, database riêng, reset về seed được

   Sau khi dùng AI để sinh code, app BẮT người học chạy test và trả lời câu
   hỏi giải thích trước khi tính là xong (roadmap §17, ba cổng Understand /
   Verify / Own).
   ========================================================================== */

import { $, esc, mini, hl, toast, sfx, el, scrollTop, confirmDialog } from '../core/ui.js';
import { S, save, addXp, addEvidence } from '../core/state.js';
import { dbGet, dbSet } from '../core/db.js';
import { runJs, runnerAvailable, JS_DRILLS, findDrill } from '../engine/runner.js';
import { initSql, runSql, readSchema, resetDb, sqlReady } from '../engine/sqlengine.js';
import { DATABASES, findDatabase } from '../data/sqlseeds.js';
import { askAgent } from '../engine/agents.js';
import { currentWeek } from '../data/curriculum.js';

let tab = 'code';

/* Code Lab */
let drillId = null;
let code = '';
let lastRun = null;
let explainOpen = false;
/* Hai timer riêng: nếu dùng chung, chuyển tab Code ↔ SQL sẽ huỷ mất lần
   autosave đang chờ của tab kia và người học mất code vừa gõ. */
let codeSaveTimer = null;
let sqlSaveTimer = null;

let codePane = 'brief';   // 'brief' | 'code' | 'out'

/* SQL Lab */
let dbId = null;
let sqlText = '';
let sqlResult = null;
let openTables = new Set();

export function renderLabs(nav, sub) {
  if (sub === 'code' || sub === 'sql') tab = sub;
  const stage = $('#stage');

  stage.innerHTML = `
    <div class="wrap">
      <div class="seg" id="lab-seg">
        <button data-t="code" class="${tab === 'code' ? 'act' : ''}">💻 Code Lab</button>
        <button data-t="sql" class="${tab === 'sql' ? 'act' : ''}">🗄️ SQL Lab</button>
      </div>
      <div id="lab-body"></div>
    </div>`;

  $('#lab-seg').querySelectorAll('[data-t]').forEach((b) => {
    b.onclick = () => { tab = b.dataset.t; sfx.tap(); renderLabs(nav); scrollTop(); };
  });

  if (tab === 'code') { renderCodeLab(nav); }
  else { $('#stage').classList.remove('lab-open'); renderSqlLab(nav); }
}

/* ==========================================================================
   CODE LAB
   ========================================================================== */

/** Đổi pane mà không vẽ lại cả màn hình — giữ nguyên con trỏ trong editor. */
function showCodePane(p) {
  codePane = p;
  for (const [id, key] of [['pane-brief', 'brief'], ['pane-code', 'code'], ['pane-out', 'out']]) {
    const el = $(`#${id}`);
    if (el) el.classList.toggle('on', key === p);
  }
  const tabs = $('#code-tabs');
  if (tabs) tabs.querySelectorAll('[data-p]').forEach((b) => b.classList.toggle('act', b.dataset.p === p));
  scrollTop();
}

function setResultBadge(kind, text) {
  const b = $('#res-badge');
  if (!b) return;
  b.className = kind ? `result-badge ${kind}` : '';
  b.textContent = text || '';
}

async function renderCodeLab(nav) {
  const root = $('#lab-body');
  const week = currentWeek();
  const available = JS_DRILLS.filter((d) => d.week <= Math.max(week, 2));
  const list = available.length ? available : JS_DRILLS.slice(0, 1);

  if (!drillId || !list.find((d) => d.id === drillId)) {
    drillId = S.labs.lastCodeDrill && list.find((d) => d.id === S.labs.lastCodeDrill)
      ? S.labs.lastCodeDrill
      : list[0].id;
    code = '';
  }
  const drill = findDrill(drillId);

  if (!code) {
    const saved = await dbGet('files', `drill:${drillId}`);
    code = saved?.code || drill.starter;
  }

  /* Ba tab: Đề bài · Code · Kết quả. Trên điện thoại không thể vừa đọc đề,
     vừa gõ code, vừa xem output trên một màn hình — chia tab để mỗi lúc chỉ
     có một việc, và nút Chạy luôn nằm cố định dưới cùng. */
  $('#stage').classList.add('lab-open');

  root.innerHTML = `
    <div class="seg" id="code-tabs">
      <button data-p="brief" class="${codePane === 'brief' ? 'act' : ''}">📋 Đề bài</button>
      <button data-p="code" class="${codePane === 'code' ? 'act' : ''}">💻 Code</button>
      <button data-p="out" class="${codePane === 'out' ? 'act' : ''}">
        Kết quả<span id="res-badge"></span>
      </button>
    </div>

    <!-- ĐỀ BÀI -->
    <div class="lab-pane ${codePane === 'brief' ? 'on' : ''}" id="pane-brief">
      <label class="label">Bài drill</label>
      <select class="input" id="drill-pick">
        ${list.map((d) => `<option value="${esc(d.id)}" ${d.id === drillId ? 'selected' : ''}>Tuần ${d.week} · ${esc(d.title)}</option>`).join('')}
      </select>

      <div class="card mt">
        <div class="card-title">🎯 ${esc(drill.title)}</div>
        <p class="small">${mini(drill.brief)}</p>
        <div class="xsmall dim mt-s">${esc(drill.concept)}</div>
      </div>

      <div class="sec-label">Test sẽ chấm những gì</div>
      <div class="card flat">
        ${drill.tests.map((t) => `<div class="kv"><span class="k">${esc(t.name)}</span></div>`).join('')}
      </div>

      ${!runnerAvailable() ? `
        <div class="note bad"><span class="ni">🚫</span><div>
          Trình duyệt này không tạo được Web Worker, nên phần chạy code không hoạt động ở đây.
          Bài học và SQL Lab vẫn bình thường.
        </div></div>` : ''}

      <div class="note plain"><span class="ni">🐍</span><div>
        Bài học dạy <strong class="strongtx">Python</strong>, và lab Python bạn làm trên máy mình —
        đó là chủ ý, vì dùng được terminal thật là mục tiêu của tuần 1–3.
        Chỗ này chạy <strong class="strongtx">JavaScript</strong> để bạn có phản hồi tức thì cho cùng những khái niệm đó.
      </div></div>
    </div>

    <!-- CODE -->
    <div class="lab-pane ${codePane === 'code' ? 'on' : ''}" id="pane-code">
      <div class="editor-wrap">
        <div class="editor-bar">
          <span class="fname">${esc(drill.id)}.js</span>
          <span class="saved" id="save-flag"></span>
        </div>
        <div class="editor-scroll">
          <div class="gutter" id="gutter"></div>
          <textarea class="editor-ta" id="editor" spellcheck="false" autocapitalize="off"
            autocorrect="off" wrap="off" aria-label="Code editor">${esc(code)}</textarea>
        </div>
      </div>
      <div class="btn-row mt-s">
        <button class="btn btn-ghost btn-s" id="btn-reset">↺ Về code mẫu</button>
        <button class="btn btn-ghost btn-s" id="btn-review">🧐 Nhờ Reviewer</button>
      </div>
    </div>

    <!-- KẾT QUẢ -->
    <div class="lab-pane ${codePane === 'out' ? 'on' : ''}" id="pane-out">
      <div class="sec-label">Output</div>
      <div class="console" id="console"><span class="c-empty">Bấm Chạy để xem kết quả.</span></div>
      <button class="btn btn-ghost btn-s btn-full mt-s" id="btn-explain">🔍 Giải thích lỗi này</button>
      <div id="test-host"></div>
      <div id="agent-host"></div>
      <div id="explain-host"></div>
    </div>

    <div class="lab-actions">
      <div class="lab-actions-inner">
        <button class="btn btn-g" id="btn-run">▶ Chạy</button>
        <button class="btn btn-blue" id="btn-test">✓ Chấm bài (${drill.tests.length})</button>
      </div>
    </div>
  `;

  $('#code-tabs').querySelectorAll('[data-p]').forEach((b) => {
    b.onclick = () => { showCodePane(b.dataset.p); sfx.tap(); };
  });

  const ta = $('#editor');
  const gutter = $('#gutter');

  const syncGutter = () => {
    const n = ta.value.split('\n').length;
    gutter.innerHTML = Array.from({ length: n }, (_, i) => i + 1).join('<br>');
  };
  /* Cờ "đã lưu" chỉ là trang trí: người học có thể rời tab trước khi debounce
     chạy xong, nên mọi lần chạm DOM sau await đều phải kiểm tra node còn sống.
     Việc ghi vào IndexedDB thì vẫn phải hoàn tất dù màn hình đã đổi. */
  const flag = (text) => { const f = $('#save-flag'); if (f) f.textContent = text; };
  const autosave = () => {
    clearTimeout(codeSaveTimer);
    flag('');
    const snapshot = ta.value;
    const forDrill = drillId;
    codeSaveTimer = setTimeout(async () => {
      await dbSet('files', `drill:${forDrill}`, { code: snapshot, at: Date.now() });
      flag('✓ đã lưu');
      setTimeout(() => flag(''), 1600);
    }, 700);
  };

  ta.oninput = () => { code = ta.value; syncGutter(); autosave(); };
  ta.onscroll = () => { gutter.scrollTop = ta.scrollTop; };
  ta.onkeydown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const s = ta.selectionStart;
      ta.setRangeText('  ', s, ta.selectionEnd, 'end');
      code = ta.value;
      autosave();
    }
  };
  syncGutter();

  $('#drill-pick').onchange = async (e) => {
    drillId = e.target.value;
    S.labs.lastCodeDrill = drillId;
    save();
    code = '';
    lastRun = null;
    explainOpen = false;
    renderCodeLab(nav);
  };

  $('#btn-run').onclick = () => { showCodePane('out'); execute(drill, false); };
  $('#btn-test').onclick = () => { showCodePane('out'); execute(drill, true); };

  $('#btn-reset').onclick = async () => {
    const ok = await confirmDialog({
      title: 'Reset về starter code?',
      body: 'Code bạn đang viết sẽ bị thay bằng starter code ban đầu.',
      okText: 'Reset',
      danger: true,
    });
    if (!ok) return;
    code = drill.starter;
    await dbSet('files', `drill:${drillId}`, { code, at: Date.now() });
    renderCodeLab(nav);
  };

  $('#btn-explain').onclick = () => {
    const errText = lastRun?.error
      ? `${lastRun.error.name}: ${lastRun.error.message}`
      : (lastRun?.tests || []).filter((t) => !t.pass).map((t) => t.detail).join('\n');
    if (!errText) { toast('Chưa có lỗi nào để giải thích — bấm Run hoặc Test trước', '', 2600); return; }
    showAgent('debugger', errText);
  };

  $('#btn-review').onclick = () => showAgent('reviewer', ta.value);
}

async function execute(drill, withTests) {
  const ta = $('#editor');
  const out = $('#console');
  if (!ta || !out) return;
  out.innerHTML = '<span class="c-empty">Đang chạy…</span>';
  const host0 = $('#test-host');
  if (host0) host0.innerHTML = '';

  const res = await runJs(ta.value, { tests: withTests ? drill.tests : [] });
  lastRun = res;

  /* Gặp lỗi thật là tín hiệu mở khoá Debugger trong Trợ lý AI — agent đó chỉ
     có ích khi người học đã có lỗi để mang sang. */
  if (res.error || res.tests.some((t) => !t.pass)) {
    if (!S.labs.sawError) { S.labs.sawError = true; save(); }
  }
  if (!S.labs.ranCode) { S.labs.ranCode = true; save(); }

  // Người học có thể đã chuyển tab trong lúc code chạy; kết quả vẫn được ghi
  // vào lastRun nhưng không còn chỗ để vẽ.
  if (!document.body.contains(out)) return;

  /* Console */
  let html = '';
  for (const l of res.output.lines) {
    const cls = { out: 'c-out', err: 'c-err', warn: 'c-warn', info: 'c-info' }[l.kind] || 'c-out';
    html += `<div class="${cls}">${esc(l.text)}</div>`;
  }
  if (res.output.truncated) html += '<div class="c-meta">… output bị cắt vì quá dài</div>';
  if (res.error) {
    html += `<div class="c-err">${esc(res.error.name)}: ${esc(res.error.message)}</div>`;
    if (res.error.stack) html += `<div class="c-meta">${esc(res.error.stack)}</div>`;
  }
  if (!html) html = '<span class="c-empty">Code chạy xong nhưng không in gì ra. Dùng console.log() để xem giá trị.</span>';
  html += `<div class="c-meta">${res.ms} ms${res.timedOut ? ' · đã bị dừng vì quá thời gian' : ''}${res.assertCount ? ` · ${res.assertCount} assert` : ''}</div>`;
  out.innerHTML = html;

  if (res.error) { sfx.no(); setResultBadge('no', 'lỗi'); }
  else if (!withTests) setResultBadge('', '');

  /* Test */
  if (withTests && res.tests.length) {
    const passed = res.tests.filter((t) => t.pass).length;
    const all = passed === res.tests.length;
    setResultBadge(all ? 'ok' : 'no', `${passed}/${res.tests.length}`);

    const testHost = $('#test-host');
    if (!testHost) return;
    testHost.innerHTML = `
      <div class="sec-label">Test — ${passed}/${res.tests.length} pass</div>
      ${res.tests.map((t) => `
        <div class="test-row ${t.pass ? 'pass' : 'fail'}">
          <span class="ti">${t.pass ? '✓' : '✕'}</span>
          <span class="tn">${esc(t.name)}${t.detail ? `<div class="tdetail">${esc(t.detail)}</div>` : ''}</span>
        </div>`).join('')}
      ${all ? '' : '<div class="hidden-tests-note">Sửa code rồi bấm Test lại. Mỗi test fail đều nói rõ kỳ vọng và thực tế.</div>'}
    `;

    if (all) {
      sfx.done();
      if (!S.labs.drillsPassed) S.labs.drillsPassed = {};
      const firstTime = !S.labs.drillsPassed[drill.id];
      if (firstTime) {
        S.labs.drillsPassed[drill.id] = true;
        addXp('practice', 2);
        addEvidence('programming', 'apply', 2);
        save();
      }
      showExplainGate(drill, firstTime);
    } else {
      sfx.no();
      explainOpen = false;
      const eh = $('#explain-host');
      if (eh) eh.innerHTML = '';
    }
  }
}

/* Cổng "Explain": pass test chưa đủ — phải giải thích được mới tính (§15). */
function showExplainGate(drill, firstTime) {
  if (explainOpen) return;
  explainOpen = true;
  const host = $('#explain-host');
  if (!host) return;
  const key = `explain:${drill.id}`;
  const already = S.labs.explained && S.labs.explained[drill.id];

  host.innerHTML = `
    <div class="card" style="border-color:var(--gold)">
      <div class="card-title">🧠 Cổng Understand</div>
      <p class="small">Test pass hết rồi. Nhưng bài chỉ được tính <strong class="strongtx">mastered</strong> khi bạn giải thích được nó — nếu không, bạn chỉ đang thử cho tới khi may mắn.</p>
      <div class="note info"><span class="ni">❓</span><div>${mini(drill.explainQuestion)}</div></div>
      <textarea class="input" id="exp-ta" rows="4" placeholder="Giải thích bằng lời của bạn (tiếng Việt cũng được)…"></textarea>
      <div class="row between mt-s">
        <span class="xsmall dim" id="exp-count">0 / 20 từ</span>
        <button class="btn btn-s btn-g" id="exp-go" disabled>Xong</button>
      </div>
      ${already ? '<div class="xsmall dim mt-s">✓ Bạn đã giải thích bài này trước đó.</div>' : ''}
    </div>`;

  const ta = $('#exp-ta');
  const c = $('#exp-count');
  const go = $('#exp-go');
  ta.oninput = () => {
    const n = ta.value.trim().split(/\s+/).filter(Boolean).length;
    c.textContent = `${n} / 20 từ`;
    c.style.color = n >= 20 ? 'var(--g)' : 'var(--tx3)';
    go.disabled = n < 20;
  };
  go.onclick = async () => {
    if (!S.labs.explained) S.labs.explained = {};
    S.labs.explained[drill.id] = ta.value.trim().slice(0, 1200);
    addEvidence('programming', 'explain', 1);
    addXp('english');
    save();
    await dbSet('files', key, { text: ta.value, at: Date.now() });
    sfx.level();
    toast('Đã ghi nhận — giờ bài này mới tính là hiểu 🧠', 'g', 3000);
    host.innerHTML = `<div class="note tip"><span class="ni">✅</span><div>Cổng Understand đã qua. ${firstTime ? '+XP đã được cộng.' : ''}</div></div>`;
  };
}

/* ---------- Hiện kết quả agent trong lab ---------- */
function showAgent(agentId, text) {
  const res = askAgent(agentId, { text });
  const host = $('#agent-host');
  if (!host) return;
  host.innerHTML = `
    <div class="sec-label">${agentId === 'reviewer' ? '🧐 Reviewer' : '🔍 Debugger'}</div>
    <div class="msg bot" style="max-width:100%">
      <div class="m-sum">${esc(res.summary)}</div>
      <div>${mini(res.explanationVi)}</div>
      ${res.keyTermsEn?.length ? `<div class="m-terms">${res.keyTermsEn.map((t) => `<span class="chip blue">${esc(t)}</span>`).join('')}</div>` : ''}
      ${res.nextAction ? `<div class="m-next">→ ${mini(res.nextAction)}</div>` : ''}
      ${res.hint ? `<div class="m-check">💡 ${mini(res.hint)}</div>` : ''}
      ${res.checkQuestion ? `<div class="m-check">❓ ${mini(res.checkQuestion)}</div>` : ''}
      ${res.riskFlags?.length ? res.riskFlags.map((r) => `<div class="note bad" style="margin:8px 0 0"><span class="ni">🚨</span><div>${mini(r)}</div></div>`).join('') : ''}
    </div>`;
  host.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ==========================================================================
   SQL LAB
   ========================================================================== */
async function renderSqlLab(nav) {
  const root = $('#lab-body');
  if (!dbId) dbId = S.labs.lastSqlDb || 'beginner_store';
  const meta = findDatabase(dbId);
  if (!sqlText) sqlText = meta.starter;

  root.innerHTML = `
    <label class="label">Database thực hành</label>
    <select class="input" id="db-pick">
      ${DATABASES.map((d) => `<option value="${esc(d.id)}" ${d.id === dbId ? 'selected' : ''}>${d.icon} ${esc(d.name)}</option>`).join('')}
    </select>

    <div class="card mt">
      <div class="card-title">${esc(meta.icon)} ${esc(meta.name)}</div>
      <p class="small">${esc(meta.blurb)}</p>
    </div>

    <div class="sec-label">Schema</div>
    <div id="schema-host"><div class="small dim">Đang tải SQLite…</div></div>

    <div class="sec-label">Query</div>
    <div class="editor-wrap">
      <div class="editor-bar"><span class="fname">query.sql</span><span class="saved" id="sql-flag"></span></div>
      <div class="editor-scroll">
        <div class="gutter" id="sql-gutter"></div>
        <textarea class="editor-ta" id="sql-ta" spellcheck="false" autocapitalize="off"
          autocorrect="off" wrap="off" aria-label="SQL editor">${esc(sqlText)}</textarea>
      </div>
    </div>

    <div class="btn-row">
      <button class="btn btn-g btn-s" id="sql-run">▶ Run</button>
      <button class="btn btn-ghost btn-s" id="sql-reset">↺ Reset database</button>
    </div>

    <div id="sql-out" class="mt"></div>

    <div class="sec-label">Thử trả lời các câu này</div>
    ${meta.challenges.map((c, i) => `
      <div class="check" data-ch="${i}">
        <div class="box">?</div>
        <div class="ctx"><strong class="strongtx">${esc(c.q)}</strong><div class="xsmall dim mt-s">💡 ${esc(c.hint)}</div></div>
      </div>`).join('')}

    <div class="note plain mt"><span class="ni">🧑‍🏫</span><div>
      SQL Coach giải thích query và lỗi, nhưng <strong class="strongtx">không viết hộ</strong> trước khi bạn thử —
      bấm Run để xem lỗi thật, lỗi SQLite đã được dịch sang tiếng Việt kèm cách sửa.
    </div></div>
    <div class="mb-l"></div>
  `;

  const ta = $('#sql-ta');
  const gutter = $('#sql-gutter');
  const sync = () => {
    const n = ta.value.split('\n').length;
    gutter.innerHTML = Array.from({ length: n }, (_, i) => i + 1).join('<br>');
  };
  ta.oninput = () => {
    sqlText = ta.value;
    sync();
    clearTimeout(sqlSaveTimer);
    const snapshot = ta.value;
    const forDb = dbId;
    sqlSaveTimer = setTimeout(async () => {
      await dbSet('files', `sql:${forDb}`, { text: snapshot, at: Date.now() });
      const f = $('#sql-flag');
      if (!f) return;                      // người học đã rời tab — chỉ bỏ phần hiển thị
      f.textContent = '✓ đã lưu';
      setTimeout(() => { const g = $('#sql-flag'); if (g) g.textContent = ''; }, 1500);
    }, 700);
  };
  ta.onscroll = () => { gutter.scrollTop = ta.scrollTop; };
  sync();

  $('#db-pick').onchange = async (e) => {
    dbId = e.target.value;
    S.labs.lastSqlDb = dbId;
    save();
    const saved = await dbGet('files', `sql:${dbId}`);
    sqlText = saved?.text || findDatabase(dbId).starter;
    sqlResult = null;
    renderSqlLab(nav);
  };

  $('#sql-run').onclick = runQuery;
  $('#sql-reset').onclick = async () => {
    const ok = await confirmDialog({
      title: 'Reset database?',
      body: 'Database sẽ về đúng trạng thái seed ban đầu. Mọi INSERT/UPDATE/DELETE bạn đã chạy sẽ bị xoá. Query trong editor không bị ảnh hưởng.',
      okText: 'Reset',
      danger: true,
    });
    if (!ok) return;
    try {
      await resetDb(dbId);
      toast('Database đã về seed ban đầu', 'g');
      sqlResult = null;
      renderSqlLab(nav);
    } catch (e) {
      toast(`Reset thất bại: ${e.message}`, 'red', 3200);
    }
  };

  root.querySelectorAll('[data-ch]').forEach((d) => {
    d.onclick = () => {
      const c = meta.challenges[Number(d.dataset.ch)];
      ta.value = `-- ${c.q}\n-- Gợi ý: ${c.hint}\n\n`;
      sqlText = ta.value;
      sync();
      ta.focus();
      sfx.tap();
    };
  });

  // Tải SQLite rồi dựng cây schema.
  try {
    await initSql();
    const saved = await dbGet('files', `sql:${dbId}`);
    if (saved?.text && !sqlResult) { /* giữ nguyên editor, không ghi đè khi đang làm */ }
    await paintSchema();
    if (sqlResult) paintResult(sqlResult);
  } catch (e) {
    $('#schema-host').innerHTML = `
      <div class="note bad"><span class="ni">🚫</span><div>
        Không tải được SQLite: ${esc(e.message)}.<br>
        Phần lesson và Code Lab vẫn hoạt động bình thường.
      </div></div>`;
  }
}

async function paintSchema() {
  const host = $('#schema-host');
  if (!host) return;
  const tables = await readSchema(dbId);
  if (!tables.length) { host.innerHTML = '<div class="small dim">Không đọc được schema.</div>'; return; }

  host.innerHTML = `<div class="schema-tree">
    ${tables.map((t) => `
      <div class="schema-tbl ${openTables.has(t.name) ? 'open' : ''}">
        <div class="schema-tbl-h" data-tbl="${esc(t.name)}">
          <span class="sti">▸</span>
          <span>${esc(t.name)}</span>
          <span class="stc">${t.rowCount} dòng · ${t.columns.length} cột</span>
        </div>
        <div class="schema-cols">
          ${t.columns.map((c) => `
            <div class="schema-col">
              <span class="scn">${esc(c.name)}</span>
              <span class="sct">${esc(c.type)}</span>
              ${c.pk ? '<span class="sck">PK</span>' : ''}
              ${c.fk ? `<span class="scf">→ ${esc(c.fk)}</span>` : ''}
              ${c.notNull && !c.pk ? '<span class="sct">NOT NULL</span>' : ''}
            </div>`).join('')}
        </div>
      </div>`).join('')}
  </div>`;

  host.querySelectorAll('[data-tbl]').forEach((h) => {
    h.onclick = () => {
      const n = h.dataset.tbl;
      if (openTables.has(n)) openTables.delete(n); else openTables.add(n);
      h.parentElement.classList.toggle('open');
      sfx.tap();
    };
  });
}

async function runQuery() {
  const ta = $('#sql-ta');
  const out = $('#sql-out');
  out.innerHTML = '<div class="small dim">Đang chạy…</div>';

  const res = await runSql(dbId, ta.value);
  sqlResult = res;
  paintResult(res);
  if (res.ok) { sfx.ok(); addEvidence('sql', 'apply', 1); addXp('practice'); save(); }
  else sfx.no();
  if (res.wrote) await paintSchema();
}

function paintResult(res) {
  const out = $('#sql-out');
  if (!out) return;

  if (!res.ok) {
    out.innerHTML = `
      <div class="note bad"><span class="ni">⚠️</span><div>${mini(res.error)}</div></div>`;
    return;
  }

  if (!res.results.length) {
    out.innerHTML = `
      <div class="note tip"><span class="ni">✅</span><div>
        Chạy xong trong ${res.ms} ms. ${res.wrote ? `${res.changed} dòng bị thay đổi.` : 'Query không trả về dòng nào — có thể điều kiện WHERE quá hẹp.'}
      </div></div>`;
    return;
  }

  out.innerHTML = res.results.map((r) => `
    <div class="result-wrap">
      <table class="result">
        <thead><tr>${r.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>
          ${r.values.map((row) => `<tr>${row.map((v) => v === null
            ? '<td class="null">NULL</td>'
            : `<td>${esc(String(v))}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="result-meta">${r.totalRows} dòng${r.truncated ? ' (chỉ hiện 500 dòng đầu)' : ''} · ${res.ms} ms</div>
  `).join('');
}

export function resetLabs() {
  tab = 'code'; codePane = 'brief'; drillId = null; code = ''; lastRun = null; explainOpen = false;
  dbId = null; sqlText = ''; sqlResult = null; openTables = new Set();
}
