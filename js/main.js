/* ==========================================================================
   main.js — bootstrap và router

   Luồng khởi động:
     load state (migrate V3 nếu có) → chưa onboard thì onboarding → Today
   Router dùng hash nên back/forward của trình duyệt hoạt động đúng, và mở
   lại app là về đúng tab gần nhất.
   ========================================================================== */

import { $, toast, setSound, scrollTop } from './core/ui.js';
import { S, loadState, save, flush, levelFromXp, readiness } from './core/state.js';
import { storageKind } from './core/db.js';
import { startOnboarding } from './screens/onboarding.js';
import { renderToday } from './screens/today.js';
import { renderLearn } from './screens/learn.js';
import { renderLabs } from './screens/labs.js';
import { renderAiStudio } from './screens/aistudio.js';
import { renderMe } from './screens/me.js';
import { openMission, missionActive } from './engine/mission.js';
import { nextLesson, stats } from './data/curriculum.js';

/* Nhãn điều hướng thống nhất tiếng Việt — tên tab và tiêu đề màn hình khớp nhau,
   để người học không phải dịch qua lại giữa hai bộ từ. */
const TABS = [
  { id: 'today', icon: '☀️', label: 'Hôm nay' },
  { id: 'learn', icon: '🗺️', label: 'Lộ trình' },
  { id: 'lab',   icon: '🧪', label: 'Thực hành' },
  { id: 'ai',    icon: '🤖', label: 'Trợ lý AI' },
  { id: 'me',    icon: '📈', label: 'Tiến độ' },
];

const TITLES = {
  today: 'Hôm nay',
  learn: 'Lộ trình',
  lab: 'Thực hành',
  ai: 'Trợ lý AI',
  me: 'Tiến độ',
};

let current = 'today';
let sub = null;

/* ---------- Điều hướng ---------- */
const nav = {
  go(tab, subview) {
    current = tab;
    sub = subview || null;
    const hash = `#/${tab}${subview ? `/${subview}` : ''}`;
    if (location.hash !== hash) location.hash = hash;
    else draw();
  },

  openMission(lessonId, opts = {}) {
    openMission(lessonId, {
      ...opts,
      onExit: (where) => {
        if (where === 'next') {
          const n = nextLesson();
          if (n) { openMissionAgain(n.id); return; }
          toast('Hết bài trong MVP này — mở Roadmap để xem phần tiếp theo', '', 3200);
        }
        restoreChrome();
        draw();
        scrollTop();
      },
    });
  },
};

function openMissionAgain(id) {
  // Giữ đúng chế độ năng lượng người học đang dùng.
  nav.openMission(id, { mode: S.profile.dailyMinutes });
}

/* ---------- Khung app ---------- */
function restoreChrome() {
  $('#topbar').hidden = false;
  $('#bnav').hidden = false;
  $('#stage').classList.remove('no-nav');
}

/* Thanh trên cùng chỉ giữ hai con số có ý nghĩa thật: streak (thói quen) và
   XP (nỗ lực). Gems đã bỏ — nó chưa mở khoá được gì, nên hiện ra chỉ làm
   người học tưởng có một hệ thống tiền tệ cần quan tâm. */
function drawTopbar() {
  $('#topbar').innerHTML = `
    <div class="tb-title">${escapeHtml(TITLES[current] || 'CodeMaster')}</div>
    <div class="tb-stats">
      <span class="savedot" id="savedot" aria-live="polite"></span>
      <span class="stat streak" title="Chuỗi ngày học liên tiếp">🔥 ${S.habits.streak}</span>
      <span class="stat xp" title="Điểm kinh nghiệm">⚡ ${S.xp}</span>
    </div>`;
}

/* ---------- Chỉ báo "Đã tự động lưu" ---------- */
let saveDotTimer = null;
window.addEventListener('cm:saved', () => {
  // Có thể có hai chỗ hiện: thanh trên cùng, và thanh trong lúc học bài.
  const dots = document.querySelectorAll('.savedot');
  if (!dots.length) return;
  dots.forEach((d) => { d.textContent = '✓ Đã tự động lưu'; d.classList.add('on'); });
  clearTimeout(saveDotTimer);
  saveDotTimer = setTimeout(() => {
    document.querySelectorAll('.savedot').forEach((d) => { d.classList.remove('on'); d.textContent = ''; });
  }, 1800);
});

function drawNav() {
  $('#bnav').innerHTML = TABS.map((t) => `
    <button data-tab="${t.id}" class="${current === t.id ? 'act' : ''}" aria-label="${escapeHtml(t.label)}">
      <span class="bi">${t.icon}</span>${escapeHtml(t.label)}
    </button>`).join('');

  $('#bnav').querySelectorAll('[data-tab]').forEach((b) => {
    b.onclick = () => nav.go(b.dataset.tab);
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- Vẽ màn hình hiện tại ---------- */
function draw() {
  if (missionActive()) return;

  if (!S.onboarded) {
    startOnboarding(() => {
      restoreChrome();
      nav.go('today');
    });
    return;
  }

  restoreChrome();
  // Thanh Chạy cố định chỉ có ở Code Lab; màn hình khác không giữ phần đệm đó.
  $('#stage').classList.remove('lab-open');
  drawTopbar();
  drawNav();

  const render = {
    today: renderToday,
    learn: renderLearn,
    lab: renderLabs,
    ai: renderAiStudio,
    me: renderMe,
  }[current] || renderToday;

  render(nav, sub);
  S.lastTab = current;
  save();
}

/* ---------- Router theo hash ---------- */
function readHash() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const tab = TABS.find((t) => t.id === parts[0]) ? parts[0] : (S.lastTab && TABS.find((t) => t.id === S.lastTab) ? S.lastTab : 'today');
  return { tab, sub: parts[1] || null };
}

window.addEventListener('hashchange', () => {
  if (missionActive()) return;
  const { tab, sub: s } = readHash();
  current = tab;
  sub = s;
  draw();
  scrollTop();
});

/* ---------- Service worker (offline) ---------- */
async function registerSw() {
  if (!('serviceWorker' in navigator)) return;
  // Chỉ chạy trên http(s); trong iframe sandbox hoặc file:// thì bỏ qua êm.
  if (!/^https?:$/.test(location.protocol)) return;
  try {
    await navigator.serviceWorker.register(new URL('../sw.js', import.meta.url), {
      scope: new URL('./', new URL('../', import.meta.url)).pathname,
    });
  } catch (e) {
    // Offline chỉ là tiện ích; app vẫn chạy bình thường khi không đăng ký được.
    console.info('[sw] không đăng ký được:', e && e.message);
  }
}

/* ---------- Khởi động ---------- */
async function boot() {
  try {
    await loadState();
  } catch (e) {
    console.error('[boot] load state thất bại:', e);
  }

  setSound(S.settings?.sound !== false);

  const { tab, sub: s } = readHash();
  current = tab;
  sub = s;

  $('#boot').hidden = true;
  $('#app').hidden = false;

  draw();

  if (S.migratedNote && !S.migratedShown) {
    S.migratedShown = true;
    save();
    setTimeout(() => toast(S.migratedNote, 'gold', 4000), 900);
  }

  registerSw();

  // Chẩn đoán gọn cho console, hữu ích khi debug trên điện thoại.
  const st = stats();
  console.info(
    `%cCodeMaster V4%c  ${st.total} bài · ${st.exercises} bài tập · ${st.labs} lab\n` +
    `storage: ${storageKind()} · level ${levelFromXp(S.xp)} · readiness ${readiness().total}%`,
    'background:#58CC02;color:#fff;padding:2px 6px;border-radius:4px;font-weight:700',
    'color:#8B9BA5'
  );
}

window.addEventListener('error', (e) => {
  console.error('[app]', e.message);
});
window.addEventListener('unhandledrejection', (e) => {
  console.error('[app] promise bị reject:', e.reason);
});

boot();
