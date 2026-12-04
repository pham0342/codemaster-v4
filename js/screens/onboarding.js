/* ==========================================================================
   onboarding.js — mục tiêu nghề, thời gian mỗi ngày, diagnostic (roadmap §8)

   Nút "Tôi chưa biết gì — bắt đầu từ số 0" là đường đi ngắn nhất và được làm
   nổi bật: người mới hoàn toàn KHÔNG phải làm diagnostic.
   ========================================================================== */

import { $, el, esc, mini, hl, toast, sfx, scrollTop } from '../core/ui.js';
import { S, save, flush, SKILLS, SKILL_LABELS, hasLegacyV3 } from '../core/state.js';
import { TRACKS } from '../data/tracks.js';
import { DIAGNOSTIC, MICRO_TASKS, scoreDiagnostic, placementFromScores } from '../data/diagnostic.js';

let step = 0;
let dq = 0;
const answers = {};
const micro = {};
let done = null;

const STEPS = ['welcome', 'goal', 'time', 'path', 'rate', 'quiz', 'result'];

export function startOnboarding(onDone) {
  done = onDone;
  step = 0;
  dq = 0;
  render();
}

function go(name) {
  step = STEPS.indexOf(name);
  render();
  scrollTop();
}

function render() {
  const stage = $('#stage');
  $('#topbar').hidden = true;
  $('#bnav').hidden = true;
  stage.classList.add('no-nav');

  const views = { welcome, goal, time, path, rate, quiz, result };
  stage.innerHTML = `<div class="ob"><div class="ob-inner" id="ob-inner"></div></div>`;
  views[STEPS[step]]($('#ob-inner'));
}

function dots(active, total = 5) {
  return `<div class="ob-step-dots">${Array.from({ length: total }, (_, i) => `<i class="${i === active ? 'on' : ''}"></i>`).join('')}</div>`;
}

/* ---------- 0. Chào ---------- */
function welcome(root) {
  root.innerHTML = `
    <div class="ob-logo">🚀</div>
    <div class="ob-brand">CodeMaster</div>
    <div class="ob-tag">
      Bắt đầu với bài học 5 phút hôm nay.<br>
      Chưa biết gì về code cũng học được.
    </div>
    ${hasLegacyV3() ? `
      <div class="note tip" style="text-align:left">
        <span class="ni">📦</span>
        <div>Tìm thấy tiến độ CodeMaster V3 của bạn. XP, streak và các bài đã học sẽ được chuyển sang, nhưng V4 hỏi vài câu mới nên onboarding vẫn chạy lại.</div>
      </div>` : ''}
    <button class="btn btn-g btn-full btn-xl mt" id="ob-start">Bắt đầu</button>
    <div class="xsmall dim center mt-s">Không cần đăng ký. Dữ liệu lưu ngay trên máy bạn.</div>
  `;
  $('#ob-start').onclick = () => { sfx.tap(); go('goal'); };
}

/* ---------- 1. Mục tiêu nghề ---------- */
function goal(root) {
  root.innerHTML = `
    ${dots(0)}
    <h2 class="center mb">Bạn muốn đi theo hướng nào?</h2>
    <p class="small center mb">Bạn sẽ học nền tảng chung trước. Track chính chỉ bắt đầu từ tuần 17, nên đổi ý lúc nào cũng được.</p>
    ${TRACKS.map((t) => `
      <button class="pick ${S.profile.track === t.id ? 'sel' : ''}" data-track="${esc(t.id)}">
        <span class="pi">${esc(t.icon)}</span>
        <span>
          <span class="pt">${esc(t.name)}${t.recommended ? ' <span class="chip g" style="margin-left:6px">gợi ý</span>' : ''}</span>
          <span class="pd">${esc(t.tagline)}</span>
        </span>
      </button>`).join('')}
    <button class="pick ${S.profile.track === null && S.profile.trackPicked ? 'sel' : ''}" data-track="">
      <span class="pi">🤔</span>
      <span>
        <span class="pt">Chưa biết</span>
        <span class="pd">Hoàn toàn ổn. App sẽ gợi ý track dựa trên diagnostic và cách bạn học, ở tuần 16.</span>
      </span>
    </button>
    <button class="btn btn-g btn-full mt" id="ob-next" ${S.profile.trackPicked ? '' : 'disabled'}>Tiếp tục</button>
  `;

  root.querySelectorAll('[data-track]').forEach((b) => {
    b.onclick = () => {
      S.profile.track = b.dataset.track || null;
      S.profile.trackPicked = true;
      root.querySelectorAll('[data-track]').forEach((x) => x.classList.remove('sel'));
      b.classList.add('sel');
      $('#ob-next').disabled = false;
      sfx.tap();
      save();
      const t = TRACKS.find((x) => x.id === b.dataset.track);
      if (t?.warning) toast('Quant là nhánh khó nhất — đọc kỹ phần cảnh báo ở bài nhập môn', 'gold', 3600);
    };
  });
  $('#ob-next').onclick = () => go('time');
}

/* ---------- 2. Thời gian mỗi ngày ---------- */
function time(root) {
  const opts = [
    { m: 5,  icon: '🌙', t: '5 phút',  d: 'Đủ để giữ streak và ôn một khái niệm' },
    { m: 20, icon: '⚡', t: '20 phút', d: 'Daily Mission đầy đủ — gợi ý cho hầu hết mọi người' },
    { m: 45, icon: '🔥', t: '45 phút', d: 'Daily Mission kèm lab hoặc project' },
  ];
  root.innerHTML = `
    ${dots(1)}
    <h2 class="center mb">Mỗi ngày bạn có bao nhiêu thời gian?</h2>
    <p class="small center mb">Chọn mức bạn giữ được cả khi đang thi hoặc đi làm. Ngày nào mệt vẫn đổi sang chế độ nhẹ được.</p>
    ${opts.map((o) => `
      <button class="pick ${S.profile.dailyMinutes === o.m ? 'sel' : ''}" data-min="${o.m}">
        <span class="pi">${o.icon}</span>
        <span><span class="pt">${o.t}</span><span class="pd">${esc(o.d)}</span></span>
      </button>`).join('')}
    <button class="btn btn-g btn-full mt" id="ob-next">Tiếp tục</button>
  `;
  root.querySelectorAll('[data-min]').forEach((b) => {
    b.onclick = () => {
      S.profile.dailyMinutes = Number(b.dataset.min);
      root.querySelectorAll('[data-min]').forEach((x) => x.classList.remove('sel'));
      b.classList.add('sel');
      sfx.tap();
      save();
    };
  });
  $('#ob-next').onclick = () => go('path');
}

/* ---------- 3. Chọn đường: từ số 0 hay làm diagnostic ---------- */
function path(root) {
  root.innerHTML = `
    ${dots(2)}
    <h2 class="center mb">Bạn muốn bắt đầu thế nào?</h2>

    <button class="pick" id="zero" style="border-color:var(--g);background:var(--card2)">
      <span class="pi">🌱</span>
      <span>
        <span class="pt">Tôi chưa biết gì — bắt đầu từ số 0</span>
        <span class="pd">Vào thẳng tuần 1. App giải thích từ đầu: file là gì, terminal là gì, biến là gì. Không có bài kiểm tra nào.</span>
      </span>
    </button>

    <div class="row" style="gap:10px;margin:16px 0">
      <div style="flex:1;height:1px;background:var(--brd)"></div>
      <span class="xsmall dim">hoặc</span>
      <div style="flex:1;height:1px;background:var(--brd)"></div>
    </div>

    <button class="pick" id="diag">
      <span class="pi">📋</span>
      <span>
        <span class="pt">Tôi biết một ít — kiểm tra để bỏ qua</span>
        <span class="pd">${DIAGNOSTIC.length} câu trắc nghiệm + ${MICRO_TASKS.length} câu tự đánh giá, khoảng 8 phút. App chỉ mở phần bạn chưa biết.</span>
      </span>
    </button>

    <div class="note info mt"><span class="ni">💡</span><div>Không chắc thì chọn <strong class="strongtx">bắt đầu từ số 0</strong>. Bài đã biết bạn làm rất nhanh, và nền chắc thì các tuần sau nhẹ hơn nhiều.</div></div>
  `;

  $('#zero').onclick = () => {
    S.profile.startedFromZero = true;
    S.profile.diagnosticDone = false;
    sfx.ok();
    finish('App bắt đầu từ tuần 1. Chúc bạn học vui!');
  };
  $('#diag').onclick = () => { sfx.tap(); go('rate'); };
}

/* ---------- 4. Tự đánh giá ---------- */
function rate(root) {
  root.innerHTML = `
    ${dots(3)}
    <h2 class="center mb">Tự đánh giá nhanh</h2>
    <p class="small center mb">0 = chưa từng dùng, 3 = dùng được trong công việc. Phần này chỉ chiếm 10% điểm, nên cứ trả lời thật.</p>
    <div class="card">
      ${SKILLS.map((s) => `
        <div class="rate">
          <span class="rname">${esc(SKILL_LABELS[s])}</span>
          <span class="rdots">
            ${[0, 1, 2, 3].map((n) => `<button data-s="${s}" data-n="${n}" class="${(S.profile.selfRating[s] ?? -1) === n ? 'on' : ''}">${n}</button>`).join('')}
          </span>
        </div>`).join('')}
    </div>
    <button class="btn btn-g btn-full mt" id="ob-next">Bắt đầu kiểm tra →</button>
  `;
  root.querySelectorAll('[data-s]').forEach((b) => {
    b.onclick = () => {
      const s = b.dataset.s;
      S.profile.selfRating[s] = Number(b.dataset.n);
      root.querySelectorAll(`[data-s="${s}"]`).forEach((x) => x.classList.toggle('on', x === b));
      sfx.tap();
      save();
    };
  });
  $('#ob-next').onclick = () => { dq = 0; go('quiz'); };
}

/* ---------- 5. Diagnostic ---------- */
function quiz(root) {
  const totalQ = DIAGNOSTIC.length;
  const totalAll = totalQ + MICRO_TASKS.length;

  if (dq < totalQ) {
    const q = DIAGNOSTIC[dq];
    root.innerHTML = `
      <div class="row between mb-s">
        <span class="xsmall dim">Câu ${dq + 1} / ${totalAll}</span>
        <span class="chip">${esc(SKILL_LABELS[q.skill])}</span>
      </div>
      <div class="bar thin mb"><i style="width:${Math.round((dq / totalAll) * 100)}%"></i></div>
      <div class="q-prompt">${mini(q.prompt)}</div>
      ${q.code ? `<div class="code"><pre><code>${hl(q.code)}</code></pre></div>` : ''}
      ${q.options.map((o, i) => `<button class="opt" data-a="${i}"><span class="okey">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('')}
      <button class="btn btn-ghost btn-full btn-s mt-s" id="skip">Không biết — bỏ qua</button>
    `;
    const advance = () => { dq += 1; render(); scrollTop(); };
    root.querySelectorAll('[data-a]').forEach((b) => {
      b.onclick = () => { answers[dq] = Number(b.dataset.a); sfx.tap(); advance(); };
    });
    $('#skip').onclick = () => { answers[dq] = -1; advance(); };
    return;
  }

  const mi = dq - totalQ;
  if (mi < MICRO_TASKS.length) {
    const t = MICRO_TASKS[mi];
    root.innerHTML = `
      <div class="row between mb-s">
        <span class="xsmall dim">Câu ${dq + 1} / ${totalAll}</span>
        <span class="chip gold">micro-task</span>
      </div>
      <div class="bar thin mb"><i style="width:${Math.round((dq / totalAll) * 100)}%"></i></div>
      <h3 class="mb-s">${esc(t.title)}</h3>
      <div class="q-prompt" style="font-size:16px">${mini(t.prompt)}</div>
      ${t.options.map((o, i) => `<button class="opt" data-m="${o.value}"><span class="okey">${'ABC'[i]}</span><span>${esc(o.label)}</span></button>`).join('')}
    `;
    root.querySelectorAll('[data-m]').forEach((b) => {
      b.onclick = () => {
        micro[t.id] = Number(b.dataset.m);
        sfx.tap();
        dq += 1;
        render();
        scrollTop();
      };
    });
    return;
  }

  go('result');
}

/* ---------- 6. Kết quả ---------- */
function result(root) {
  const scores = scoreDiagnostic(answers, micro, S.profile.selfRating);
  const place = placementFromScores(scores);

  S.profile.diagnosticScores = scores;
  S.profile.diagnosticDone = true;
  S.profile.placement = place;
  // Diagnostic cho mastery một điểm khởi đầu, nhưng tối đa 60% — mastery thật
  // phải đến từ bằng chứng apply/explain/ship, không từ trắc nghiệm (§10).
  for (const s of SKILLS) {
    const seeded = Math.round(Math.min(60, scores[s] || 0) * 0.5);
    if (seeded > (S.mastery[s]?.score || 0)) S.mastery[s].score = seeded;
  }
  save();

  const sorted = SKILLS.slice().sort((a, b) => (scores[b] || 0) - (scores[a] || 0));

  root.innerHTML = `
    <div class="ob-logo">📊</div>
    <h2 class="center mb-s">Skill map của bạn</h2>
    <p class="small center mb">${mini(place.message)}</p>

    <div class="card">
      ${sorted.map((s) => `
        <div class="mastery-row">
          <span class="mr-n">${esc(SKILL_LABELS[s])}</span>
          <span class="bar"><i style="width:${scores[s] || 0}%;background:${(scores[s] || 0) >= 70 ? 'var(--g)' : (scores[s] || 0) >= 45 ? 'var(--gold)' : 'var(--red)'}"></i></span>
          <span class="mr-v">${scores[s] || 0}%</span>
        </div>`).join('')}
    </div>

    <div class="note info"><span class="ni">💡</span><div>Điểm này chỉ là <strong class="strongtx">điểm khởi đầu</strong>. Mastery thật tăng khi bạn dùng được kiến thức: viết code, giải thích bằng tiếng Anh, và ship artifact — không phải từ trắc nghiệm.</div></div>

    <button class="btn btn-g btn-full btn-xl mt" id="ob-go">Bắt đầu học →</button>
  `;

  $('#ob-go').onclick = () => { sfx.level(); finish(place.message); };
}

async function finish(msg) {
  S.onboarded = true;
  S.profile.startedAt = new Date().toISOString();
  save();
  await flush();
  if (S.migratedNote) toast(S.migratedNote, 'gold', 3400);
  else if (msg) toast(msg, 'g', 3200);
  if (done) done();
}
