/* ==========================================================================
   aistudio.js — AI Studio (roadmap §15)

   Hai phần:
     1. Agent cards — Tutor, Code Coach, Debugger, Math Coach, English Coach,
        Reviewer, Career Coach, điều phối bởi Orchestrator. Tất cả rule-based.
     2. AI-native loop — Spec → Generate → Review Diff → Test → Explain → Ship,
        với ba cổng bắt buộc Understand / Verify / Own.

   Không có API key nào trong bundle. Nếu sau này nối model thật thì phải qua
   backend proxy giữ key, có rate limit và audit log (roadmap §15).
   ========================================================================== */

import { $, esc, mini, hl, toast, sfx, scrollTop, el } from '../core/ui.js';
import { S, save, addXp, addEvidence } from '../core/state.js';
import {
  AGENTS, findAgent, askAgent, agentAvailability,
  AI_GATES, AI_LOOP, lineDiff, scanSecrets,
} from '../engine/agents.js';
import { nextLesson } from '../data/curriculum.js';
import { runJs } from '../engine/runner.js';

let view = 'agents';
let openAgent = null;
let chat = [];
let hintLevel = 1;

/* AI loop state */
let loop = {
  step: 0,
  spec: '',
  before: '',
  after: '',
  tested: false,
  testOutput: null,
  explanation: '',
  gates: { understand: false, verify: false, own: false },
};

export function renderAiStudio(nav, sub) {
  if (sub === 'loop' || sub === 'agents') view = sub;
  const stage = $('#stage');

  stage.innerHTML = `
    <div class="wrap">
      <div class="seg" id="ai-seg">
        <button data-v="agents" class="${view === 'agents' ? 'act' : ''}">🤖 Trợ lý</button>
        <button data-v="loop" class="${view === 'loop' ? 'act' : ''}">🔄 AI-native loop</button>
      </div>
      <div id="ai-body"></div>
    </div>`;

  $('#ai-seg').querySelectorAll('[data-v]').forEach((b) => {
    b.onclick = () => { view = b.dataset.v; openAgent = null; sfx.tap(); renderAiStudio(nav); scrollTop(); };
  });

  if (view === 'agents') {
    if (openAgent) renderAgentChat(nav);
    else renderAgentList(nav);
  } else {
    renderLoop(nav);
  }
}

/* ==========================================================================
   Danh sách agent
   ========================================================================== */
function renderAgentList(nav) {
  const root = $('#ai-body');
  const rows = agentAvailability();
  const primary = rows.find((r) => r.agent.primary);
  const others = rows.filter((r) => !r.agent.primary && r.unlocked);
  const locked = rows.filter((r) => !r.agent.primary && !r.unlocked);

  root.innerHTML = `
    <button class="agent-card primary" data-agent="${esc(primary.id)}">
      <span class="ai-ic" style="color:${primary.agent.color}">${esc(primary.agent.icon)}</span>
      <span class="grow">
        <span class="ai-n">${esc(primary.agent.name)}</span>
        <span class="ai-r">${esc(primary.agent.role)}</span>
        <span class="ai-rule">Quy tắc: ${esc(primary.agent.rule)}</span>
      </span>
    </button>

    <div class="note info"><span class="ni">🔒</span><div>
      Trợ lý chạy <strong class="strongtx">hoàn toàn trên máy bạn</strong> bằng rule — không gọi model trả phí,
      không có API key nào trong app. Nên nó chỉ trả lời chắc chắn những gì đã được biên soạn:
      hoạt động offline và không bịa.
    </div></div>

    ${others.length ? `
      <div class="sec-label">Trợ lý chuyên môn đã mở</div>
      ${others.map((r) => `
        <button class="agent-card" data-agent="${esc(r.id)}">
          <span class="ai-ic" style="color:${r.agent.color}">${esc(r.agent.icon)}</span>
          <span class="grow">
            <span class="ai-n">${esc(r.agent.name)}</span>
            <span class="ai-r">${esc(r.agent.role)}</span>
            <span class="ai-rule">Quy tắc: ${esc(r.agent.rule)}</span>
          </span>
        </button>`).join('')}
    ` : ''}

    ${locked.length ? `
      <details class="more" id="locked-agents">
        <summary>Còn ${locked.length} trợ lý sẽ mở khi bạn cần</summary>
        <div class="more-body">
          <div class="note plain"><span class="ni">🌱</span><div>
            Chúng xuất hiện đúng lúc bạn dùng tới, thay vì bày hết ra từ ngày đầu.
            Thấy tám trợ lý cùng lúc không giúp gì — chỉ làm bạn phân vân chọn cái nào.
          </div></div>
          ${locked.map((r) => `
            <div class="agent-card locked">
              <span class="ai-ic">🔒</span>
              <span class="grow">
                <span class="ai-n">${esc(r.agent.name)}</span>
                <span class="ai-r">${esc(r.agent.role)}</span>
                <span class="ai-rule">${esc(r.why)}</span>
              </span>
            </div>`).join('')}
        </div>
      </details>
    ` : `
      <div class="note plain"><span class="ni">⚖️</span><div>
        Dù đã mở hết, mỗi nhiệm vụ chỉ nên dùng <strong class="strongtx">một trợ lý chính + một reviewer</strong>.
        Chạy tất cả cùng lúc chỉ tốn thời gian.
      </div></div>
    `}
    <div class="mb-l"></div>
  `;

  root.querySelectorAll('[data-agent]').forEach((b) => {
    b.onclick = () => {
      openAgent = b.dataset.agent;
      chat = [];
      hintLevel = 1;
      sfx.tap();
      renderAiStudio(nav);
      scrollTop();
    };
  });
}

/* ==========================================================================
   Hội thoại với một agent
   ========================================================================== */
function renderAgentChat(nav) {
  const root = $('#ai-body');
  const a = findAgent(openAgent);
  const lesson = nextLesson();

  root.innerHTML = `
    <button class="btn btn-s btn-ghost mb" id="ai-back">← Tất cả trợ lý</button>

    <div class="card">
      <div class="row">
        <span class="ai-ic" style="color:${a.color}">${esc(a.icon)}</span>
        <div class="grow">
          <div class="card-title" style="margin-bottom:2px">${esc(a.name)}</div>
          <div class="xsmall dim">${esc(a.role)}</div>
        </div>
      </div>
      <div class="note plain" style="margin-top:12px"><span class="ni">📏</span><div><strong class="strongtx">Quy tắc của agent này:</strong> ${esc(a.rule)}</div></div>
    </div>

    <div class="chatlog" id="chatlog"></div>

    ${a.placeholder ? `
      <textarea class="input" id="ai-in" rows="4" placeholder="${esc(a.placeholder)}"></textarea>
      <div class="btn-row mt-s">
        ${openAgent === 'code-coach' ? '<button class="btn btn-ghost btn-s" id="ai-deeper" style="flex:0 0 auto;min-width:120px">Hint sâu hơn</button>' : ''}
        <button class="btn btn-g btn-s" id="ai-send">Gửi</button>
      </div>` : `
      <button class="btn btn-g btn-full" id="ai-send">Hỏi ${esc(a.name)}</button>`}
    <div class="mb-l"></div>
  `;

  $('#ai-back').onclick = () => { openAgent = null; renderAiStudio(nav); scrollTop(); };

  /** `auto` = lời chào khi vừa mở agent; lúc đó ô nhập rỗng là bình thường. */
  const send = (auto = false) => {
    const input = $('#ai-in');
    const text = input ? input.value.trim() : '';
    if (!auto && input && !text) { toast('Viết câu hỏi trước đã', '', 1800); return; }

    if (text) chat.push({ me: true, text });
    const res = askAgent(openAgent, { text, lesson, hintLevel });
    chat.push({ me: false, res });
    if (input) input.value = '';
    paintChat();
    sfx.tap();

    if (res.riskFlags?.length) sfx.no();
  };

  $('#ai-send').onclick = () => send(false);
  const deeper = $('#ai-deeper');
  if (deeper) {
    deeper.onclick = () => {
      hintLevel = Math.min(3, hintLevel + 1);
      const last = [...chat].reverse().find((c) => c.me);
      const res = askAgent('code-coach', { text: last?.text || '', lesson, hintLevel });
      chat.push({ me: false, res });
      paintChat();
    };
  }

  if (!chat.length) send(true);
  else paintChat();
}

function paintChat() {
  const log = $('#chatlog');
  if (!log) return;
  log.innerHTML = chat.map((c) => {
    if (c.me) return `<div class="msg me">${esc(c.text)}</div>`;
    const r = c.res;
    return `
      <div class="msg bot">
        <div class="m-sum">${esc(r.summary)}</div>
        <div>${mini(r.explanationVi)}</div>
        ${r.keyTermsEn?.length ? `<div class="m-terms">${r.keyTermsEn.map((t) => `<span class="chip blue">${esc(t)}</span>`).join('')}</div>` : ''}
        ${r.nextAction ? `<div class="m-next">→ ${mini(r.nextAction)}</div>` : ''}
        ${r.hint ? `<div class="m-check">💡 ${mini(r.hint)}</div>` : ''}
        ${r.checkQuestion ? `<div class="m-check">❓ ${mini(r.checkQuestion)}</div>` : ''}
        ${(r.riskFlags || []).map((f) => `<div class="note bad" style="margin:8px 0 0"><span class="ni">🚨</span><div>${mini(f)}</div></div>`).join('')}
      </div>`;
  }).join('');
  log.lastElementChild?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ==========================================================================
   AI-native loop: Spec → Generate → Review Diff → Test → Explain → Ship
   ========================================================================== */
function renderLoop(nav) {
  const root = $('#ai-body');

  root.innerHTML = `
    <div class="note info"><span class="ni">🎯</span><div>
      Vibe coding <strong class="strongtx">không</strong> phải là bảo AI "làm hết".
      Đây là vòng lặp cố định bạn luyện cho mọi nhiệm vụ có AI tham gia.
      Nếu bạn không giải thích được code, bài không được tính mastered — dù project có chạy.
    </div></div>

    <div class="loop-steps">
      ${AI_LOOP.map((s, i) => `<span class="ls ${i === loop.step ? 'on' : i < loop.step ? 'done' : ''}">${i + 1}. ${esc(s)}</span>`).join('')}
    </div>

    <div id="loop-step"></div>

    <div class="sec-label">Ba cổng bắt buộc</div>
    ${AI_GATES.map((g, i) => `
      <div class="gate ${loop.gates[g.id] ? 'on' : ''}">
        <div class="gn">${loop.gates[g.id] ? '✓' : i + 1}</div>
        <div class="gt"><div class="gtn">${esc(g.name)}</div><div class="gts">${esc(g.desc)}</div></div>
      </div>`).join('')}
    <div class="mb-l"></div>
  `;

  paintLoopStep(nav);
}

function paintLoopStep(nav) {
  const host = $('#loop-step');
  const step = loop.step;

  const navRow = (nextLabel, canNext) => `
    <div class="btn-row mt">
      ${step > 0 ? '<button class="btn btn-ghost btn-s" id="lp-prev">← Trước</button>' : ''}
      <button class="btn btn-g btn-s" id="lp-next" ${canNext ? '' : 'disabled'}>${esc(nextLabel)}</button>
    </div>`;

  if (step === 0) {
    host.innerHTML = `
      <div class="card">
        <div class="card-title">1. Spec — viết yêu cầu trước khi gõ code</div>
        <p class="small">Nêu rõ: đầu vào, đầu ra mong muốn, và <strong class="strongtx">definition of done</strong>. Spec mơ hồ thì AI sinh ra code mơ hồ, và bạn mất nhiều thời gian hơn là tự viết.</p>
        <textarea class="input" id="lp-spec" rows="6" placeholder="Ví dụ:&#10;Input: list các dict {name, amount}&#10;Output: tổng amount, làm tròn 2 số&#10;Edge case: list rỗng trả về 0&#10;Done khi: 3 assert pass, gồm list rỗng">${esc(loop.spec)}</textarea>
        <div class="xsmall dim mt-s" id="lp-spec-n"></div>
      </div>
      ${navRow('Tiếp: Generate →', loop.spec.trim().split(/\s+/).length >= 12)}`;

    const ta = $('#lp-spec');
    const n = $('#lp-spec-n');
    const upd = () => {
      loop.spec = ta.value;
      const w = ta.value.trim().split(/\s+/).filter(Boolean).length;
      n.textContent = `${w} / 12 từ tối thiểu`;
      n.style.color = w >= 12 ? 'var(--g)' : 'var(--tx3)';
      $('#lp-next').disabled = w < 12;
    };
    ta.oninput = upd; upd();
  }

  if (step === 1) {
    host.innerHTML = `
      <div class="card">
        <div class="card-title">2. Generate — dán code AI sinh ra</div>
        <p class="small">Dùng AI bên ngoài (hoặc tự viết) rồi dán vào đây. App không gọi model nào, nên bạn toàn quyền chọn công cụ.</p>
        <label class="label mt-s">Code TRƯỚC khi AI sửa (để trống nếu viết mới)</label>
        <textarea class="input mono" id="lp-before" rows="5" placeholder="// code cũ của bạn">${esc(loop.before)}</textarea>
        <label class="label mt-s">Code SAU khi AI sinh/sửa</label>
        <textarea class="input mono" id="lp-after" rows="8" placeholder="// code AI đưa ra">${esc(loop.after)}</textarea>
        <div id="lp-secret"></div>
      </div>
      ${navRow('Tiếp: Review Diff →', !!loop.after.trim())}`;

    const b = $('#lp-before');
    const a = $('#lp-after');
    const check = () => {
      loop.before = b.value;
      loop.after = a.value;
      $('#lp-next').disabled = !a.value.trim();
      const found = scanSecrets(a.value + '\n' + b.value);
      $('#lp-secret').innerHTML = found.length
        ? `<div class="note bad" style="margin-top:10px"><span class="ni">🚨</span><div>
             Phát hiện có thể là <strong class="strongtx">${found.map(esc).join(', ')}</strong>.
             Đừng commit, và nếu đó là key thật thì hãy thu hồi và tạo lại ngay.
           </div></div>`
        : '';
    };
    b.oninput = check; a.oninput = check; check();
  }

  if (step === 2) {
    const rows = lineDiff(loop.before, loop.after);
    const added = rows.filter((r) => r.kind === 'add').length;
    const removed = rows.filter((r) => r.kind === 'del').length;

    host.innerHTML = `
      <div class="card">
        <div class="card-title">3. Review Diff — đọc TỪNG dòng đã đổi</div>
        <p class="small">Đây là bước người mới bỏ qua nhiều nhất, và cũng là bước quan trọng nhất. ${added} dòng thêm, ${removed} dòng bỏ.</p>
        <div class="diffbox">
          ${rows.slice(0, 120).map((r) => {
            const cls = r.kind === 'add' ? 'd-add' : r.kind === 'del' ? 'd-del' : 'd-same';
            const sign = r.kind === 'add' ? '+ ' : r.kind === 'del' ? '- ' : '  ';
            return `<span class="${cls}">${esc(sign + r.line)}</span>`;
          }).join('')}
          ${rows.length > 120 ? '<span class="d-same">… diff bị cắt</span>' : ''}
        </div>
        <div class="note warn"><span class="ni">🔎</span><div>
          Với mỗi dòng mới, tự trả lời: dòng này làm gì, và nó xử lý edge case nào?
          Nếu có dòng bạn không hiểu, <strong class="strongtx">xoá nó đi</strong> hoặc hỏi Tutor — đừng ship.
        </div></div>
        <button class="btn btn-s btn-blue mt-s" id="lp-review">🧐 Cho Reviewer quét thử</button>
        <div id="lp-rev"></div>
      </div>
      ${navRow('Tiếp: Test →', true)}`;

    $('#lp-review').onclick = () => {
      const res = askAgent('reviewer', { text: loop.after });
      $('#lp-rev').innerHTML = `
        <div class="msg bot" style="max-width:100%;margin-top:12px">
          <div class="m-sum">${esc(res.summary)}</div>
          <div>${mini(res.explanationVi)}</div>
          ${res.nextAction ? `<div class="m-next">→ ${mini(res.nextAction)}</div>` : ''}
        </div>`;
      sfx.tap();
    };
  }

  if (step === 3) {
    host.innerHTML = `
      <div class="card">
        <div class="card-title">4. Test — chạy thật, không tin lời ai</div>
        <p class="small">Code AI viết trông rất thuyết phục. Chỉ test mới nói được nó có đúng không. Nếu là JavaScript, chạy luôn ở đây.</p>
        <button class="btn btn-g btn-s" id="lp-run">▶ Chạy code trong Code Lab runner</button>
        <div id="lp-test" class="mt-s"></div>
        <div class="note plain mt-s"><span class="ni">🐍</span><div>
          Nếu code là Python, chạy trên máy bạn rồi tick vào ô dưới đây.
        </div></div>
        <div class="check ${loop.tested ? 'on' : ''}" id="lp-manual">
          <div class="box">✓</div>
          <div class="ctx">Tôi đã chạy test và xem kết quả thật (không chỉ đọc code)</div>
        </div>
      </div>
      ${navRow('Tiếp: Explain →', loop.tested)}`;

    $('#lp-run').onclick = async () => {
      const out = $('#lp-test');
      out.innerHTML = '<div class="small dim">Đang chạy…</div>';
      const res = await runJs(loop.after, {});
      let html = '<div class="console">';
      for (const l of res.output.lines) {
        html += `<div class="${l.kind === 'err' ? 'c-err' : 'c-out'}">${esc(l.text)}</div>`;
      }
      if (res.error) html += `<div class="c-err">${esc(res.error.name)}: ${esc(res.error.message)}</div>`;
      if (!res.output.lines.length && !res.error) html += '<span class="c-empty">Không in gì ra.</span>';
      html += `<div class="c-meta">${res.ms} ms</div></div>`;
      out.innerHTML = html;
      loop.tested = true;
      loop.gates.verify = true;
      $('#lp-manual').classList.add('on');
      $('#lp-next').disabled = false;
      renderLoop(nav);
      sfx.ok();
    };

    $('#lp-manual').onclick = () => {
      loop.tested = !loop.tested;
      loop.gates.verify = loop.tested;
      renderLoop(nav);
      sfx.tap();
    };
  }

  if (step === 4) {
    host.innerHTML = `
      <div class="card">
        <div class="card-title">5. Explain — nói lại bằng lời của bạn</div>
        <p class="small">Giải thích code làm gì và <strong class="strongtx">dữ liệu đi qua đâu</strong>. Không giải thích được nghĩa là bạn chưa sở hữu code này.</p>
        <textarea class="input" id="lp-exp" rows="6" placeholder="Code này nhận …, rồi …, và trả về …. Edge case được xử lý ở …">${esc(loop.explanation)}</textarea>
        <div class="xsmall dim mt-s" id="lp-exp-n"></div>
      </div>
      ${navRow('Tiếp: Ship →', loop.explanation.trim().split(/\s+/).filter(Boolean).length >= 25)}`;

    const ta = $('#lp-exp');
    const n = $('#lp-exp-n');
    const upd = () => {
      loop.explanation = ta.value;
      const w = ta.value.trim().split(/\s+/).filter(Boolean).length;
      n.textContent = `${w} / 25 từ tối thiểu`;
      n.style.color = w >= 25 ? 'var(--g)' : 'var(--tx3)';
      loop.gates.understand = w >= 25;
      $('#lp-next').disabled = w < 25;
    };
    ta.oninput = upd; upd();
  }

  if (step === 5) {
    const allGates = loop.gates.understand && loop.gates.verify;
    host.innerHTML = `
      <div class="card">
        <div class="card-title">6. Ship — sở hữu kết quả</div>
        <p class="small">Cổng cuối: bạn phải <strong class="strongtx">tự sửa ít nhất một phần</strong> và viết commit message của mình. Code bạn không chạm tới thì không phải code của bạn.</p>
        <div class="check ${loop.gates.own ? 'on' : ''}" id="lp-own">
          <div class="box">✓</div>
          <div class="ctx">Tôi đã tự sửa ít nhất một phần và tự viết commit message</div>
        </div>
        <label class="label mt-s">Commit message của bạn</label>
        <input class="input mono" id="lp-commit" placeholder="feat: add total with empty-list guard">
        <div id="lp-commit-fb"></div>
      </div>
      ${allGates && loop.gates.own ? `
        <button class="btn btn-g btn-full mt" id="lp-done">Hoàn thành vòng lặp 🎉</button>
      ` : `
        <div class="note warn mt"><span class="ni">🔒</span><div>
          Còn cổng chưa qua: ${[
            !loop.gates.understand ? 'Understand' : null,
            !loop.gates.verify ? 'Verify' : null,
            !loop.gates.own ? 'Own' : null,
          ].filter(Boolean).join(', ')}. Quay lại bước tương ứng.
        </div></div>`}`;

    $('#lp-own').onclick = () => { loop.gates.own = !loop.gates.own; renderLoop(nav); sfx.tap(); };

    const ci = $('#lp-commit');
    ci.oninput = () => {
      if (ci.value.length < 8) { $('#lp-commit-fb').innerHTML = ''; return; }
      const res = askAgent('english-coach', { text: ci.value });
      $('#lp-commit-fb').innerHTML = `<div class="note ${res.summary.includes('ổn') ? 'tip' : 'warn'}" style="margin-top:10px">
        <span class="ni">🗣️</span><div>${mini(res.explanationVi)}</div></div>`;
    };

    const d = $('#lp-done');
    if (d) {
      d.onclick = () => {
        addXp('ship');
        addEvidence('programming', 'explain', 1);
        addEvidence('english', 'explain', 1);
        S.stats.aiLoops = (S.stats.aiLoops || 0) + 1;
        save();
        sfx.level();
        toast('Vòng lặp AI-native hoàn thành — bạn đã sở hữu code này 🎉', 'g', 3400);
        loop = {
          step: 0, spec: '', before: '', after: '', tested: false, testOutput: null,
          explanation: '', gates: { understand: false, verify: false, own: false },
        };
        renderAiStudio(nav);
        scrollTop();
      };
    }
  }

  const prev = $('#lp-prev');
  if (prev) prev.onclick = () => { loop.step = Math.max(0, loop.step - 1); renderLoop(nav); scrollTop(); };
  const next = $('#lp-next');
  if (next) next.onclick = () => { loop.step = Math.min(5, loop.step + 1); renderLoop(nav); scrollTop(); };
}

export function resetAiStudio() { view = 'agents'; openAgent = null; chat = []; }
