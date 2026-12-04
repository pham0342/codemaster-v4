/* ==========================================================================
   learn.js — Roadmap 32 tuần, khoá theo prerequisite thực tế (roadmap §7)
   ========================================================================== */

import { $, esc, mini, toast, sfx, scrollTop } from '../core/ui.js';
import { S, isDone, lessonState, masteryScore, save } from '../core/state.js';
import {
  PHASES, TRACKS, TRACK_WEEKS, PHASE_C,
  weeksInPhase, lessonsInWeek, weekStats, phaseStats,
  isUnlocked, lockReason, currentWeek, trackIntro, findLesson,
} from '../data/curriculum.js';

let openWeeks = new Set();
let view = 'all';

export function renderLearn(nav) {
  const stage = $('#stage');
  const week = currentWeek();
  if (!openWeeks.size) openWeeks.add(week);

  stage.innerHTML = `
    <div class="wrap">
      <div class="seg" id="seg">
        <button data-v="all" class="${view === 'all' ? 'act' : ''}">Tất cả</button>
        <button data-v="now" class="${view === 'now' ? 'act' : ''}">Đang học</button>
        <button data-v="tracks" class="${view === 'tracks' ? 'act' : ''}">Tracks</button>
      </div>
      <div id="learn-body"></div>
    </div>`;

  $('#seg').querySelectorAll('[data-v]').forEach((b) => {
    b.onclick = () => { view = b.dataset.v; sfx.tap(); renderLearn(nav); scrollTop(); };
  });

  const body = $('#learn-body');
  if (view === 'tracks') renderTracks(body, nav);
  else renderWeeks(body, nav, view === 'now' ? week : null);
}

/* ---------- Danh sách tuần ---------- */
function renderWeeks(root, nav, onlyAround) {
  let html = '';

  for (const phase of PHASES) {
    const ps = phaseStats(phase.id);
    const weeks = weeksInPhase(phase.id);

    if (onlyAround) {
      const inRange = weeks.some((w) => Math.abs(w - onlyAround) <= 1);
      if (!inRange) continue;
    }

    html += `
      <div class="phase-head">
        <span class="ph-i">${esc(phase.icon)}</span>
        <div class="grow">
          <div class="ph-t">${esc(phase.name)}</div>
          <div class="ph-s">Tuần ${phase.weeks[0]}–${phase.weeks[1]} · ${esc(phase.blurb)}</div>
        </div>
      </div>`;

    if (ps.total) {
      html += `<div class="row mb" style="gap:10px">
        <span class="bar thin"><i style="width:${ps.pct}%"></i></span>
        <span class="xsmall dim" style="white-space:nowrap">${ps.done}/${ps.total}</span>
      </div>`;
    }

    for (const w of weeks) {
      if (onlyAround && Math.abs(w - onlyAround) > 1) continue;
      html += weekCard(w, phase, nav);
    }
  }

  root.innerHTML = html + '<div class="mb-l"></div>';

  root.querySelectorAll('[data-week]').forEach((h) => {
    h.onclick = () => {
      const key = h.dataset.week;
      if (openWeeks.has(key)) openWeeks.delete(key); else openWeeks.add(key);
      sfx.tap();
      renderLearn(nav);
    };
  });

  root.querySelectorAll('[data-lesson]').forEach((r) => {
    r.onclick = () => {
      const id = r.dataset.lesson;
      if (!isUnlocked(id)) { toast(lockReason(id), 'red', 2800); return; }
      nav.openMission(id, { resume: lessonState(id).status === 'started' });
    };
  });
}

function weekCard(w, phase, nav) {
  const cur = currentWeek();
  const lessons = lessonsInWeek(w, phase.id === 'track' ? 'track' : phase.id);
  const ws = weekStats(w, phase.id === 'track' ? 'track' : phase.id);
  const key = `${phase.id}-${w}`;
  const open = openWeeks.has(key) || openWeeks.has(w);

  // Tuần chưa có lesson chi tiết: hiện lộ trình (deliverable) thay vì bỏ trống.
  const outline = outlineFor(phase, w);
  const hasContent = lessons.length > 0;
  const locked = hasContent && lessons.every((l) => !isUnlocked(l.id));
  const complete = ws.complete;

  let cls = 'week';
  if (complete) cls += ' done';
  else if (w === cur) cls += ' cur';
  if (locked && !complete) cls += ' lock';
  if (open) cls += ' open';

  let body = '';
  if (open) {
    body += '<div class="week-body">';
    if (outline) {
      body += `<div class="week-outcome"><strong class="strongtx">Kết quả bắt buộc:</strong> ${esc(outline.deliverable)}</div>`;
    }
    if (hasContent) {
      for (const l of lessons) {
        const unlocked = isUnlocked(l.id);
        const d = isDone(l.id);
        const st = lessonState(l.id);
        body += `
          <div class="lesson-row ${d ? 'done' : ''} ${unlocked ? '' : 'lock'}" data-lesson="${esc(l.id)}">
            <div class="lst">${d ? '✓' : unlocked ? esc(l.icon || '•') : '🔒'}</div>
            <div class="lsname">
              ${esc(l.title)}
              ${st.status === 'started' && !d ? '<span class="chip gold" style="margin-left:6px">đang làm</span>' : ''}
              ${l.intro ? '<span class="chip purple" style="margin-left:6px">nhập môn</span>' : ''}
            </div>
            <div class="lsmeta">${l.duration}′${d && st.score ? ` · ${st.score}%` : ''}</div>
          </div>`;
      }
    } else {
      body += `
        <div class="note plain"><span class="ni">🗓️</span><div>
          Nội dung chi tiết cho tuần này thuộc bản cập nhật tiếp theo.
          ${outline ? `Chủ đề: <strong class="strongtx">${esc(outline.title)}</strong>.` : ''}
        </div></div>`;
    }
    body += '</div>';
  }

  const title = hasContent ? weekTitle(w, phase, lessons) : (outline?.title || `Tuần ${w}`);

  return `
    <div class="${cls}">
      <div class="week-h" data-week="${esc(key)}">
        <div class="week-badge">
          <span class="wn">${w}</span><span class="wl">TUẦN</span>
        </div>
        <div class="week-t">
          <div class="wt">${esc(title)}</div>
          <div class="ws">${hasContent ? `${ws.done}/${ws.total} bài` : 'lộ trình'}${w === cur ? ' · đang học' : ''}</div>
        </div>
        <span class="week-arrow">▶</span>
      </div>
      ${body}
    </div>`;
}

function weekTitle(w, phase, lessons) {
  const titles = {
    1: 'Máy tính, file, editor, chạy chương trình',
    2: 'Biến, kiểu dữ liệu, input/output',
    3: 'Điều kiện và Boolean',
    4: 'Vòng lặp',
    5: 'Function và chia nhỏ bài toán',
    6: 'List, dictionary và string',
    7: 'Lỗi, debugging và test cơ bản',
    8: 'Beginner project + Git nhập môn',
    9: 'Git, terminal và English for developers',
    10: 'Python problem solving',
    11: 'DSA nhập môn và Big-O trực quan',
    12: 'SQL và database design',
    13: 'HTTP, REST, JSON, API',
    14: 'Debugging, testing, clean code',
    15: 'Linux, process, network, Docker',
    16: 'Common Core capstone',
  };
  if (titles[w]) return titles[w];
  if (phase.id === 'track') return 'Nhập môn ba nhánh';
  return lessons[0]?.title || `Tuần ${w}`;
}

function outlineFor(phase, w) {
  if (phase.id === 'career') return PHASE_C.find((x) => x.week === w) || null;
  if (phase.id === 'track') {
    const t = S.profile.track || 'backend';
    return (TRACK_WEEKS[t] || []).find((x) => x.week === w) || null;
  }
  return null;
}

/* ---------- Tab Tracks ---------- */
function renderTracks(root, nav) {
  const chosen = S.profile.track;
  let html = `
    <div class="note info"><span class="ni">🧭</span><div>
      Bạn học <strong class="strongtx">một</strong> track chính, nhưng xem được bài nhập môn của cả ba.
      Track chỉ bắt đầu từ tuần 17, nên không cần quyết định sớm.
    </div></div>`;

  for (const t of TRACKS) {
    const intro = trackIntro(t.id);
    const isChosen = chosen === t.id;
    const introDone = intro && isDone(intro.id);
    const weeks = TRACK_WEEKS[t.id] || [];
    const gateOk = !t.gate || masteryScore(t.gate.skill) >= t.gate.min;

    html += `
      <div class="card ${isChosen ? '' : ''}" style="${isChosen ? 'border-color:var(--g)' : ''}">
        <div class="row mb-s">
          <span style="font-size:28px">${esc(t.icon)}</span>
          <div class="grow">
            <div class="card-title" style="margin-bottom:2px">
              ${esc(t.name)}
              ${isChosen ? '<span class="chip g">đang chọn</span>' : ''}
              ${t.recommended && !isChosen ? '<span class="chip gold">gợi ý</span>' : ''}
            </div>
            <div class="xsmall dim">${esc(t.stack)}</div>
          </div>
        </div>
        <p class="small">${esc(t.why)}</p>
        ${t.warning ? `<div class="note warn"><span class="ni">⚠️</span><div>${mini(t.warning)}</div></div>` : ''}
        ${t.ethics ? `<div class="note bad"><span class="ni">⚖️</span><div>${mini(t.ethics)}</div></div>` : ''}
        ${t.gate && !gateOk ? `
          <div class="note plain"><span class="ni">🔒</span><div>
            Bài nâng cao cần <strong class="strongtx">${esc(t.gate.skill)} ≥ ${t.gate.min}%</strong> (hiện ${masteryScore(t.gate.skill)}%).
            Math Bridge tuần ${t.gate.bridgeWeeks.join(', ')} sẽ mở trước.
          </div></div>` : ''}

        <div class="row wrap-row mt-s" style="gap:6px">
          ${t.roles.map((r) => `<span class="chip">${esc(r)}</span>`).join('')}
        </div>

        <details class="mt-s">
          <summary class="small" style="cursor:pointer;color:var(--blue)">Xem lộ trình 8 tuần</summary>
          <div class="mt-s">
            ${weeks.map((w) => `
              <div class="kv">
                <span class="k">T${w.week}${w.bridge ? ' 🌉' : ''} ${esc(w.title)}</span>
                <span class="v xsmall" style="max-width:45%">${esc(w.deliverable)}</span>
              </div>`).join('')}
          </div>
        </details>

        <div class="btn-row mt">
          ${intro ? `<button class="btn btn-s ${introDone ? 'btn-ghost' : 'btn-blue'}" data-intro="${esc(intro.id)}">
            ${introDone ? '✓ Đã xem nhập môn' : 'Xem bài nhập môn'}
          </button>` : ''}
          ${isChosen
            ? '<button class="btn btn-s btn-ghost" disabled>Track chính</button>'
            : `<button class="btn btn-s btn-g" data-pick="${esc(t.id)}">Chọn track này</button>`}
        </div>
      </div>`;
  }

  html += `
    <div class="phase-head">
      <span class="ph-i">🎯</span>
      <div class="grow">
        <div class="ph-t">Internship & Portfolio</div>
        <div class="ph-s">Tuần 25–32 · sau khi xong track</div>
      </div>
    </div>
    <div class="card flat">
      ${PHASE_C.map((w) => `
        <div class="kv">
          <span class="k">T${w.week} ${esc(w.title)}</span>
          <span class="v xsmall" style="max-width:45%">${esc(w.deliverable)}</span>
        </div>`).join('')}
    </div>
    <div class="mb-l"></div>`;

  root.innerHTML = html;

  root.querySelectorAll('[data-intro]').forEach((b) => {
    b.onclick = () => {
      const id = b.dataset.intro;
      if (!isUnlocked(id)) { toast(lockReason(id), 'red', 3000); return; }
      nav.openMission(id);
    };
  });

  root.querySelectorAll('[data-pick]').forEach((b) => {
    b.onclick = () => {
      S.profile.track = b.dataset.pick;
      save();
      sfx.ok();
      const t = TRACKS.find((x) => x.id === b.dataset.pick);
      toast(`Track chính: ${t.short}`, 'g');
      renderLearn(nav);
    };
  });
}

export function resetLearnView() { view = 'all'; openWeeks = new Set(); }
