/* ==========================================================================
   state.js — the single source of truth
   Shape follows the roadmap §13. Mastery is tracked separately from XP, and
   readiness is computed from evidence rather than from XP (§10).
   ========================================================================== */

import { dbGet, dbSet, dbClearAll } from './db.js';
import { todayStr, daysBetween, clamp } from './ui.js';
import { genSyncId, pushState, pullState } from './sync.js';

export const STATE_KEY = 'state';
export const LEGACY_V3_KEY = 'cmaster3';
export const STATE_VERSION = 4;

/* XP is awarded by value, not by time spent (§9). */
export const XP = { read: 2, english: 3, practice: 8, lab: 20, ship: 30 };

export const SKILLS = ['programming', 'dsa', 'sql', 'linux', 'math', 'english'];

export const SKILL_LABELS = {
  programming: 'Programming',
  dsa: 'DSA / Problem solving',
  sql: 'SQL / Data',
  linux: 'Linux / Network',
  math: 'Math',
  english: 'Technical English',
};

/* Each skill is proven four ways before it counts as mastered (§10). */
export const EVIDENCE = ['recall', 'apply', 'explain', 'ship'];

function freshState() {
  return {
    version: STATE_VERSION,
    onboarded: false,
    createdAt: new Date().toISOString(),

    profile: {
      name: '',
      track: null,            // 'backend' | 'cyber' | 'quant' | null (undecided)
      dailyMinutes: 20,       // 5 | 20 | 45
      selfRating: {},         // skill -> 0..3
      diagnosticScores: {},   // skill -> 0..100
      diagnosticDone: false,
      startedFromZero: false,
    },

    /* lessonId -> { status, score, attempts, lastStep, lastPhase, completedAt } */
    progress: {},

    /* skill -> { score 0..100, evidence: {recall,apply,explain,ship} } */
    mastery: SKILLS.reduce((m, s) => {
      m[s] = { score: 0, evidence: { recall: 0, apply: 0, explain: 0, ship: 0 } };
      return m;
    }, {}),

    habits: {
      streak: 0,
      bestStreak: 0,
      lastActiveDate: '',
      rescueTokens: 2,        // refilled weekly, max 2 per week (§9)
      rescueWeek: '',
      history: {},            // date -> xp earned that day
      returningEasy: false,   // true on the comeback day after >= 2 days off
    },

    xp: 0,
    gems: 50,                 // đã ngừng dùng: không mở khoá gì và không còn hiện ở đâu;
                              // giữ lại để import tiến độ V3 không mất dữ liệu
    focusEnergy: 5,           // the old "hearts", now decorative (§4)

    portfolio: { projects: {}, evidenceLinks: [] },

    career: {
      cvReady: false,
      githubReady: false,
      applications: [],
      interviews: [],
      checklist: {},
      problemsSolved: 0,
    },

    labs: { lastCodeLesson: '', lastSqlDb: 'beginner_store', sawError: false, ranCode: false },

    settings: { sound: true, bilingual: true },

    /* Đồng bộ nhiều máy qua Supabase (xem core/sync.js). id = null nghĩa là
       chưa bật đồng bộ — mọi thứ vẫn chỉ ở local, đúng mặc định cũ. */
    sync: { id: null, lastPushedAt: null, lastPulledAt: null },

    ui: { moreOpen: false },   // trạng thái gập/mở của các khối phụ

    stats: { missionsDone: 0, exercisesRight: 0, exercisesWrong: 0, maxCombo: 0, shipped: 0 },
  };
}

export let S = freshState();

/* ---------- Persistence ---------- */
let saveTimer = null;
let savingNow = false;
let dirty = false;

export async function loadState() {
  const saved = await dbGet('kv', STATE_KEY);
  if (saved && typeof saved === 'object') {
    S = mergeDeep(freshState(), saved);
    S.version = STATE_VERSION;
  } else {
    const migrated = migrateFromV3();
    S = migrated || freshState();
  }
  rollDaily();
  return S;
}

/** Debounced autosave — call freely from anywhere. */
export function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 260);
}

/**
 * Ghi state xuống đĩa.
 * Nếu có lời gọi mới trong lúc đang ghi, lần ghi đó KHÔNG bị bỏ: cờ `dirty`
 * làm vòng lặp chạy thêm một lượt, nên bản cuối cùng luôn được lưu. Trước đây
 * chỗ này `return` thẳng khi đang ghi, làm mất XP của bước Ship.
 */
export async function flush() {
  if (savingNow) { dirty = true; return; }
  savingNow = true;
  try {
    do {
      dirty = false;
      await dbSet('kv', STATE_KEY, S);
    } while (dirty);
    announceSaved();
    schedulePush();
  } finally {
    savingNow = false;
  }
}

/* ---------- Đồng bộ nhiều máy (core/sync.js) ----------
   Best-effort: không bao giờ chặn flush() cục bộ, không bao giờ chặn việc học
   nếu mạng lỗi (§17). Debounce 1.5s để không gọi API mỗi lần flush liên tục. */
let pushTimer = null;

function schedulePush() {
  if (!S.sync.id) return;
  clearTimeout(pushTimer);
  const syncId = S.sync.id;
  pushTimer = setTimeout(() => {
    pushState(syncId, S)
      .then(() => { S.sync.lastPushedAt = new Date().toISOString(); })
      .catch(() => { /* offline hoặc lỗi mạng — im lặng bỏ qua, state local vẫn nguyên vẹn */ });
  }, 1500);
}

/** Bật đồng bộ lần đầu: sinh mã mới, lưu, và đẩy state hiện tại lên ngay. */
export function enableSync() {
  if (S.sync.id) return S.sync.id;
  S.sync.id = genSyncId();
  flush();
  return S.sync.id;
}

/** Đẩy ngay, không chờ debounce — dùng cho nút "Đồng bộ ngay". */
export async function pushNow() {
  if (!S.sync.id) throw new Error('Chưa bật đồng bộ');
  await pushState(S.sync.id, S);
  S.sync.lastPushedAt = new Date().toISOString();
}

/**
 * Nhập mã đồng bộ từ máy khác: TẢI VỀ VÀ THAY THẾ TOÀN BỘ state cục bộ.
 * Đây là hành động phá huỷ — màn hình gọi hàm này phải tự confirm trước,
 * giống cách resetAll()/importJson() đã làm.
 */
export async function pullAndApply(syncId) {
  const { state, updatedAt } = await pullState(syncId);
  S = mergeDeep(freshState(), state);
  S.version = STATE_VERSION;
  S.sync.id = syncId;
  S.sync.lastPulledAt = new Date().toISOString();
  await flush();
  return updatedAt;
}

/** Báo cho UI biết vừa lưu xong, để hiện "Đã tự động lưu". */
function announceSaved() {
  if (typeof window === 'undefined') return;
  try { window.dispatchEvent(new CustomEvent('cm:saved', { detail: { at: Date.now() } })); }
  catch { /* môi trường không có CustomEvent thì bỏ qua */ }
}

// Best-effort save when the tab goes away.
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => { flush(); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
  });
}

/** Merge saved data over defaults so new fields appear on old saves. */
function mergeDeep(base, patch) {
  if (Array.isArray(base)) return Array.isArray(patch) ? patch : base;
  if (base && typeof base === 'object' && patch && typeof patch === 'object') {
    const out = { ...base };
    for (const k of Object.keys(patch)) {
      out[k] = k in base ? mergeDeep(base[k], patch[k]) : patch[k];
    }
    return out;
  }
  return patch === undefined ? base : patch;
}

/* ---------- Migration from CodeMaster V3 ----------
   V3 kept everything in localStorage under `cmaster3`. We keep what still
   means something (xp, streak, gems, finished lessons) and drop what V4
   retires (hearts as a gate). Nothing is destroyed: the old key stays put. */
export function migrateFromV3() {
  let old = null;
  try { old = JSON.parse(localStorage.getItem(LEGACY_V3_KEY) || 'null'); }
  catch { return null; }
  if (!old || typeof old !== 'object') return null;

  const s = freshState();
  s.xp = Number(old.xp) || 0;
  s.gems = Number(old.gems) || 50;
  s.habits.streak = Number(old.streak) || 0;
  s.habits.bestStreak = Number(old.streak) || 0;
  s.habits.lastActiveDate = old.lastDate || '';
  s.stats.maxCombo = Number(old.maxCombo) || 0;
  s.profile.dailyMinutes = [5, 20, 45].includes(Number(old.goal)) ? Number(old.goal) : 20;

  /* V3 path ids map onto V4 tracks where there is a real equivalent.
     'python' / 'js' were language paths, not career tracks, so they stay
     undecided and the learner picks a track after Common Core. */
  s.profile.track = ({ algo: null, english: null, python: null, js: null })[old.path] ?? null;

  // V3 lesson ids (py1, js3, al2, en5…) are recorded as legacy credit so the
  // learner is not asked to redo work, but V4 lessons are their own ids.
  const legacy = {};
  for (const [id, v] of Object.entries(old.lessons || {})) {
    if (v && (v.done || v.completed || v.stars > 0)) legacy[id] = true;
  }
  s.legacyV3 = { lessons: legacy, importedAt: new Date().toISOString() };

  // Give partial credit for the ground V3 actually covered.
  const n = Object.keys(legacy).length;
  if (n > 0) {
    const pyDone = Object.keys(legacy).filter((k) => k.startsWith('py')).length;
    const jsDone = Object.keys(legacy).filter((k) => k.startsWith('js')).length;
    const alDone = Object.keys(legacy).filter((k) => k.startsWith('al')).length;
    const enDone = Object.keys(legacy).filter((k) => k.startsWith('en')).length;
    s.mastery.programming.score = clamp(Math.round(((pyDone + jsDone) / 20) * 45), 0, 45);
    s.mastery.dsa.score = clamp(Math.round((alDone / 5) * 30), 0, 30);
    s.mastery.english.score = clamp(Math.round((enDone / 5) * 30), 0, 30);
    s.migratedNote = `Đã chuyển ${n} bài học từ CodeMaster V3`;
  }

  s.onboarded = false; // V4 onboarding asks different questions, so ask them.
  return s;
}

export function hasLegacyV3() {
  try { return !!JSON.parse(localStorage.getItem(LEGACY_V3_KEY) || 'null'); }
  catch { return false; }
}

/* ---------- Daily roll: streak, rescue tokens, comeback easing ---------- */
export function rollDaily() {
  const t = todayStr();
  const h = S.habits;

  // Weekly rescue refill (ISO-ish week key).
  const wk = weekKey();
  if (h.rescueWeek !== wk) { h.rescueWeek = wk; h.rescueTokens = 2; }

  if (!h.lastActiveDate) return;

  const gap = daysBetween(h.lastActiveDate, t);
  if (gap <= 0) return;             // same day, or a clock that moved backwards
  if (gap === 1) { h.returningEasy = false; return; }

  // Two or more days missed: the streak resets and the comeback day is lighter.
  h.streak = 0;
  h.returningEasy = gap >= 2;
}

function weekKey(d = new Date()) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); // back to Monday
  return todayStr(x);
}

/** Record activity for today and advance the streak at most once per day. */
export function markActiveToday() {
  const t = todayStr();
  const h = S.habits;
  if (h.lastActiveDate === t) return false;
  const gap = h.lastActiveDate ? daysBetween(h.lastActiveDate, t) : 1;
  h.streak = gap === 1 ? h.streak + 1 : 1;
  h.bestStreak = Math.max(h.bestStreak, h.streak);
  h.lastActiveDate = t;
  h.returningEasy = false;
  save();
  return true;
}

/** Spend a rescue token to keep a streak alive with a 5-minute session. */
export function useRescue() {
  const h = S.habits;
  if (h.rescueTokens <= 0) return false;
  h.rescueTokens -= 1;
  markActiveToday();
  save();
  return true;
}

/* ---------- XP & level ---------- */
export const levelFromXp = (xp) => Math.floor(Math.sqrt(Math.max(0, xp) / 50)) + 1;
export const xpForLevel = (lvl) => 50 * (lvl - 1) ** 2;

export function addXp(kind, times = 1) {
  const amount = (XP[kind] || 0) * times;
  if (!amount) return { amount: 0, leveled: false };
  const before = levelFromXp(S.xp);
  S.xp += amount;
  const t = todayStr();
  S.habits.history[t] = (S.habits.history[t] || 0) + amount;
  const after = levelFromXp(S.xp);
  save();
  return { amount, leveled: after > before, level: after };
}


/* ---------- Mastery ----------
   A skill grows only from evidence, and the four kinds of evidence are
   weighted so that shipping something counts for more than recalling a fact. */
const EV_WEIGHT = { recall: 0.15, apply: 0.35, explain: 0.2, ship: 0.3 };
const EV_TARGET = { recall: 24, apply: 16, explain: 10, ship: 6 };

export function addEvidence(skill, kind, n = 1) {
  if (!S.mastery[skill] || !EVIDENCE.includes(kind)) return;
  const m = S.mastery[skill];
  m.evidence[kind] = (m.evidence[kind] || 0) + n;
  m.score = computeSkillScore(m.evidence);
  save();
}

export function computeSkillScore(ev) {
  let total = 0;
  for (const k of EVIDENCE) {
    const got = ev[k] || 0;
    total += EV_WEIGHT[k] * clamp(got / EV_TARGET[k], 0, 1);
  }
  return Math.round(total * 100);
}

export const masteryScore = (skill) => (S.mastery[skill]?.score ?? 0);

export function weakestSkills(n = 3) {
  return SKILLS.slice()
    .sort((a, b) => masteryScore(a) - masteryScore(b))
    .slice(0, n);
}

/* ---------- Readiness (§10) — deliberately not XP-based ---------- */
export const READINESS_WEIGHTS = {
  fundamentals: 0.20,
  track: 0.30,
  projects: 0.25,
  english: 0.15,
  career: 0.10,
};

export function readiness() {
  const fundamentals = Math.round(
    (masteryScore('programming') + masteryScore('dsa') + masteryScore('sql') + masteryScore('linux')) / 4
  );
  const track = trackProgressPct();
  const projects = projectsPct();
  const english = masteryScore('english');
  const career = careerPct();

  const parts = { fundamentals, track, projects, english, career };
  const total = Math.round(
    Object.entries(READINESS_WEIGHTS).reduce((sum, [k, w]) => sum + w * parts[k], 0)
  );
  return { total, parts, lever: biggestLever(parts) };
}

/**
 * Phần nào còn thiếu nhiều NHẤT sau khi nhân trọng số — tức là việc nào làm
 * bây giờ sẽ đẩy readiness lên nhanh nhất. Một con số phần trăm không nói cho
 * người học biết phải làm gì; cái này thì có.
 */
function biggestLever(parts) {
  let best = null;
  for (const [k, w] of Object.entries(READINESS_WEIGHTS)) {
    const gain = w * (100 - parts[k]);
    if (!best || gain > best.gain) best = { key: k, gain, value: parts[k] };
  }
  return best;
}

function trackProgressPct() {
  const t = S.profile.track;
  if (!t) return 0;
  const ids = Object.keys(S.progress).filter((id) => id.startsWith(`${t}-`));
  const done = ids.filter((id) => S.progress[id]?.status === 'done').length;
  return clamp(Math.round((done / 24) * 100), 0, 100);
}

function projectsPct() {
  const ps = Object.values(S.portfolio.projects || {});
  if (!ps.length) return 0;
  const score = ps.reduce((sum, p) => {
    const items = Object.values(p.checklist || {});
    const ratio = items.length ? items.filter(Boolean).length / items.length : 0;
    return sum + (p.shipped ? 1 : ratio * 0.7);
  }, 0);
  return clamp(Math.round((score / 3) * 100), 0, 100); // 3 solid projects = ready
}

function careerPct() {
  const c = S.career;
  const checks = [
    c.cvReady,
    c.githubReady,
    (c.applications || []).length >= 5,
    (c.interviews || []).length >= 1,
    (c.problemsSolved || 0) >= 50,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

/* ---------- Lesson progress ---------- */
export function lessonState(id) {
  return S.progress[id] || { status: 'new', score: 0, attempts: 0, lastStep: 0, lastPhase: 'learn' };
}

export const isDone = (id) => lessonState(id).status === 'done';

export function setLessonProgress(id, patch) {
  S.progress[id] = { ...lessonState(id), ...patch };
  save();
}

/** Remember exactly where the learner stopped (§9).
 *  Ghi ngay thay vì chờ debounce: điểm resume chỉ được cập nhật khi đổi phase
 *  hoặc khi thoát bài, nên ghi thẳng không tốn gì — và nếu để debounce thì
 *  người học reload/đóng tab ngay sau đó sẽ mất đúng chỗ đang dừng. */
export function saveResumePoint(id, phase, step) {
  const cur = lessonState(id);
  S.progress[id] = {
    ...cur,
    status: cur.status === 'done' ? 'done' : 'started',
    lastPhase: phase,
    lastStep: step,
  };
  flush();
}

export function completeLesson(id, { score = 100, skills = [] } = {}) {
  const cur = lessonState(id);
  const first = cur.status !== 'done';
  S.progress[id] = {
    ...cur,
    status: 'done',
    score: Math.max(cur.score || 0, score),
    completedAt: new Date().toISOString(),
    lastPhase: 'done',
    lastStep: 0,
  };
  if (first) {
    S.stats.missionsDone += 1;
    for (const sk of skills) addEvidence(sk, 'apply', 1);
  }
  markActiveToday();
  save();
  return first;
}

/* ---------- Export / import ---------- */
export function exportJson() {
  return JSON.stringify({ app: 'CodeMaster', version: STATE_VERSION, exportedAt: new Date().toISOString(), state: S }, null, 2);
}

export async function importJson(text) {
  let data;
  try { data = JSON.parse(text); }
  catch { throw new Error('File không phải JSON hợp lệ'); }
  const incoming = data && data.state ? data.state : data;
  if (!incoming || typeof incoming !== 'object' || !('progress' in incoming)) {
    throw new Error('Không tìm thấy dữ liệu tiến độ trong file này');
  }
  S = mergeDeep(freshState(), incoming);
  S.version = STATE_VERSION;
  rollDaily();
  await flush();
  return true;
}

export async function resetAll() {
  S = freshState();
  await dbClearAll();
  await flush();
  return true;
}

/** Markdown progress report — handy to paste into a learning log or CV notes. */
export function exportMarkdown(curriculumStats) {
  const r = readiness();
  const lines = [
    '# CodeMaster — Progress Report',
    '',
    `- Ngày xuất: ${todayStr()}`,
    `- Track: ${S.profile.track || 'chưa chọn'}`,
    `- Thời gian mỗi ngày: ${S.profile.dailyMinutes} phút`,
    `- XP: ${S.xp} (level ${levelFromXp(S.xp)})`,
    `- Streak: ${S.habits.streak} ngày (tốt nhất ${S.habits.bestStreak})`,
    `- Bài đã hoàn thành: ${Object.values(S.progress).filter((p) => p.status === 'done').length}`
      + (curriculumStats ? ` / ${curriculumStats.total}` : ''),
    '',
    '## Readiness',
    '',
    `**Tổng: ${r.total}%**`,
    '',
    ...Object.entries(r.parts).map(([k, v]) => `- ${k}: ${v}%`),
    '',
    '## Mastery',
    '',
    ...SKILLS.map((s) => `- ${SKILL_LABELS[s]}: ${masteryScore(s)}%`),
  ];

  const projects = Object.values(S.portfolio.projects || {});
  if (projects.length) {
    lines.push('', '## Projects', '');
    for (const p of projects) {
      lines.push(`### ${p.name || p.id}`);
      if (p.evidence) lines.push(`- Evidence: ${p.evidence}`);
      lines.push(`- Shipped: ${p.shipped ? 'yes' : 'no'}`, '');
    }
  }
  return lines.join('\n');
}
