/* ==========================================================================
   sqlengine.js — SQL Lab chạy bằng SQLite WebAssembly (sql.js, MIT)

   Dùng bản `sql-wasm-inline.js` đã vendor vào `vendor/` thay vì gọi CDN:
     • Offline thật — không phụ thuộc mạng sau lần tải đầu
     • Không có vấn đề đường dẫn hay MIME type của file .wasm
     • Phiên bản bị ghim, nên lesson không hỏng khi upstream đổi

   Mỗi người học có database riêng cho từng dataset, autosave vào IndexedDB,
   và reset về seed ban đầu được bất cứ lúc nào (roadmap §17).
   ========================================================================== */

import { dbGet, dbSet, dbDel } from '../core/db.js';
import { findDatabase } from '../data/sqlseeds.js';

const VENDOR_URL = new URL('../../vendor/sql-wasm-inline.js', import.meta.url);

let SQL = null;         // namespace của sql.js sau khi khởi tạo
let loading = null;     // promise dùng chung để không tải hai lần
const open = new Map(); // dbId -> Database đang mở

/* ---------- Tải thư viện một lần ---------- */
export function sqlReady() {
  return !!SQL;
}

export async function initSql() {
  if (SQL) return SQL;
  if (loading) return loading;

  loading = (async () => {
    if (typeof window.initSqlJs !== 'function') {
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = VENDOR_URL;
        s.async = true;
        s.onload = resolve;
        s.onerror = () => reject(new Error('Không tải được SQLite (sql.js) từ vendor/'));
        document.head.append(s);
      });
    }
    if (typeof window.initSqlJs !== 'function') {
      throw new Error('sql.js đã tải nhưng không tìm thấy initSqlJs');
    }
    SQL = await window.initSqlJs();
    return SQL;
  })().catch((err) => {
    loading = null;
    throw err;
  });

  return loading;
}

/* ---------- Mở / tạo database ---------- */
const keyFor = (dbId) => `sqldb:${dbId}`;

/**
 * Mở database của người học. Lần đầu thì dựng từ seed; các lần sau khôi phục
 * từ bản đã lưu, nên INSERT/UPDATE của người học không bị mất.
 */
export async function openDb(dbId) {
  if (open.has(dbId)) return open.get(dbId);
  await initSql();

  const meta = findDatabase(dbId);
  const saved = await dbGet('sqlstate', keyFor(dbId));

  let db;
  if (saved && saved.bytes) {
    try {
      db = new SQL.Database(new Uint8Array(saved.bytes));
    } catch {
      db = buildFromSeed(meta);
    }
  } else {
    db = buildFromSeed(meta);
    await persist(dbId, db);
  }

  open.set(dbId, db);
  return db;
}

function buildFromSeed(meta) {
  const db = new SQL.Database();
  db.run(meta.sql);
  return db;
}

async function persist(dbId, db) {
  try {
    const bytes = db.export();
    await dbSet('sqlstate', keyFor(dbId), { bytes: Array.from(bytes), savedAt: Date.now() });
    return true;
  } catch (e) {
    console.warn('[sql] không lưu được database:', e && e.message);
    return false;
  }
}

/** Reset về seed ban đầu — luôn có sẵn, không phá được dữ liệu gốc. */
export async function resetDb(dbId) {
  await initSql();
  const existing = open.get(dbId);
  if (existing) { try { existing.close(); } catch {} }
  open.delete(dbId);
  await dbDel('sqlstate', keyFor(dbId));
  const db = buildFromSeed(findDatabase(dbId));
  open.set(dbId, db);
  await persist(dbId, db);
  return db;
}

/* ---------- Chạy query ---------- */
const WRITES = /^\s*(INSERT|UPDATE|DELETE|CREATE|DROP|ALTER|REPLACE|BEGIN|COMMIT|ROLLBACK|PRAGMA)/i;

/**
 * Chạy SQL của người học.
 * Luôn resolve; lỗi trả về trong `error` để UI chỉ có một đường xử lý.
 *
 * @returns {Promise<{ok, results:[{columns,values}], error, ms, changed, wrote}>}
 */
export async function runSql(dbId, sql) {
  const text = String(sql || '').trim();
  if (!text) {
    return { ok: false, results: [], error: 'Chưa có câu query nào để chạy.', ms: 0, changed: 0, wrote: false };
  }

  let db;
  try {
    db = await openDb(dbId);
  } catch (e) {
    return { ok: false, results: [], error: `Không mở được database: ${e.message}`, ms: 0, changed: 0, wrote: false };
  }

  const started = performance.now();
  try {
    const results = db.exec(text).map((r) => ({
      columns: r.columns,
      values: r.values.slice(0, 500),
      truncated: r.values.length > 500,
      totalRows: r.values.length,
    }));
    const wrote = WRITES.test(text);
    const changed = wrote ? db.getRowsModified() : 0;
    if (wrote) await persist(dbId, db);

    return {
      ok: true,
      results,
      error: null,
      ms: Math.round(performance.now() - started),
      changed,
      wrote,
    };
  } catch (e) {
    return {
      ok: false,
      results: [],
      error: friendlySqlError(e.message || String(e)),
      ms: Math.round(performance.now() - started),
      changed: 0,
      wrote: false,
    };
  }
}

/** Biến lỗi SQLite thành câu giải thích có ích cho người mới. */
function friendlySqlError(msg) {
  const m = String(msg);
  if (/no such table: (\w+)/i.test(m)) {
    const t = /no such table: (\w+)/i.exec(m)[1];
    return `Không có bảng nào tên \`${t}\`. Mở Schema ở trên để xem danh sách bảng thật — chú ý tên bảng dùng số nhiều, ví dụ \`orders\` chứ không phải \`order\`.`;
  }
  if (/no such column: ([\w.]+)/i.test(m)) {
    const c = /no such column: ([\w.]+)/i.exec(m)[1];
    return `Không có cột nào tên \`${c}\`. Kiểm tra lại trong Schema — và nếu bạn dùng alias bảng (vd \`c.name\`) thì alias đó phải được khai trong FROM/JOIN.`;
  }
  if (/syntax error/i.test(m)) {
    return `Lỗi cú pháp SQL. Thường là: thiếu dấu phẩy giữa các cột, thiếu \`FROM\`, hoặc sai thứ tự mệnh đề. Thứ tự đúng luôn là SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY.\n\n(SQLite: ${m})`;
  }
  if (/ambiguous column name: ([\w.]+)/i.test(m)) {
    const c = /ambiguous column name: ([\w.]+)/i.exec(m)[1];
    return `Cột \`${c}\` có trong nhiều bảng được JOIN, nên SQLite không biết bạn muốn cột nào. Ghi rõ tên bảng: \`customer.${c}\`.`;
  }
  if (/FOREIGN KEY constraint failed/i.test(m)) {
    return 'Vi phạm khoá ngoại: bạn đang trỏ tới một dòng không tồn tại ở bảng kia. Đây chính là tác dụng của foreign key — database chặn dữ liệu không hợp lệ.';
  }
  if (/UNIQUE constraint failed: ([\w.]+)/i.test(m)) {
    const c = /UNIQUE constraint failed: ([\w.]+)/i.exec(m)[1];
    return `Giá trị trùng ở \`${c}\`, nhưng cột này phải duy nhất. Dùng một id khác, hoặc UPDATE dòng đang có thay vì INSERT mới.`;
  }
  if (/NOT NULL constraint failed: ([\w.]+)/i.test(m)) {
    const c = /NOT NULL constraint failed: ([\w.]+)/i.exec(m)[1];
    return `Cột \`${c}\` không được để trống, nhưng câu INSERT của bạn không cung cấp giá trị cho nó.`;
  }
  return m;
}

/* ---------- Đọc schema để hiện cây bảng ---------- */
export async function readSchema(dbId) {
  let db;
  try { db = await openDb(dbId); }
  catch { return []; }

  let tables = [];
  try {
    const res = db.exec(
      "SELECT name, sql FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name"
    );
    if (res.length) tables = res[0].values.map(([name, sql]) => ({ name, sql: sql || '' }));
  } catch { return []; }

  return tables.map(({ name, sql }) => {
    let columns = [];
    let rowCount = 0;
    try {
      const info = db.exec(`PRAGMA table_info(${quoteIdent(name)})`);
      if (info.length) {
        columns = info[0].values.map((row) => ({
          name: row[1],
          type: row[2] || '',
          notNull: !!row[3],
          pk: !!row[5],
          fk: null,
        }));
      }
      const fks = db.exec(`PRAGMA foreign_key_list(${quoteIdent(name)})`);
      if (fks.length) {
        for (const row of fks[0].values) {
          const fromCol = row[3];
          const toTable = row[2];
          const toCol = row[4];
          const col = columns.find((c) => c.name === fromCol);
          if (col) col.fk = `${toTable}.${toCol}`;
        }
      }
      const cnt = db.exec(`SELECT COUNT(*) FROM ${quoteIdent(name)}`);
      if (cnt.length) rowCount = cnt[0].values[0][0];
    } catch { /* bảng lạ thì bỏ qua, không làm sập cả cây schema */ }

    return { name, columns, rowCount, ddl: sql };
  });
}

const quoteIdent = (n) => `"${String(n).replace(/"/g, '""')}"`;

/* ---------- So kết quả với kết quả mong đợi (row-level diff) ---------- */
export function diffResults(got, want) {
  const key = (row) => JSON.stringify(row.map((v) => (v === null ? null : String(v))));
  const gotKeys = new Set((got || []).map(key));
  const wantKeys = new Set((want || []).map(key));

  const missing = (want || []).filter((r) => !gotKeys.has(key(r)));
  const extra = (got || []).filter((r) => !wantKeys.has(key(r)));

  return {
    match: missing.length === 0 && extra.length === 0,
    missing,
    extra,
    sameRowCount: (got || []).length === (want || []).length,
  };
}

/** Giải phóng mọi database đang mở (dùng khi reset toàn bộ dữ liệu app). */
export function closeAll() {
  for (const [, db] of open) { try { db.close(); } catch {} }
  open.clear();
}
