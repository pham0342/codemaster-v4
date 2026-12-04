/* ==========================================================================
   ui.js — DOM helpers, escaping, toasts, modals, sound, code highlighting
   No app state lives here. Pure presentation utilities.
   ========================================================================== */

/* ---------- DOM ---------- */
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/** Create an element from tag, attrs and children. */
export function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k === 'html') n.innerHTML = v;
    else if (k === 'text') n.textContent = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(n.style, v);
    else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
    else if (v === true) n.setAttribute(k, '');
    else n.setAttribute(k, v);
  }
  for (const kid of kids.flat(Infinity)) {
    if (kid == null || kid === false) continue;
    n.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return n;
}

/* ---------- Escaping ----------
   Every piece of learner-provided or curriculum text passes through esc()
   before it reaches innerHTML. Nothing the learner types is ever executed. */
export function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Escape, then allow a tiny inline markup subset: **bold**, `code`, *italic*. */
export function mini(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code class="inline">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="strongtx">$1</strong>')
    .replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<em>$2</em>');
}

/** Turn a plain-text block into paragraphs and bullet lines. */
export function paras(text) {
  return String(text || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) =>
      /^[•\-]\s/.test(line)
        ? `<div style="padding-left:16px;font-size:15px;line-height:1.65;color:var(--tx2);margin-bottom:6px">• ${mini(line.replace(/^[•\-]\s/, ''))}</div>`
        : `<p>${mini(line)}</p>`
    )
    .join('');
}

export const wordCount = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length;

/* ---------- Syntax highlighting (display only) ----------
   Operates on escaped text and emits <span> tags for colour. */
const KEYWORDS = [
  // Python
  'def','return','if','elif','else','for','while','in','not','and','or','break','continue',
  'import','from','class','try','except','finally','with','as','pass','lambda','global',
  'True','False','None','raise','assert','yield','del','is',
  // JS
  'const','let','var','function','switch','case','default','typeof','new','this','=>',
  'async','await','throw','catch','export','import','of','instanceof','void','null',
  'undefined','true','false',
  // SQL
  'SELECT','FROM','WHERE','ORDER','BY','GROUP','HAVING','JOIN','LEFT','RIGHT','INNER',
  'OUTER','ON','INSERT','INTO','VALUES','UPDATE','SET','DELETE','CREATE','TABLE','DROP',
  'ALTER','AS','AND','OR','NOT','NULL','LIMIT','OFFSET','DISTINCT','COUNT','SUM','AVG',
  'MIN','MAX','PRIMARY','KEY','FOREIGN','REFERENCES','INDEX','BEGIN','COMMIT','ROLLBACK',
];
const BUILTINS = [
  'print','len','max','min','sum','sorted','abs','round','type','range','int','str','float',
  'bool','list','dict','set','tuple','input','enumerate','zip','map','filter','open','help',
  'console','log','push','pop','shift','unshift','slice','splice','reduce','forEach','find',
  'includes','indexOf','split','join','replace','trim','toUpperCase','toLowerCase',
  'JSON','Object','Array','Math','Number','String','Boolean','parseInt','parseFloat','isNaN',
];

const KW_RE = new RegExp(`\\b(${KEYWORDS.filter((k) => /^\w+$/.test(k)).join('|')})\\b`, 'g');
const BI_RE = new RegExp(`\\b(${BUILTINS.join('|')})\\b`, 'g');

/** Highlight a single already-escaped line. */
function hlLine(escaped) {
  const stash = [];
  const keep = (html) => `\u0000${stash.push(html) - 1}\u0000`;

  let s = escaped;

  // Comments first — everything after them is literal.
  s = s.replace(/(#.*|\/\/.*|--\s.*)$/, (m) => keep(`<span class="cmt">${m}</span>`));
  // Strings (quotes are already escaped to &quot; / &#39;).
  s = s.replace(/(&quot;[^&]*?&quot;|&#39;[^&]*?&#39;|`[^`]*`)/g, (m) => keep(`<span class="str">${m}</span>`));
  // Keywords, builtins, numbers.
  s = s.replace(KW_RE, (m) => keep(`<span class="kw">${m}</span>`));
  s = s.replace(BI_RE, (m) => keep(`<span class="fn">${m}</span>`));
  s = s.replace(/\b(\d+\.?\d*)\b/g, (m) => keep(`<span class="num">${m}</span>`));

  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => stash[+i]);
}

/** Highlight a code block. Input is raw text; output is safe HTML. */
export function hl(code) {
  return String(code || '').split('\n').map((line) => hlLine(esc(line))).join('\n');
}

/** A full <div class="code"> block, optionally labelled. */
export function codeBlock(code, label) {
  return (
    (label ? `<div class="code-label">${esc(label)}</div>` : '') +
    `<div class="code"><pre><code>${hl(code)}</code></pre></div>`
  );
}

/* ---------- Toasts ---------- */
export function toast(msg, kind = '', ms = 2200) {
  const host = $('#toasts');
  if (!host) return;
  const t = el('div', { class: `toast ${kind}`.trim(), text: msg });
  host.append(t);
  setTimeout(() => {
    t.classList.add('out');
    setTimeout(() => t.remove(), 240);
  }, ms);
}

/* ---------- Modal ---------- */
export function modal(contentNodeOrHtml, { dismissable = true } = {}) {
  const ov = $('#overlay');
  if (!ov) return () => {};
  const box = el('div', { class: 'modal' });
  if (typeof contentNodeOrHtml === 'string') box.innerHTML = contentNodeOrHtml;
  else box.append(contentNodeOrHtml);

  ov.innerHTML = '';
  ov.append(box);
  ov.classList.add('on');

  const close = () => {
    ov.classList.remove('on');
    ov.innerHTML = '';
    document.removeEventListener('keydown', onKey);
  };
  const onKey = (e) => { if (e.key === 'Escape' && dismissable) close(); };

  if (dismissable) {
    ov.onclick = (e) => { if (e.target === ov) close(); };
    document.addEventListener('keydown', onKey);
  } else {
    ov.onclick = null;
  }
  return close;
}

/** Simple confirm dialog resolving to true/false. */
export function confirmDialog({ title, body, okText = 'Đồng ý', cancelText = 'Huỷ', danger = false }) {
  return new Promise((resolve) => {
    const box = el('div');
    box.innerHTML = `<h3>${esc(title)}</h3><p>${mini(body || '')}</p>`;
    const row = el('div', { class: 'btn-row mt' });
    const cancel = el('button', { class: 'btn btn-ghost', text: cancelText });
    const ok = el('button', { class: `btn ${danger ? 'btn-red' : 'btn-g'}`, text: okText });
    row.append(cancel, ok);
    box.append(row);
    const close = modal(box);
    cancel.onclick = () => { close(); resolve(false); };
    ok.onclick = () => { close(); resolve(true); };
  });
}

/* ---------- Sound (Web Audio, carried over from V3) ---------- */
let AC = null;
let soundOn = true;
export const setSound = (on) => { soundOn = !!on; };
export const isSoundOn = () => soundOn;

function ac() {
  if (!AC) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    AC = new Ctx();
  }
  if (AC.state === 'suspended') AC.resume().catch(() => {});
  return AC;
}

function tone(freq, dur, type = 'sine', vol = 0.18) {
  if (!soundOn) return;
  try {
    const c = ac();
    if (!c) return;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.value = vol;
    o.connect(g);
    g.connect(c.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
    o.stop(c.currentTime + dur);
  } catch { /* audio is a nicety, never a failure path */ }
}

export const sfx = {
  ok()    { tone(523, 0.1); setTimeout(() => tone(659, 0.15), 100); },
  no()    { tone(200, 0.25, 'square', 0.13); },
  done()  { tone(523, 0.1); setTimeout(() => tone(659, 0.1), 100); setTimeout(() => tone(784, 0.2), 200); },
  level() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, i === 3 ? 0.2 : 0.08), i * 80)); },
  combo() { tone(880, 0.06); setTimeout(() => tone(1047, 0.1), 60); },
  tap()   { tone(660, 0.04, 'sine', 0.07); },
  ship()  { [440, 554, 659, 880].forEach((f, i) => setTimeout(() => tone(f, 0.14), i * 90)); },
};

/* ---------- Speech synthesis (English pronunciation) ---------- */
export function canSpeak() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speak(text, lang = 'en-US') {
  if (!canSpeak()) { toast('Trình duyệt này không hỗ trợ đọc phát âm', 'red'); return; }
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text));
    u.lang = lang;
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  } catch {
    toast('Không phát được âm thanh', 'red');
  }
}

/* ---------- Misc ---------- */
export const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const todayStr = (d = new Date()) => {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

export function daysBetween(a, b) {
  const [d1, d2] = [new Date(a + 'T00:00:00'), new Date(b + 'T00:00:00')];
  return Math.round((d2 - d1) / 86400000);
}

export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/** Scroll the stage back to the top after a screen swap. */
export function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}
