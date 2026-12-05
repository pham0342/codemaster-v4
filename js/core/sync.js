/* ==========================================================================
   sync.js — đồng bộ state giữa nhiều máy/điện thoại qua Supabase.

   Chỉ dùng publishable key (thiết kế để lộ công khai, bảo vệ bằng RLS) —
   không vi phạm bất biến §5.4 (đó nói về key của model AI thật, cần giấu).
   Một "mã đồng bộ" (UUID) đóng vai trò capability token: ai biết mã mới đọc/
   ghi được đúng row đó. Đủ cho app cá nhân một người dùng.

   Không bao giờ chặn việc học: push là best-effort, lỗi mạng bị nuốt im lặng
   ở nơi gọi (state.js schedulePush). Đúng tinh thần §17: AI/backend ngừng thì
   lesson/practice cơ bản vẫn chạy bình thường, offline-first.
   ========================================================================== */

const SUPABASE_URL = 'https://doppfxbwkontzekxxdzr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_mlNh42TFFgl7ouVmBAjgBQ_O3MhH1wR';

function headers(extra = {}) {
  return {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

export function genSyncId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  // Fallback cho môi trường cũ không có crypto.randomUUID.
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

/** Đẩy toàn bộ state lên cloud, gắn với một mã đồng bộ. */
export async function pushState(syncId, stateObj) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/sync_state`, {
    method: 'POST',
    headers: headers({ Prefer: 'resolution=merge-duplicates,return=minimal' }),
    body: JSON.stringify({ sync_id: syncId, state: stateObj, updated_at: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error(`Đẩy state lên thất bại (HTTP ${res.status})`);
}

/** Tải state từ cloud theo mã đồng bộ. Ném lỗi nếu mã không tồn tại. */
export async function pullState(syncId) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/sync_state?sync_id=eq.${encodeURIComponent(syncId)}&select=state,updated_at`,
    { headers: headers() }
  );
  if (!res.ok) throw new Error(`Tải state thất bại (HTTP ${res.status})`);
  const rows = await res.json();
  if (!rows.length) throw new Error('Không tìm thấy mã đồng bộ này');
  return { state: rows[0].state, updatedAt: rows[0].updated_at };
}
