/* ==========================================================================
   mission.js — Daily Mission: Learn → English → Practice → Ship (roadmap §4)

   Nguyên tắc cốt lõi của V4:
     • KHÔNG có hearts chặn học. Trả lời sai mở ra giải thích, ví dụ đơn giản
       hơn, và một lượt làm lại — không phải một cánh cửa đóng lại.
     • Hint miễn phí sau 2 lần sai. Không thu gem (roadmap §9).
     • Lưu đúng chỗ người học dừng, kể cả giữa một bài tập.
     • XP theo giá trị việc làm: đọc 2, English 3, practice 8, lab 20, ship 30.
   ========================================================================== */

import {
  $, el, esc, mini, paras, codeBlock, hl, wordCount, toast, sfx, speak, canSpeak,
  scrollTop, pick, confirmDialog,
} from '../core/ui.js';
import {
  S, addXp, addEvidence, completeLesson, saveResumePoint, lessonState,
  markActiveToday, save, flush,
} from '../core/state.js';
import { findLesson, resourcesForWeek } from '../data/curriculum.js';
import { createExercise, bindExercise, hintsFor, evidenceKind } from './exercises.js';
import { checkGrammar } from './grammar.js';
import { supportsWorkspace, getWorkspaceHandle, pickWorkspace, verifyEntries } from '../core/workspace.js';
import { vfsLoad, vfsSave, vfsRun, vfsVerifyEntries, vfsTreeLines } from '../core/vfs.js';

/* ---------- Chế độ năng lượng (roadmap §4) ---------- */
export const MODES = {
  5:  { id: 'low',    label: 'Nhẹ',       emoji: '🌙', sub: '5 phút',  phases: ['learn', 'practice'],                    practiceCount: 2, theoryPages: 1 },
  20: { id: 'normal', label: 'Bình thường', emoji: '⚡', sub: '20 phút', phases: ['learn', 'english', 'practice', 'ship'], practiceCount: 5, theoryPages: null },
  45: { id: 'deep',   label: 'Sâu',       emoji: '🔥', sub: '45 phút', phases: ['learn', 'english', 'practice', 'ship'], practiceCount: 5, theoryPages: null, withLab: true },
};

const PHASE_LABEL = { learn: 'Learn', english: 'English', practice: 'Practice', ship: 'Ship' };

const MSG_RIGHT = ['Tuyệt vời! 🔥', 'Giỏi lắm! 💪', 'Chính xác! ⚡', 'Xuất sắc! 🌟', 'Pro lắm! 🎯', 'Đỉnh! 🚀'];
const MSG_WRONG = [
  'Chưa đúng — nhưng sai là cách học nhanh nhất 💡',
  'Gần rồi! Đọc lại giải thích bên dưới nhé 🌱',
  'Không sao, mỗi lỗi sai là một bước tiến 📈',
  'Từ từ thôi, không ai giỏi ngay đâu 🌿',
];

/* ---------- State của một lượt mission ---------- */
let M = null;
let onExit = null;

export function missionActive() { return !!M; }

/**
 * Mở một Daily Mission.
 * @param {string} lessonId
 * @param {{mode?:number, rescue?:boolean, onExit?:Function, resume?:boolean}} opts
 */
export function openMission(lessonId, opts = {}) {
  const lesson = findLesson(lessonId);
  if (!lesson) { toast('Không tìm thấy bài học này', 'red'); return; }

  const minutes = opts.mode || S.profile.dailyMinutes || 20;
  const mode = MODES[minutes] || MODES[20];
  onExit = opts.onExit || null;

  /* Ngày quay lại sau >= 2 ngày nghỉ thì giảm tải (roadmap §9). */
  const eased = S.habits.returningEasy && !opts.rescue;
  const practiceCount = eased
    ? Math.max(2, Math.ceil((mode.practiceCount || 5) / 2))
    : (mode.practiceCount || 5);

  const phases = mode.phases.filter((p) => {
    if (p === 'english' && !lesson.english) return false;
    if (p === 'ship' && !lesson.lab) return false;
    return true;
  });

  const st = lessonState(lessonId);
  const resumePhase = opts.resume && phases.includes(st.lastPhase) ? st.lastPhase : phases[0];

  M = {
    lesson,
    minutes,
    mode,
    rescue: !!opts.rescue,
    eased,
    phases,
    phaseIdx: Math.max(0, phases.indexOf(resumePhase)),

    theoryPage: 0,
    theoryPages: mode.theoryPages
      ? lesson.theory.slice(0, mode.theoryPages)
      : lesson.theory,

    englishDone: false,
    englishText: '',
    englishSpoken: false,

    queue: buildQueue(lesson, practiceCount),
    qIdx: 0,
    inst: null,
    feedback: null,
    hintLevel: 0,
    wrongStreak: 0,
    combo: 0,
    right: 0,
    wrong: 0,
    retried: new Set(),

    checklist: {},
    evidence: '',
    shipped: false,

    xpEarned: 0,
    startedAt: Date.now(),
  };

  renderMission();
  scrollTop();
}

function buildQueue(lesson, count) {
  const all = (lesson.exercises || []).slice();
  // Giữ thang khó dần của curriculum thay vì xáo trộn: mc → … → bug.
  return all.slice(0, Math.min(count, all.length)).map((ex) => ({ ex, attempt: 0 }));
}

function closeMission(saveProgress = true) {
  if (saveProgress && M) {
    saveResumePoint(M.lesson.id, M.phases[M.phaseIdx], M.qIdx);
  }
  M = null;
  const cb = onExit;
  onExit = null;
  if (cb) cb();
}

/* ==========================================================================
   Khung render
   ========================================================================== */
function renderMission() {
  const stage = $('#stage');
  const phase = M.phases[M.phaseIdx];

  $('#topbar').hidden = true;
  $('#bnav').hidden = true;
  stage.classList.add('no-nav');

  stage.innerHTML = `
    <div class="mission">
      <div class="m-top">
        <button class="x" id="m-exit" aria-label="Thoát">✕</button>
        <div class="m-steps">
          ${M.phases.map((_, i) => `<i class="${i < M.phaseIdx ? 'done' : i === M.phaseIdx ? 'on' : ''}"></i>`).join('')}
        </div>
        <span class="savedot"></span>
        <div class="xsmall dim" style="white-space:nowrap">${M.mode.emoji} ${M.mode.sub}</div>
      </div>
      <div class="m-phase-tabs">
        ${M.phases.map((p, i) => `<div class="pt ${i === M.phaseIdx ? 'on' : i < M.phaseIdx ? 'done' : ''}">${PHASE_LABEL[p]}</div>`).join('')}
      </div>
      <div class="m-body" id="m-body"></div>
      <div class="m-foot"><div class="m-foot-inner" id="m-foot"></div></div>
    </div>
  `;

  $('#m-exit').onclick = async () => {
    const ok = await confirmDialog({
      title: 'Thoát bài học?',
      body: 'Tiến độ của bạn được lưu lại, nên lần sau bạn tiếp tục đúng chỗ này.',
      okText: 'Thoát',
      cancelText: 'Học tiếp',
    });
    if (ok) closeMission(true);
  };

  if (M.eased && M.phaseIdx === 0 && phase === 'learn') {
    toast('Bạn nghỉ vài ngày — hôm nay nhẹ hơn để quay lại dễ dàng 🌱', 'gold', 3400);
    S.habits.returningEasy = false;
    save();
  }

  ({ learn: renderLearn, english: renderEnglish, practice: renderPractice, ship: renderShip }[phase])();
}

const body = () => $('#m-body');
const foot = () => $('#m-foot');

function nextPhase() {
  if (M.phaseIdx < M.phases.length - 1) {
    M.phaseIdx += 1;
    M.feedback = null;
    saveResumePoint(M.lesson.id, M.phases[M.phaseIdx], 0);
    renderMission();
    scrollTop();
  } else {
    finishMission();
  }
}

/* ==========================================================================
   1. LEARN — một khái niệm, tối đa ~180 từ mỗi trang
   ========================================================================== */
function renderLearn() {
  const { lesson } = M;
  const pages = M.theoryPages;
  const page = pages[M.theoryPage];
  const last = M.theoryPage === pages.length - 1;

  let html = `
    <div class="learn-h">
      <div class="lh-icon">${esc(lesson.icon || '📘')}</div>
      <div>
        <div class="lh-t">${esc(lesson.title)}</div>
        <div class="lh-s">Tuần ${lesson.week} · ${esc(page.h)} · trang ${M.theoryPage + 1}/${pages.length}</div>
      </div>
    </div>
    <div class="card pad-l">
      <h3 style="color:var(--g);margin-bottom:12px">${esc(page.h)}</h3>
      <div class="learn-body">${paras(page.text)}</div>
      ${page.code ? codeBlock(page.code, page.codeLabel) : ''}
      ${page.note ? noteHtml(page.note) : ''}
      ${page.terms?.length ? `<div class="terms">${page.terms.map((t) => `<span class="chip blue">${esc(t)}</span>`).join('')}</div>` : ''}
      <div class="wordcount">${wordCount(page.text)} từ</div>
    </div>
  `;

  if (last && lesson.outcomes?.length) {
    html += `
      <div class="card flat">
        <div class="card-title">🎯 Sau bài này bạn sẽ</div>
        <ul class="bullets">${lesson.outcomes.map((o) => `<li>${mini(o)}</li>`).join('')}</ul>
      </div>`;
  }

  if (last && lesson.math) html += mathHtml(lesson.math);

  if (last) {
    const res = [...(lesson.resources || []), ...resourcesForWeek(lesson.week).map((r) => ({ title: r.file, note: r.topic }))];
    const uniq = res.filter((r, i, a) => a.findIndex((x) => x.title === r.title) === i).slice(0, 2);
    if (uniq.length) {
      html += `
        <div class="card flat">
          <div class="card-title">📚 Tài liệu liên quan</div>
          ${uniq.map((r) => `<div class="small" style="margin-bottom:6px"><strong class="strongtx">${esc(r.title)}</strong><br><span class="dim">${esc(r.note || '')}</span></div>`).join('')}
        </div>`;
    }
  }

  body().innerHTML = html;

  foot().innerHTML = `
    <div class="btn-row">
      ${M.theoryPage > 0 ? '<button class="btn btn-ghost" id="l-prev">← Trước</button>' : ''}
      <button class="btn btn-g" id="l-next">${last ? 'Tiếp tục →' : 'Tiếp theo →'}</button>
    </div>`;

  if (M.theoryPage > 0) {
    $('#l-prev').onclick = () => { M.theoryPage -= 1; renderLearn(); scrollTop(); };
  }
  $('#l-next').onclick = () => {
    if (!last) { M.theoryPage += 1; sfx.tap(); renderLearn(); scrollTop(); return; }
    if (!M.readXp) { M.readXp = true; M.xpEarned += addXp('read').amount; }
    nextPhase();
  };

  bindMathCheck();
}

function noteHtml(n) {
  const icon = { tip: '💡', warn: '⚠️', info: 'ℹ️', bad: '🚫', plain: '📌' }[n.kind] || 'ℹ️';
  return `<div class="note ${esc(n.kind || 'info')}"><span class="ni">${icon}</span><div>${mini(n.text)}</div></div>`;
}

function mathHtml(m) {
  return `
    <div class="card flat" id="math-card">
      <div class="card-title">📐 Toán đứng sau phần này</div>
      <p class="small">${mini(m.intuition)}</p>
      ${m.code ? codeBlock(m.code) : ''}
      ${m.check ? `
        <div class="mt-s"><strong class="strongtx small">${mini(m.check)}</strong></div>
        <div class="fill-opts mt-s" id="math-opts">
          ${(m.checkOptions || []).map((o, i) => `<button data-mo="${i}">${esc(o)}</button>`).join('')}
        </div>
        <div id="math-fb" class="small"></div>` : ''}
    </div>`;
}

function bindMathCheck() {
  const m = M.lesson.math;
  if (!m || !m.check) return;
  const wrap = $('#math-opts');
  if (!wrap) return;
  wrap.querySelectorAll('[data-mo]').forEach((b) => {
    b.onclick = () => {
      if (M.mathAnswered) return;
      M.mathAnswered = true;
      const i = Number(b.dataset.mo);
      const ok = i === m.checkAnswer;
      wrap.querySelectorAll('[data-mo]').forEach((x) => {
        const xi = Number(x.dataset.mo);
        if (xi === m.checkAnswer) x.classList.add('ok');
        else if (xi === i) x.classList.add('no');
        x.disabled = true;
      });
      $('#math-fb').innerHTML = `<div class="note ${ok ? 'tip' : 'warn'}" style="margin-top:10px"><span class="ni">${ok ? '✅' : '💡'}</span><div>${mini(m.checkExplain || '')}</div></div>`;
      if (ok) { sfx.ok(); addEvidence('math', 'recall', 1); M.xpEarned += addXp('practice').amount; }
      else sfx.no();
    };
  });
}

/* ==========================================================================
   2. ENGLISH — 5 từ dùng thật, một câu công việc, một micro-task
   ========================================================================== */
function renderEnglish() {
  const e = M.lesson.english;
  const speakable = canSpeak();

  body().innerHTML = `
    <div class="learn-h">
      <div class="lh-icon">🗣️</div>
      <div>
        <div class="lh-t">English for developers</div>
        <div class="lh-s">Từ vựng dùng thật trong công việc, không học rời rạc</div>
      </div>
    </div>

    ${e.intro ? `<div class="note plain"><span class="ni">📎</span><div>${mini(e.intro)}</div></div>` : ''}

    <div class="sec-label">5 từ của bài này</div>
    ${e.vocabulary.map((v, i) => `
      <div class="vocab">
        <span class="vterm">${esc(v.term)}</span>
        <span class="vmean">${esc(v.meaning)}</span>
        ${speakable ? `<button class="speak" data-say="${i}" aria-label="Đọc ${esc(v.term)}">🔊</button>` : ''}
      </div>
      <div class="vocab-ex">“${esc(v.example)}”</div>
    `).join('')}

    <div class="sec-label">Câu dùng trong công việc</div>
    <div class="sentence-card">
      <div class="sc-en">${esc(e.sentence.en)}</div>
      <div class="sc-vi">${esc(e.sentence.vi)}</div>
      ${speakable ? '<button class="btn btn-s btn-ghost mt-s" id="say-sentence">🔊 Nghe và đọc theo</button>' : ''}
    </div>

    <div class="sec-label">Micro-task</div>
    <div class="card">
      <p class="small mb-s">${mini(e.workplaceTask)}</p>
      <div class="xsmall dim mb-s">Viết theo cách của riêng bạn — không cần giống câu mẫu. Bấm "Kiểm tra ngữ pháp" để xem gợi ý sửa lỗi và chính tả.</div>
      <textarea class="input" id="en-task" rows="4" placeholder="Viết bằng tiếng Anh…">${esc(M.englishText)}</textarea>
      <div class="row between mt-s">
        <span class="xsmall dim" id="en-count">0 / ${e.minWords || 10} từ</span>
        <div class="btn-row" style="gap:8px">
          <button class="btn btn-s btn-ghost" id="en-grammar">🔍 Kiểm tra ngữ pháp</button>
          <button class="btn btn-s btn-ghost" id="en-hint">Xem câu mẫu</button>
        </div>
      </div>
      <div id="en-grammar-box"></div>
      <div id="en-hint-box"></div>
    </div>
    <div class="note info"><span class="ni">💡</span><div>Thuật ngữ kỹ thuật luôn giữ nguyên tiếng Anh: <code class="inline">request</code>, <code class="inline">endpoint</code>, <code class="inline">dependency</code> — không dịch sang tiếng Việt.</div></div>
  `;

  foot().innerHTML = `<button class="btn btn-g btn-full" id="en-next" disabled>Tiếp tục →</button>`;

  const ta = $('#en-task');
  const counter = $('#en-count');
  const nextBtn = $('#en-next');
  const min = e.minWords || 10;

  const refresh = () => {
    const n = wordCount(ta.value);
    M.englishText = ta.value;
    counter.textContent = `${n} / ${min} từ`;
    counter.style.color = n >= min ? 'var(--g)' : 'var(--tx3)';
    nextBtn.disabled = n < min;
    nextBtn.textContent = n < min ? `Cần thêm ${min - n} từ` : 'Tiếp tục →';
  };
  ta.oninput = refresh;
  refresh();

  $$safe('[data-say]').forEach((b) => {
    b.onclick = () => { speak(e.vocabulary[Number(b.dataset.say)].term); M.englishSpoken = true; };
  });
  const ss = $('#say-sentence');
  if (ss) ss.onclick = () => { speak(e.sentence.en); M.englishSpoken = true; };

  $('#en-hint').onclick = () => {
    $('#en-hint-box').innerHTML = `<div class="note tip" style="margin-top:10px"><span class="ni">✍️</span><div><strong>Một cách viết khả dĩ</strong> (không phải đáp án duy nhất): ${mini(e.taskHint || 'Viết ngắn, đúng, dùng từ trong danh sách trên.')}</div></div>`;
    $('#en-hint').disabled = true;
  };

  let grammarBusy = false;
  $('#en-grammar').onclick = async () => {
    const text = ta.value.trim();
    const box = $('#en-grammar-box');
    const btn = $('#en-grammar');
    if (!text) { toast('Viết câu trước đã', 'red'); return; }
    if (grammarBusy) return;
    grammarBusy = true;
    btn.disabled = true;
    btn.textContent = 'Đang kiểm tra…';
    box.innerHTML = '';
    try {
      const issues = await checkGrammar(text);
      box.innerHTML = issues.length
        ? `<div class="note warn" style="margin-top:10px"><span class="ni">✍️</span><div>
            ${issues.map((it) => `<div class="mb-s">“${esc(it.original)}” — ${esc(it.message)}${
              it.suggestions.length ? ` → gợi ý: <em>${it.suggestions.map(esc).join(', ')}</em>` : ''
            }</div>`).join('')}
          </div></div>`
        : `<div class="note tip" style="margin-top:10px"><span class="ni">✅</span><div>Không thấy lỗi ngữ pháp/chính tả rõ ràng.</div></div>`;
    } catch {
      box.innerHTML = `<div class="note plain" style="margin-top:10px"><span class="ni">⚠️</span><div>Không kiểm tra được lúc này (có thể do mạng) — không sao, bạn vẫn tiếp tục bình thường.</div></div>`;
    } finally {
      grammarBusy = false;
      btn.disabled = false;
      btn.textContent = '🔍 Kiểm tra ngữ pháp';
    }
  };

  nextBtn.onclick = () => {
    M.englishDone = true;
    M.xpEarned += addXp('english').amount;
    // Viết được bằng tiếng Anh về việc mình làm chính là bằng chứng "Explain" (§10).
    addEvidence('english', 'explain', 1);
    sfx.ok();
    nextPhase();
  };
}

const $$safe = (sel) => Array.from(document.querySelectorAll(sel));

/* ==========================================================================
   3. PRACTICE — thang bài tập, xử lý sai thích ứng
   ========================================================================== */
function renderPractice() {
  if (!M.queue.length) { nextPhase(); return; }
  if (M.qIdx >= M.queue.length) { nextPhase(); return; }

  const item = M.queue[M.qIdx];
  M.inst = createExercise(item.ex, { onChange: syncPracticeFoot });

  const total = M.queue.length;
  let html = `
    <div class="row between mb-s">
      <span class="xsmall dim">Câu ${Math.min(M.qIdx + 1, total)} / ${total}</span>
      ${M.combo >= 2 ? `<span class="chip gold">🔥 combo ${M.combo}</span>` : ''}
    </div>
    <div class="bar thin mb"><i style="width:${Math.round((M.qIdx / total) * 100)}%"></i></div>
  `;

  // Sai 2 lần liên tiếp → mở lại lý thuyết, không chặn, không trừ gì.
  if (M.wrongStreak >= 2) html += miniLessonHtml();

  html += `<div id="ex-host"></div>`;
  html += `<div id="hint-host"></div>`;

  body().innerHTML = html;
  const host = $('#ex-host');
  host.innerHTML = M.inst.render();
  bindExercise(M.inst, host);

  renderPracticeFoot();
  saveResumePoint(M.lesson.id, 'practice', M.qIdx);
}

function miniLessonHtml() {
  const p = M.lesson.theory[0];
  return `
    <div class="card" style="border-color:var(--gold)">
      <div class="card-title">📖 Cùng xem lại khái niệm</div>
      <p class="small">${mini(p.text.split('\n')[0])}</p>
      ${p.code ? codeBlock(p.code) : ''}
      <div class="xsmall dim">Sai hai lần là dấu hiệu nên đọc lại, không phải dấu hiệu bạn kém. Hint bên dưới đã mở miễn phí.</div>
    </div>`;
}

function syncPracticeFoot() {
  const host = $('#ex-host');
  if (host && M.inst) {
    host.innerHTML = M.inst.render();
    bindExercise(M.inst, host);
  }
  renderPracticeFoot();
}

function renderPracticeFoot() {
  const canCheck = M.inst.canCheck();
  const hints = hintsFor(M.inst.ex);
  const freeHint = M.wrongStreak >= 2;

  foot().innerHTML = `
    <div class="btn-row">
      ${hints.length && !M.inst.locked
        ? `<button class="btn btn-ghost btn-s" id="p-hint" style="flex:0 0 auto;min-width:92px">
             ${freeHint ? '💡 Hint' : '💡 Hint'}
           </button>`
        : ''}
      <button class="btn ${canCheck ? 'btn-g' : ''}" id="p-check" ${canCheck ? '' : 'disabled'}>Kiểm tra</button>
    </div>`;

  const hb = $('#p-hint');
  if (hb) {
    hb.onclick = () => {
      const list = hintsFor(M.inst.ex);
      if (M.hintLevel >= list.length) { toast('Hết hint cho câu này rồi', '', 1600); return; }
      const h = list[M.hintLevel];
      M.hintLevel += 1;
      $('#hint-host').innerHTML += `
        <div class="note tip"><span class="ni">💡</span><div><strong class="strongtx">Hint ${M.hintLevel}:</strong> ${mini(h)}</div></div>`;
      sfx.tap();
    };
  }

  $('#p-check').onclick = () => { if (M.inst.canCheck()) doCheck(); };
}

function doCheck() {
  const inst = M.inst;
  const correct = inst.check();

  // Render lại ở trạng thái đã khoá để thấy đáp án đúng/sai.
  const host = $('#ex-host');
  host.innerHTML = inst.render();

  if (correct) {
    M.right += 1;
    M.combo += 1;
    M.wrongStreak = 0;
    S.stats.exercisesRight += 1;
    S.stats.maxCombo = Math.max(S.stats.maxCombo, M.combo);

    const xp = addXp('practice', M.combo >= 3 ? 2 : 1);
    M.xpEarned += xp.amount;
    addEvidence(inst.ex.skill || 'programming', evidenceKind(inst.ex.type), 1);

    sfx.ok();
    if (M.combo >= 3) { showCombo(M.combo); sfx.combo(); }
    showFeedback(true, xp.amount);
  } else {
    M.wrong += 1;
    M.combo = 0;
    M.wrongStreak += 1;
    S.stats.exercisesWrong += 1;
    sfx.no();
    showFeedback(false, 0);
  }
  save();
}

function showCombo(n) {
  const p = el('div', { class: 'combo-pop', text: `Combo x${n}! 🔥` });
  document.body.append(p);
  setTimeout(() => p.remove(), 1500);
}

function showFeedback(correct, xp) {
  const inst = M.inst;
  const ex = inst.ex;
  const reveal = inst.reveal();
  const answer = inst.answerText();

  /* Sai lần đầu thì được làm lại một lượt ở cuối (roadmap §4: "câu tương tự"). */
  const item = M.queue[M.qIdx];
  const willRetry = !correct && item.attempt === 0 && !M.retried.has(M.qIdx);
  if (willRetry) {
    item.attempt = 1;
    M.retried.add(M.qIdx);
    M.queue.push({ ex, attempt: 1, isRetry: true });
  }

  const fb = el('div', { class: `fb ${correct ? 'ok' : 'no'}` });
  fb.innerHTML = `
    <div class="fb-inner">
      <div class="fb-h">
        <span>${correct ? '✅' : '💡'}</span>
        <span>${correct ? pick(MSG_RIGHT) : pick(MSG_WRONG)}</span>
        ${correct && xp ? `<span class="chip g" style="margin-left:auto">+${xp} XP</span>` : ''}
      </div>
      ${!correct && answer ? `<div class="fb-x"><strong>Đáp án đúng:</strong> ${esc(answer)}</div>` : ''}
      <div class="fb-x">${mini(ex.explain || '')}</div>
      ${!correct && reveal ? reveal : ''}
      ${willRetry ? '<div class="fb-x" style="opacity:.85">Câu này sẽ quay lại ở cuối để bạn làm lại.</div>' : ''}
      <button class="btn ${correct ? 'btn-g' : 'btn-red'} btn-full" id="fb-next">Tiếp tục</button>
    </div>`;

  // Thay thanh foot bằng khối feedback.
  const old = document.querySelector('.m-foot');
  if (old) old.style.display = 'none';
  document.querySelector('.mission').append(fb);

  $('#fb-next').onclick = () => {
    fb.remove();
    if (old) old.style.display = '';
    M.qIdx += 1;
    M.hintLevel = 0;
    M.inst = null;
    if (M.qIdx >= M.queue.length) nextPhase();
    else { renderPractice(); scrollTop(); }
  };
}

/* ==========================================================================
   4. SHIP — lab checklist + evidence
   ========================================================================== */
function renderShip() {
  const lab = M.lesson.lab;
  const items = lab.checklist || [];
  const runnerNote = {
    local: 'Lab này làm trên **máy của bạn** — đó là chủ ý: dùng được editor và terminal thật là một phần mục tiêu của giai đoạn này.',
    js: 'Lab này chạy được ngay trong **Code Lab** của app, có test tự động.',
    sql: 'Lab này chạy được ngay trong **SQL Lab** của app, trên database thật.',
  }[lab.runner || 'local'];

  body().innerHTML = `
    <div class="learn-h">
      <div class="lh-icon">🚢</div>
      <div>
        <div class="lh-t">Ship</div>
        <div class="lh-s">Tạo ra một thứ kiểm tra được — không chỉ đọc hiểu</div>
      </div>
    </div>

    <div class="card pad-l">
      <div class="card-title">🎯 Nhiệm vụ</div>
      <p>${mini(lab.task)}</p>
      ${lab.why ? `<div class="note info" style="margin-top:12px"><span class="ni">🧭</span><div><strong class="strongtx">Vì sao:</strong> ${mini(lab.why)}</div></div>` : ''}
      ${runnerNote ? `<div class="note plain"><span class="ni">📍</span><div>${mini(runnerNote)}</div></div>` : ''}
      ${lab.runner === 'js' ? '<button class="btn btn-s btn-blue mt-s" id="go-codelab">Mở Code Lab →</button>' : ''}
      ${lab.runner === 'sql' ? '<button class="btn btn-s btn-blue mt-s" id="go-sqllab">Mở SQL Lab →</button>' : ''}
    </div>

    ${lab.verify ? `
    <div class="sec-label">Kiểm tra tự động</div>
    <div class="card" id="ws-card">
      <div class="btn-row mb-s">
        <button class="btn btn-s btn-ghost" id="ws-tab-virtual">🧪 Workspace giả lập (mọi máy)</button>
        ${supportsWorkspace() ? '<button class="btn btn-s btn-ghost" id="ws-tab-real">📁 Folder thật trên máy</button>' : ''}
      </div>
      <div class="xsmall dim mb-s" id="ws-status">Đang kiểm tra…</div>
      <div id="ws-result"></div>
      <div id="ws-actions"></div>
    </div>` : ''}

    <div class="sec-label">Checklist</div>
    ${items.map((c, i) => `
      <div class="check ${M.checklist[i] ? 'on' : ''}" data-chk="${i}">
        <div class="box">✓</div><div class="ctx">${mini(c)}</div>
      </div>`).join('')}

    <div class="sec-label">Bằng chứng</div>
    <div class="card">
      <label class="label" for="ev">${esc(lab.evidencePrompt || 'Dán bằng chứng của bạn')}</label>
      ${lab.evidenceType === 'url'
        ? `<input class="input" id="ev" type="url" inputmode="url" placeholder="https://github.com/..." value="${esc(M.evidence)}">`
        : `<textarea class="input mono" id="ev" rows="5" placeholder="Dán code, kết quả terminal, hoặc ghi chú…">${esc(M.evidence)}</textarea>`}
      <div class="xsmall dim mt-s">Bằng chứng được lưu vào Projects để sau này dùng cho CV và phỏng vấn.</div>
    </div>
  `;

  foot().innerHTML = `
    <div class="btn-row">
      <button class="btn btn-ghost" id="ship-later" style="flex:0 0 auto;min-width:104px">Làm sau</button>
      <button class="btn btn-g" id="ship-done">Đã ship 🚢</button>
    </div>
    <div class="xsmall dim center mt-s" id="ship-note"></div>`;

  body().querySelectorAll('[data-chk]').forEach((d) => {
    d.onclick = () => {
      const i = Number(d.dataset.chk);
      M.checklist[i] = !M.checklist[i];
      d.classList.toggle('on', M.checklist[i]);
      sfx.tap();
      updateShipNote();
    };
  });

  const ev = $('#ev');
  ev.oninput = () => { M.evidence = ev.value; updateShipNote(); };

  const gc = $('#go-codelab');
  if (gc) gc.onclick = () => { closeMission(true); location.hash = `#/lab/code/${M.lesson?.id || ''}`; };
  const gs = $('#go-sqllab');
  if (gs) gs.onclick = () => { closeMission(true); location.hash = '#/lab/sql'; };

  if (lab.verify) {
    const tv = $('#ws-tab-virtual'); const tr = $('#ws-tab-real');
    if (tv) tv.onclick = () => initVirtualWorkspacePanel(lab.verify);
    if (tr) tr.onclick = () => initWorkspacePanel(lab.verify);
    initVirtualWorkspacePanel(lab.verify);
  }

  $('#ship-later').onclick = () => finishMission({ shipped: false });
  $('#ship-done').onclick = () => {
    const items2 = M.lesson.lab.checklist || [];
    const checked = items2.filter((_, i) => M.checklist[i]).length;
    if (!M.evidence.trim()) { toast('Cần dán bằng chứng trước khi ship', 'red'); return; }
    if (checked < items2.length) {
      toast(`Còn ${items2.length - checked} mục chưa tick — tick hết rồi hãy ship`, 'red', 2600);
      return;
    }
    M.shipped = true;
    finishMission({ shipped: true });
  };

  updateShipNote();
}

/* ---------- Workspace giả lập trong app (vfs) — hoạt động trên mọi máy ----------
   Mô phỏng terminal tối giản: mkdir/touch/ls/cat/echo/rm. Không đụng file thật,
   không cần quyền, dùng được trên điện thoại. Mặc định là tab chính của Ship. */
async function initVirtualWorkspacePanel(verify) {
  const status = $('#ws-status');
  const result = $('#ws-result');
  const actions = $('#ws-actions');
  if (!status || !actions) return;

  let map = await vfsLoad();

  const renderAll = (output) => {
    const rows = vfsVerifyEntries(map, verify);
    status.textContent = 'Workspace giả lập trong app — chạy lệnh terminal tối giản dưới đây, kết quả kiểm tra tự động theo lệnh bạn chạy.';
    result.innerHTML = rows.map((r) => `
      <div class="kv"><span class="k">${r.ok ? '✅' : '❌'} ${esc(r.path)}</span><span class="v" style="color:${r.ok ? 'var(--g)' : 'var(--red)'}">${esc(r.message)}</span></div>
    `).join('')
      + `<pre class="mono xsmall" id="vfs-tree" style="margin-top:8px;white-space:pre-wrap">${esc(vfsTreeLines(map).join('\n'))}</pre>`
      + (output !== undefined ? `<div class="xsmall mono mt-s" id="vfs-out">${esc(output)}</div>` : '<div class="xsmall mono mt-s" id="vfs-out"></div>');
  };

  actions.innerHTML = `
    <div class="btn-row">
      <input class="input mono" id="vfs-cmd" placeholder="mkdir hello  ·  touch hello/main.py  ·  ls  ·  cat hello/main.py">
      <button class="btn btn-s btn-blue" id="vfs-run" style="flex:0 0 auto">Chạy</button>
    </div>
    <button class="btn btn-s btn-ghost mt-s" id="vfs-reset">🧹 Xoá sạch workspace giả lập</button>`;

  renderAll();

  const runLine = async () => {
    const input = $('#vfs-cmd');
    const line = input.value;
    if (!line.trim()) return;
    let out;
    try { out = vfsRun(map, line).output; } catch (err) { out = '❌ ' + err.message; }
    await vfsSave(map);
    input.value = '';
    renderAll(out);
    sfx.tap();
  };
  $('#vfs-run').onclick = runLine;
  $('#vfs-cmd').onkeydown = (e) => { if (e.key === 'Enter') runLine(); };
  $('#vfs-reset').onclick = async () => {
    const yes = await confirmDialog({ title: 'Xoá sạch workspace giả lập?', body: 'Mọi folder/file bạn tạo trong workspace giả lập sẽ mất. Không ảnh hưởng tới máy thật.', okText: 'Xoá sạch', okClass: 'btn-red' });
    if (!yes) return;
    map = {};
    await vfsSave(map);
    renderAll('Đã xoá sạch.');
  };
}

/* ---------- Workspace thật: kiểm tra file/folder có tồn tại trên máy không ----------
   Chỉ Chrome/Edge desktop hỗ trợ (File System Access API). Nơi khác tự rơi về
   tự khai qua checklist — không có gì bị chặn thêm, đúng bất biến §5.1. */
async function initWorkspacePanel(verify) {
  const status = $('#ws-status');
  const actions = $('#ws-actions');
  const result = $('#ws-result');
  if (!status || !actions) return;

  if (!supportsWorkspace()) {
    status.textContent = 'Trình duyệt/thiết bị này không hỗ trợ kiểm tra tự động (cần Chrome hoặc Edge trên máy tính) — cứ tự tick checklist bên dưới như bình thường.';
    return;
  }

  const renderResults = (rows) => {
    result.innerHTML = rows.map((r) => `
      <div class="kv"><span class="k">${r.ok ? '✅' : '❌'} ${esc(r.path)}</span><span class="v" style="color:${r.ok ? 'var(--g)' : 'var(--red)'}">${esc(r.message)}</span></div>
    `).join('');
  };

  const showChecked = async (handle) => {
    status.innerHTML = `Folder: <strong>${esc(handle.name)}</strong>`;
    actions.innerHTML = `<button class="btn btn-s btn-ghost" id="ws-recheck">🔍 Kiểm tra lại</button><button class="btn btn-s btn-ghost" id="ws-change">Đổi folder</button>`;
    $('#ws-recheck').onclick = async () => {
      result.innerHTML = 'Đang kiểm tra…';
      renderResults(await verifyEntries(handle, verify));
      sfx.tap();
    };
    $('#ws-change').onclick = async () => {
      try { await pickWorkspace(); } catch (err) { toast(err.message, 'red', 3200); return; }
      initWorkspacePanel(verify);
    };
    renderResults(await verifyEntries(handle, verify));
  };

  const handle = await getWorkspaceHandle().catch(() => null);
  if (handle) { showChecked(handle); return; }

  status.textContent = 'Chưa chọn folder làm việc trên máy.';
  actions.innerHTML = `<button class="btn btn-s btn-blue" id="ws-pick">📁 Chọn folder làm việc</button>`;
  $('#ws-pick').onclick = async () => {
    try {
      const h = await pickWorkspace();
      showChecked(h);
    } catch (err) {
      toast(err.message, 'red', 3200);
    }
  };
}

function updateShipNote() {
  const items = M.lesson.lab.checklist || [];
  const checked = items.filter((_, i) => M.checklist[i]).length;
  const hasEv = !!M.evidence.trim();
  const n = $('#ship-note');
  if (!n) return;
  n.textContent = checked === items.length && hasEv
    ? 'Đủ điều kiện ship — +20 XP lab, +30 XP ship'
    : `${checked}/${items.length} mục · bằng chứng ${hasEv ? 'đã có' : 'chưa có'}`;
}

/* ==========================================================================
   Kết thúc
   ========================================================================== */
function finishMission(opts = {}) {
  const lesson = M.lesson;
  const shipped = !!opts.shipped;
  const total = M.right + M.wrong;
  const score = total ? Math.round((M.right / total) * 100) : 100;
  const minutes = Math.max(1, Math.round((Date.now() - M.startedAt) / 60000));

  if (shipped) {
    M.xpEarned += addXp('lab').amount;
    M.xpEarned += addXp('ship').amount;
    S.stats.shipped += 1;
    for (const sk of lesson.skills || []) addEvidence(sk, 'ship', 1);

    const pid = lesson.id;
    S.portfolio.projects[pid] = {
      id: pid,
      name: lesson.title,
      week: lesson.week,
      shipped: true,
      evidence: M.evidence,
      evidenceType: lesson.lab.evidenceType || 'text',
      checklist: { ...M.checklist },
      shippedAt: new Date().toISOString(),
    };
    if (/^https?:\/\//i.test(M.evidence.trim())) {
      S.portfolio.evidenceLinks.push({ lessonId: pid, url: M.evidence.trim(), at: new Date().toISOString() });
    }
    sfx.ship();
  } else {
    sfx.done();
  }

  const streakUp = markActiveToday();
  const first = completeLesson(lesson.id, { score, skills: lesson.skills || [] });
  // Kết thúc mission là lúc đáng giá nhất của cả phiên học — ghi ngay, không
  // chờ debounce, để người học đóng tab liền cũng không mất XP vừa kiếm được.
  flush();

  const lvl = Math.floor(Math.sqrt(Math.max(0, S.xp) / 50)) + 1;

  $('#stage').innerHTML = `
    <div class="done-screen">
      <div class="d-burst">${shipped ? '🚢' : '🎉'}</div>
      <h1>${shipped ? 'Đã ship!' : 'Hoàn thành!'}</h1>
      <p class="small" style="max-width:320px">
        ${esc(lesson.title)}${M.rescue ? ' · bài cứu streak' : ''}
      </p>
      <div class="done-rewards">
        <div class="reward"><div class="rv" style="color:var(--g)">+${M.xpEarned}</div><div class="rl">XP</div></div>
        <div class="reward"><div class="rv" style="color:var(--gold)">${S.habits.streak}</div><div class="rl">ngày streak${streakUp ? ' ↑' : ''}</div></div>
        <div class="reward"><div class="rv" style="color:var(--blue)">${score}%</div><div class="rl">chính xác</div></div>
      </div>
      <div class="row wrap-row center" style="justify-content:center;gap:8px;margin-bottom:8px">
        <span class="chip">⏱️ ${minutes} phút</span>
        <span class="chip">✅ ${M.right} đúng</span>
        ${M.wrong ? `<span class="chip red">↻ ${M.wrong} làm lại</span>` : ''}
        <span class="chip blue">Level ${lvl}</span>
      </div>
      ${!shipped && lesson.lab ? `
        <div class="note warn" style="max-width:360px;text-align:left">
          <span class="ni">🚢</span>
          <div>Bạn chưa ship lab của bài này. Bài chỉ được tính <strong class="strongtx">mastered</strong> khi có artifact kiểm tra được — mở lại bài này từ Learn khi bạn làm xong.</div>
        </div>` : ''}
      <div class="btn-row" style="max-width:340px;width:100%;margin-top:14px">
        <button class="btn btn-ghost" id="d-home">Về Today</button>
        <button class="btn btn-g" id="d-next">Bài tiếp theo →</button>
      </div>
    </div>`;

  if (M.xpEarned >= 40) sfx.level();

  const goHome = () => { M = null; const cb = onExit; onExit = null; if (cb) cb('home'); };
  $('#d-home').onclick = goHome;
  $('#d-next').onclick = () => { M = null; const cb = onExit; onExit = null; if (cb) cb('next'); };
}
