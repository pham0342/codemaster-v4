/* ==========================================================================
   vfs.js — workspace giả lập trong app (virtual filesystem), kiểu LeetCode.

   Không đụng gì tới máy thật, không cần quyền, chạy trên MỌI thiết bị
   (điện thoại, Firefox, Safari đều dùng được) — khác với workspace.js (File
   System Access API, chỉ Chrome/Edge desktop).

   Cấu trúc lưu trong IndexedDB (store 'files', key 'vfs-tree'): map phẳng
   path -> { type: 'dir' | 'file', content? }. path không có '/' đầu/cuối.
   ========================================================================== */

import { dbGet, dbSet } from './db.js';

const KEY = 'vfs-tree';

function norm(path) {
  return String(path || '').trim().replace(/^\/+|\/+$/g, '');
}

function parentOf(path) {
  const i = path.lastIndexOf('/');
  return i < 0 ? '' : path.slice(0, i);
}

export async function vfsLoad() {
  const map = await dbGet('files', KEY);
  return map && typeof map === 'object' ? map : {};
}

export async function vfsSave(map) {
  await dbSet('files', KEY, map);
}

export async function vfsClear() {
  await dbSet('files', KEY, {});
}

function mkdirInto(map, path) {
  const p = norm(path);
  if (!p) return;
  const existing = map[p];
  if (existing && existing.type === 'file') throw new Error(`"${p}" đã là file, không thể biến thành folder`);
  map[p] = { type: 'dir' };
}

function requireParentDir(map, path) {
  const parent = parentOf(path);
  if (!parent) return; // path ở gốc, không cần folder cha
  const entry = map[parent];
  if (!entry || entry.type !== 'dir') {
    throw new Error(`Chưa có folder "${parent}" — tạo folder đó trước (mkdir ${parent})`);
  }
}

/** Chạy một dòng lệnh kiểu shell. Trả về { output } hoặc throw Error. */
export function vfsRun(map, line) {
  const raw = String(line || '').trim();
  if (!raw) return { output: '' };
  const [cmd, ...rest] = raw.split(/\s+/);
  const arg = rest.join(' ');

  switch (cmd) {
    case 'mkdir': {
      const p = norm(arg);
      if (!p) throw new Error('mkdir cần tên folder, ví dụ: mkdir hello');
      requireParentDir(map, p);
      mkdirInto(map, p);
      return { output: `Đã tạo folder: ${p}` };
    }
    case 'touch': {
      const p = norm(arg);
      if (!p) throw new Error('touch cần tên file, ví dụ: touch hello/main.py');
      requireParentDir(map, p);
      if (map[p] && map[p].type === 'dir') throw new Error(`"${p}" đã là folder`);
      map[p] = { type: 'file', content: map[p]?.content || '' };
      return { output: `Đã tạo file: ${p}` };
    }
    case 'echo': {
      const m = arg.match(/^(.*?)\s*(>>?)\s*(\S+)$/);
      if (!m) throw new Error('Cú pháp: echo nội dung > path  (hoặc >> để nối thêm)');
      const [, text, op, pathRaw] = m;
      const p = norm(pathRaw);
      requireParentDir(map, p);
      const prev = map[p]?.type === 'file' ? map[p].content : '';
      const content = op === '>>' ? prev + (prev ? '\n' : '') + text : text;
      map[p] = { type: 'file', content };
      return { output: `Đã ghi vào ${p}` };
    }
    case 'cat': {
      const p = norm(arg);
      const entry = map[p];
      if (!entry) throw new Error(`Không thấy file "${p}"`);
      if (entry.type !== 'file') throw new Error(`"${p}" là folder, không phải file`);
      return { output: entry.content || '(file rỗng)' };
    }
    case 'rm': {
      const p = norm(rest[0] === '-r' ? rest[1] : arg);
      if (!map[p]) throw new Error(`Không thấy "${p}"`);
      delete map[p];
      Object.keys(map).forEach((k) => { if (k.startsWith(p + '/')) delete map[k]; });
      return { output: `Đã xoá: ${p}` };
    }
    case 'ls': {
      const base = norm(arg);
      const prefix = base ? base + '/' : '';
      const seen = new Set();
      Object.keys(map).forEach((k) => {
        if (!k.startsWith(prefix)) return;
        const rest2 = k.slice(prefix.length);
        if (!rest2) return;
        seen.add(rest2.split('/')[0]);
      });
      return { output: seen.size ? [...seen].sort().join('\n') : '(trống)' };
    }
    case 'pwd':
      return { output: '/ (workspace giả lập — không có ổ đĩa thật)' };
    case 'help':
      return { output: 'Lệnh hỗ trợ: mkdir, touch, echo "x" > path, cat, ls, rm, pwd' };
    default:
      throw new Error(`Không hiểu lệnh "${cmd}" — gõ "help" để xem danh sách lệnh`);
  }
}

/** Kiểm tra entries kiểu { path, type: 'dir'|'file', notEmpty? } giống workspace.js. */
export function vfsVerifyEntries(map, entries) {
  return entries.map((entry) => {
    const p = norm(entry.path);
    const found = map[p];
    let ok = !!found && found.type === entry.type;
    if (ok && entry.type === 'file' && entry.notEmpty) ok = !!(found.content && found.content.trim());
    return { ...entry, ok, message: ok ? 'Có — đúng như yêu cầu' : (entry.type === 'dir' ? 'Chưa thấy folder này' : 'Chưa thấy file này') };
  });
}

/** Cây thư mục để hiển thị, dạng mảng dòng text có indent. */
export function vfsTreeLines(map) {
  const paths = Object.keys(map).sort();
  if (!paths.length) return ['(workspace trống — dùng lệnh mkdir / touch để bắt đầu)'];
  return paths.map((p) => {
    const depth = p.split('/').length - 1;
    const name = p.split('/').pop();
    const icon = map[p].type === 'dir' ? '📁' : '📄';
    return `${'　'.repeat(depth)}${icon} ${name}`;
  });
}
