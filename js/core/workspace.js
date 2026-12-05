/* ==========================================================================
   workspace.js — folder thật trên máy cho các lab runner:'local'.

   Dùng File System Access API (Chrome/Edge desktop; KHÔNG có trên điện thoại,
   Firefox, Safari — ở những nơi đó app tự rơi về hành vi cũ: tự khai qua
   checklist, không chặn gì cả, đúng bất biến §5.1).

   Một lần xin quyền thư mục, giữ lại "handle" trong IndexedDB (được phép
   structured-clone) để lần sau khỏi chọn lại — trình duyệt vẫn có thể hỏi
   lại quyền mỗi phiên, đó là giới hạn bảo mật của trình duyệt, không phải
   bug của app.

   Không bao giờ tự xoá gì mà không hỏi — xoá nội dung workspace luôn đi qua
   confirmDialog ở nơi gọi (me.js), giống hệt cách resetAll() đã làm.
   ========================================================================== */

import { dbGet, dbSet } from './db.js';

const HANDLE_KEY = 'workspace-handle';

export const supportsWorkspace = () =>
  typeof window !== 'undefined' && 'showDirectoryPicker' in window;

/** Xin người học chọn một folder trên máy làm "workspace" cho mọi lab. */
export async function pickWorkspace() {
  if (!supportsWorkspace()) throw new Error('Trình duyệt này không hỗ trợ chọn folder thật (cần Chrome/Edge trên máy tính).');
  const handle = await window.showDirectoryPicker({ mode: 'readwrite' });
  await dbSet('files', HANDLE_KEY, handle);
  return handle;
}

/** Lấy lại handle đã chọn trước đó (có thể cần xin lại quyền). */
export async function getWorkspaceHandle() {
  if (!supportsWorkspace()) return null;
  const handle = await dbGet('files', HANDLE_KEY);
  if (!handle) return null;
  const perm = await handle.queryPermission({ mode: 'readwrite' });
  if (perm === 'granted') return handle;
  const req = await handle.requestPermission({ mode: 'readwrite' });
  return req === 'granted' ? handle : null;
}

export async function forgetWorkspace() {
  await dbSet('files', HANDLE_KEY, null);
}

/**
 * Kiểm tra thật: mỗi entry là { path, type: 'file'|'dir' }, path dùng '/' làm
 * phân cách, tương đối so với workspace. Trả về { path, type, ok, message }.
 */
export async function verifyEntries(handle, entries) {
  const out = [];
  for (const entry of entries) {
    const parts = entry.path.split('/').filter(Boolean);
    try {
      let node = handle;
      for (let i = 0; i < parts.length - 1; i++) {
        node = await node.getDirectoryHandle(parts[i]);
      }
      const last = parts[parts.length - 1];
      if (entry.type === 'dir') {
        await node.getDirectoryHandle(last);
      } else {
        const fh = await node.getFileHandle(last);
        if (entry.notEmpty) {
          const file = await fh.getFile();
          if (file.size === 0) throw new Error('rỗng');
        }
      }
      out.push({ ...entry, ok: true, message: 'Có — đúng như yêu cầu' });
    } catch {
      out.push({ ...entry, ok: false, message: entry.type === 'dir' ? 'Chưa thấy folder này' : 'Chưa thấy file này' });
    }
  }
  return out;
}

/** Xoá sạch nội dung workspace (không xoá chính folder gốc). Phá huỷ — gọi sau confirm. */
export async function clearWorkspace(handle) {
  for await (const name of handle.keys()) {
    await handle.removeEntry(name, { recursive: true });
  }
}
