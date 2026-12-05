/* ==========================================================================
   today.js — màn hình Today (roadmap §7)

   Chỉ hiện MỘT nhiệm vụ tiếp theo và một nút Start lớn. Mặc định chỉ có ba
   lựa chọn: Continue, 5-minute rescue, Open current project. Mọi thứ khác
   nằm ở tab khác — để người lười không phải quyết định gì.
   ========================================================================== */

import { $, esc, mini, toast, sfx, todayStr, daysBetween } from '../core/ui.js';
import { S, save, useRescue, levelFromXp, lessonState, readiness } from '../core/state.js';
import { nextLesson, rescueLesson, stats, currentWeek, PHASES, findLesson, lessonsThisWeek, lessonsYesterday } from '../data/curriculum.js';
import { MODES } from '../engine/mission.js';

let pickedMode = null;

export function renderToday(nav) {
  const stage = $('#stage');
  const lesson = nextLesson();
  const mode = pickedMode || S.profile.dailyMinutes || 20;
  const st = stats();
  const week = currentWeek();
  const phase = PHASES.find((p) => week >= p.weeks[0] && week <= p.weeks[1]) || PHASES[0];
  const doneToday = S.habits.lastActiveDate === todayStr();
  const yesterday = lessonsYesterday();
  const lst = lesson ? lessonState(lesson.id) : null;
  const resuming = lst && lst.status === 'started';
  const curProject = currentProject();

  /* Màn hình này chỉ nhấn mạnh MỘT việc. Streak, XP, readiness và thống kê
     vẫn có, nhưng nằm dưới phần "Xem thêm" — người mới mở app ra phải thấy
     ngay việc cần làm, không phải một bảng điều khiển. */
  stage.innerHTML = `
    <div class="wrap">
      ${lesson ? `
        <div class="hero focus">
          <div class="h-kicker">${resuming ? 'Đang học dở' : doneToday ? 'Học thêm hôm nay' : 'Việc duy nhất hôm nay'}</div>
          <div class="h-title">${esc(lesson.icon || '📘')} ${esc(lesson.title)}</div>
          <div class="h-sub">
            ${resuming ? `Bạn dừng ở bước <strong class="strongtx">${esc(resumeLabel(lst))}</strong>` : `Tuần ${lesson.week} · ${esc(phase.name)}`}
          </div>

          <div class="energy-pick" id="energy">
            ${Object.entries(MODES).map(([m, cfg]) => `
              <button class="${Number(m) === Number(mode) ? 'on' : ''}" data-mode="${m}">
                <span class="em">${cfg.emoji}</span>
                <span class="et">${esc(cfg.label)}</span>
                <span class="es">${esc(cfg.sub)}</span>
              </button>`).join('')}
          </div>

          <button class="btn btn-g btn-full btn-xl" id="start">
            ${resuming ? 'Tiếp tục đúng chỗ đang học →' : 'Bắt đầu →'}
          </button>
          ${resuming ? '<div class="xsmall dim center mt-s">Tiến độ đã được lưu tự động</div>' : ''}
        </div>
      ` : `
        <div class="hero focus">
          <div class="h-kicker">Xong hết rồi</div>
          <div class="h-title">🏆 Bạn đã hoàn thành mọi bài có trong bản này</div>
          <div class="h-sub">Nội dung tuần 17–32 sẽ có ở bản tiếp theo. Trong lúc chờ: ôn lại, làm Thực hành, hoặc hoàn thiện project.</div>
          <button class="btn btn-blue btn-full" id="to-learn">Mở Lộ trình</button>
        </div>
      `}

      ${doneToday ? `
        <div class="note tip" style="margin-top:12px"><span class="ni">✅</span><div>Hôm nay bạn đã học rồi — streak <strong class="strongtx">${S.habits.streak} ngày</strong> được giữ.</div></div>
      ` : yesterday.length ? `
        <div class="note tip" style="margin-top:12px"><span class="ni">🔁</span><div>Hôm qua bạn học: <strong class="strongtx">${yesterday.map((l) => esc(l.title)).join(', ')}</strong> — ôn nhanh nếu rảnh.</div></div>
      ` : ''}

      <div class="quiet-links">
        <button id="rescue">🌙 Chỉ có 5 phút?</button>
        <button id="project">📦 Project của tôi</button>
      </div>

      <details class="more" id="more">
        <summary>Xem tiến độ và thống kê</summary>
        <div class="more-body">
          <div class="card">
            <div class="streak-strip">${weekStrip()}</div>
            <div class="kv mt"><span class="k">Streak</span><span class="v">🔥 ${S.habits.streak} ngày${S.habits.bestStreak > S.habits.streak ? ` <span class="dim xsmall">(tốt nhất ${S.habits.bestStreak})</span>` : ''}</span></div>
            <div class="kv"><span class="k">Bài đã xong</span><span class="v">${st.done}/${st.total}</span></div>
            <div class="kv"><span class="k">XP</span><span class="v">${S.xp} · level ${levelFromXp(S.xp)}</span></div>
            <div class="kv"><span class="k">Readiness</span><span class="v">${readiness().total}%</span></div>
          </div>

          <div class="card tappable" id="phase-card">
            <div class="row">
              <span style="font-size:26px">${esc(phase.icon)}</span>
              <div class="grow">
                <div class="card-title" style="margin-bottom:2px">${esc(phase.name)}</div>
                <div class="xsmall dim">Tuần ${phase.weeks[0]}–${phase.weeks[1]} · bạn đang ở tuần ${week}</div>
              </div>
            </div>
            <div class="bar thin mt-s"><i style="width:${st.pct}%"></i></div>
          </div>

          ${weeklyRecapHTML()}
        </div>
      </details>
      <div class="mb-l"></div>
    </div>
  `;

  // Chọn chế độ năng lượng
  const en = $('#energy');
  if (en) {
    en.querySelectorAll('[data-mode]').forEach((b) => {
      b.onclick = () => {
        pickedMode = Number(b.dataset.mode);
        en.querySelectorAll('[data-mode]').forEach((x) => x.classList.toggle('on', x === b));
        sfx.tap();
      };
    });
  }

  const start = $('#start');
  if (start) {
    start.onclick = () => {
      const m = pickedMode || S.profile.dailyMinutes || 20;
      if (m !== S.profile.dailyMinutes && !S.profile.modeNoted) {
        S.profile.modeNoted = true;
        save();
      }
      nav.openMission(lesson.id, { mode: m, resume: resuming });
    };
  }

  const tl = $('#to-learn');
  if (tl) tl.onclick = () => nav.go('learn');

  $('#rescue').onclick = () => {
    if (S.habits.lastActiveDate === todayStr()) {
      toast('Hôm nay streak đã an toàn rồi — giữ lượt cứu cho ngày khác', '', 2600);
      return;
    }
    if (S.habits.rescueTokens <= 0) {
      toast('Hết lượt cứu tuần này (tối đa 2). Làm một bài ngắn là được tính như thường', 'red', 3200);
      return;
    }
    const r = rescueLesson();
    if (!r) { toast('Chưa có bài nào để ôn', 'red'); return; }
    if (useRescue()) {
      toast('Đã dùng 1 lượt cứu streak 🌙', 'gold');
      nav.openMission(r.id, { mode: 5, rescue: true });
    }
  };

  $('#project').onclick = () => nav.go('me', 'projects');
  $('#phase-card').onclick = () => nav.go('learn');

  // Nhớ người học có mở phần thống kê hay không, để không phải mở lại mỗi lần.
  const more = $('#more');
  if (more) {
    more.open = !!S.ui?.moreOpen;
    more.ontoggle = () => {
      if (!S.ui) S.ui = {};
      S.ui.moreOpen = more.open;
      save();
    };
  }
}

/** "Practice · câu 3" — cho người học biết chính xác họ dừng ở đâu. */
function resumeLabel(st) {
  const names = { learn: 'Học lý thuyết', english: 'English', practice: 'Luyện tập', ship: 'Ship' };
  const phase = names[st?.lastPhase] || 'Học lý thuyết';
  const step = st?.lastPhase === 'practice' && st.lastStep > 0 ? ` · câu ${st.lastStep + 1}` : '';
  return phase + step;
}

function currentProject() {
  const ps = Object.values(S.portfolio.projects || {});
  if (!ps.length) return null;
  return ps.sort((a, b) => String(b.shippedAt || '').localeCompare(String(a.shippedAt || '')))[0];
}

/** "Tuần này đã học gì" — nhóm bài đã xong theo ngày, mới nhất trước. */
function weeklyRecapHTML() {
  const week = lessonsThisWeek();
  if (!week.length) return '';
  const t = todayStr();
  const y = todayStr(new Date(Date.now() - 86400000));
  const dayLabel = (d) => (d === t ? 'Hôm nay' : d === y ? 'Hôm qua' : d.slice(5).split('-').reverse().join('/'));
  return `
    <div class="card">
      <div class="card-title">📅 Tuần này đã học</div>
      ${week.map(({ date, lessons }) => `
        <div class="kv" style="align-items:flex-start">
          <span class="k">${dayLabel(date)}</span>
          <span class="v">${lessons.map((l) => `${esc(l.icon || '📘')} ${esc(l.title)}`).join('<br>')}</span>
        </div>
      `).join('')}
    </div>
  `;
}

/** Dải 7 ngày gần nhất — hiện ngày nào có hoạt động. */
function weekStrip() {
  const labels = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));

  let out = '';
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const ds = todayStr(d);
    const xp = S.habits.history[ds] || 0;
    const isToday = ds === todayStr();
    const future = daysBetween(todayStr(), ds) > 0;
    out += `
      <div class="sd ${xp > 0 ? 'done' : ''} ${isToday ? 'today' : ''}">
        <div class="dl">${labels[i]}</div>
        <div class="dc">${xp > 0 ? '🔥' : future ? '' : '·'}</div>
      </div>`;
  }
  return out;
}

export function resetTodayMode() { pickedMode = null; }
