/* ==========================================================================
   curriculum.js — registry và helper, hoàn toàn tách khỏi phần render
   Màn hình chỉ gọi các hàm ở đây; không màn hình nào đọc trực tiếp mảng lesson.
   ========================================================================== */

import { FOUNDATION_A } from './foundation-a.js';
import { FOUNDATION_B } from './foundation-b.js';
import { CORE } from './core.js';
import { TRACKS, TRACK_WEEKS, PHASE_C, TRACK_INTROS } from './tracks.js';
import { TRACK_BACKEND } from './track-backend.js';
import { S, isDone, lessonState } from '../core/state.js';
import { todayStr } from '../core/ui.js';

export { TRACKS, TRACK_WEEKS, PHASE_C };

/* ---------- Các giai đoạn ---------- */
export const PHASES = [
  {
    id: 'foundation',
    name: 'Absolute Beginner Foundation',
    icon: '🌱',
    weeks: [1, 8],
    blurb: 'Bắt đầu từ số 0: máy tính, biến, điều kiện, vòng lặp, hàm, dữ liệu, lỗi, Git.',
  },
  {
    id: 'core',
    name: 'Common Core',
    icon: '🧱',
    weeks: [9, 16],
    blurb: 'Nền chung cho mọi hướng: Git nâng cao, DSA, SQL, HTTP/API, testing, Linux, Docker.',
  },
  {
    id: 'track',
    name: 'Chọn một nhánh',
    icon: '🧭',
    weeks: [17, 24],
    blurb: 'Backend, Cyber hoặc Quant. Học sâu một nhánh, xem nhập môn hai nhánh còn lại.',
  },
  {
    id: 'career',
    name: 'Internship & Portfolio',
    icon: '🎯',
    weeks: [25, 32],
    blurb: 'Một project chính, deployment, technical English, CV, phỏng vấn, ứng tuyển.',
  },
];

/* ---------- Gắn phase/track vào từng lesson rồi gộp thành một danh sách ---------- */
const tag = (arr, phase, extra = {}) => arr.map((l) => ({ ...l, phase, ...extra }));

export const LESSONS = [
  ...tag(FOUNDATION_A, 'foundation', { track: 'foundation' }),
  ...tag(FOUNDATION_B, 'foundation', { track: 'foundation' }),
  ...tag(CORE, 'core', { track: 'core' }),
  ...tag(TRACK_INTROS, 'track'),
  ...tag(TRACK_BACKEND, 'track'),
];

const BY_ID = new Map(LESSONS.map((l) => [l.id, l]));

/* ---------- Tra cứu ---------- */
export const findLesson = (id) => BY_ID.get(id) || null;
export const allLessons = () => LESSONS;

export function lessonsInWeek(week, phase) {
  return LESSONS.filter((l) => l.week === week && (!phase || l.phase === phase));
}

export function lessonsInPhase(phase) {
  return LESSONS.filter((l) => l.phase === phase);
}

/** Bài nhập môn của một track (xem được dù chưa chọn track đó). */
export const trackIntro = (trackId) => LESSONS.find((l) => l.intro && l.track === trackId) || null;

export function weeksInPhase(phaseId) {
  const phase = PHASES.find((p) => p.id === phaseId);
  if (!phase) return [];
  const [from, to] = phase.weeks;
  const out = [];
  for (let w = from; w <= to; w++) out.push(w);
  return out;
}

/* ---------- Khoá theo prerequisite THỰC TẾ (roadmap §7) ---------- */
export function isUnlocked(id) {
  const l = findLesson(id);
  if (!l) return false;
  if (isDone(id)) return true;

  // Bài nhập môn của track luôn mở sau Common Core, để người học so sánh ba nhánh.
  if (l.intro) {
    const coreDone = lessonsInPhase('core').every((x) => isDone(x.id));
    return coreDone || (l.prerequisites || []).every(isDone);
  }

  // Track Quant: Math Bridge chưa đạt thì không mở bài nâng cao (roadmap §18).
  if (l.track === 'quant' && !l.intro) {
    const gate = TRACKS.find((t) => t.id === 'quant')?.gate;
    if (gate && (S.mastery[gate.skill]?.score ?? 0) < gate.min && !gate.bridgeWeeks.includes(l.week)) {
      return false;
    }
  }

  return (l.prerequisites || []).every(isDone);
}

export function lockReason(id) {
  const l = findLesson(id);
  if (!l || isUnlocked(id)) return '';

  if (l.track === 'quant' && !l.intro) {
    const gate = TRACKS.find((t) => t.id === 'quant')?.gate;
    if (gate && (S.mastery[gate.skill]?.score ?? 0) < gate.min) {
      return `Cần Math ≥ ${gate.min}% — hoàn thành Math Bridge trước`;
    }
  }

  const missing = (l.prerequisites || []).filter((p) => !isDone(p));
  if (!missing.length) return 'Chưa mở';
  const first = findLesson(missing[0]);
  return first ? `Cần hoàn thành: ${first.title}` : 'Chưa mở';
}

/* ---------- Bài tiếp theo ---------- */

/** Bài kế tiếp hợp lý nhất: ưu tiên bài đang làm dở, rồi bài mới đã mở. */
export function nextLesson() {
  const started = LESSONS.find((l) => {
    const st = lessonState(l.id);
    return st.status === 'started' && isUnlocked(l.id);
  });
  if (started) return started;

  const fresh = LESSONS.find((l) => !isDone(l.id) && isUnlocked(l.id) && !l.intro);
  if (fresh) return fresh;

  // Hết bài thường: gợi ý bài nhập môn track mà người học chưa xem.
  const intro = LESSONS.find((l) => l.intro && !isDone(l.id) && isUnlocked(l.id));
  return intro || null;
}

/** Bài 5 phút để cứu streak: ôn lại một bài đã học, không mở bài mới. */
export function rescueLesson() {
  const done = LESSONS.filter((l) => isDone(l.id));
  if (!done.length) return LESSONS.find((l) => isUnlocked(l.id)) || null;
  // Ôn bài có điểm thấp nhất; nếu bằng nhau thì bài học lâu nhất.
  return done.slice().sort((a, b) => {
    const sa = lessonState(a.id).score || 0;
    const sb = lessonState(b.id).score || 0;
    if (sa !== sb) return sa - sb;
    return String(lessonState(a.id).completedAt || '').localeCompare(String(lessonState(b.id).completedAt || ''));
  })[0];
}

/* ---------- Thống kê tiến độ ---------- */
export function stats() {
  const total = LESSONS.filter((l) => !l.intro).length;
  const done = LESSONS.filter((l) => !l.intro && isDone(l.id)).length;
  return {
    total,
    done,
    pct: total ? Math.round((done / total) * 100) : 0,
    totalWithIntros: LESSONS.length,
    exercises: LESSONS.reduce((n, l) => n + (l.exercises?.length || 0), 0),
    labs: LESSONS.filter((l) => l.lab).length,
  };
}

export function phaseStats(phaseId) {
  const ls = lessonsInPhase(phaseId).filter((l) => !l.intro);
  const done = ls.filter((l) => isDone(l.id)).length;
  return { total: ls.length, done, pct: ls.length ? Math.round((done / ls.length) * 100) : 0 };
}

export function weekStats(week, phase) {
  const ls = lessonsInWeek(week, phase);
  const done = ls.filter((l) => isDone(l.id)).length;
  return { total: ls.length, done, complete: ls.length > 0 && done === ls.length };
}

/** Tuần hiện tại = tuần đầu tiên còn bài chưa xong. */
export function currentWeek() {
  const l = nextLesson();
  return l ? l.week : 32;
}

/* ---------- Ôn lại hằng ngày (Today screen) ----------
   Nhóm bài đã hoàn thành theo ngày địa phương, dựa trên completedAt.
   Dùng để nhắc "hôm qua học gì" / "tuần này học gì" — không khoá gì cả,
   chỉ là thông tin tham khảo. */
export function completedByDate() {
  const map = {};
  for (const l of LESSONS) {
    const st = lessonState(l.id);
    if (st.status !== 'done' || !st.completedAt) continue;
    const day = todayStr(new Date(st.completedAt));
    (map[day] ||= []).push({ id: l.id, title: l.title, icon: l.icon, week: l.week });
  }
  return map;
}

/** Tuần này đã học gì — từ thứ 2 tới hôm nay, ngày mới nhất trước. */
export function lessonsThisWeek() {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  const mondayStr = todayStr(monday);
  const byDate = completedByDate();
  return Object.keys(byDate)
    .filter((d) => d >= mondayStr)
    .sort()
    .reverse()
    .map((date) => ({ date, lessons: byDate[date] }));
}

/** Bài đã học hôm qua — cho lời nhắc ôn lại ngắn trên Today. */
export function lessonsYesterday() {
  const y = new Date();
  y.setDate(y.getDate() - 1);
  return completedByDate()[todayStr(y)] || [];
}

/* ---------- Dữ liệu đã có sẵn, dùng cho Resources (roadmap §12) ----------
   App chỉ hiện 1–2 tài liệu liên quan sau mỗi lesson, không đổ cả thư viện. */
export const LIBRARY = [
  { file: 'Tong_hop_8_chuong_Database.docx', topic: 'Tổng hợp database', weeks: [12] },
  { file: 'Ch06 - Introduction to SQL.pptx', topic: 'SQL cơ bản', weeks: [12] },
  { file: 'Ch07 - Advanced sql.pptx', topic: 'Query nâng cao, view, hiệu năng', weeks: [12] },
  { file: 'Ch08 - PythonwithSQLServer2022.pptx', topic: 'Kết nối Python và SQL Server', weeks: [16] },
  { file: 'Module7-Lecture-Slides__Containerisation-1.pdf', topic: 'Containerisation', weeks: [15] },
  { file: 'Module+3E+-+Graphs-Single+Source+Shortest+Path.pdf', topic: 'Graph và shortest path', weeks: [11] },
  { file: 'CHUONG_1_NMPTDL.pdf', topic: 'Descriptive statistics', weeks: [17, 20] },
  { file: 'CHUONG_2_NMPTDL phan 3.pdf', topic: 'Regression và confidence intervals', weeks: [20, 21] },
];

export function resourcesForWeek(week) {
  return LIBRARY.filter((r) => r.weeks.includes(week)).slice(0, 2);
}

/* ---------- Tổng hợp mọi lab có runner cụ thể (dùng cho Code/SQL Lab) ---------- */
export const jsLabs = () => LESSONS.filter((l) => l.lab?.runner === 'js');
export const sqlLabs = () => LESSONS.filter((l) => l.lab?.runner === 'sql');
