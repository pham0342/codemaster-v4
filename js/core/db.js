/* ==========================================================================
   db.js — IndexedDB persistence with a localStorage fallback
   Stores: kv (state blobs), files (code lab files), sqlstate (saved databases)
   ========================================================================== */

const DB_NAME = 'codemaster_v4';
const DB_VERSION = 1;
const STORES = ['kv', 'files', 'sqlstate'];

let dbp = null;
let useFallback = false;

/** Open (and if needed upgrade) the database once; reuse the promise after. */
function open() {
  if (dbp) return dbp;

  dbp = new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) { reject(new Error('no-idb')); return; }

    let req;
    try { req = indexedDB.open(DB_NAME, DB_VERSION); }
    catch (e) { reject(e); return; }

    req.onupgradeneeded = () => {
      const db = req.result;
      for (const s of STORES) {
        if (!db.objectStoreNames.contains(s)) db.createObjectStore(s);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('idb-open-failed'));
    req.onblocked = () => reject(new Error('idb-blocked'));
  }).catch((err) => {
    // Private browsing, disabled storage, or a sandbox without IndexedDB.
    useFallback = true;
    console.warn('[db] IndexedDB unavailable, using localStorage:', err && err.message);
    return null;
  });

  return dbp;
}

/* ---------- localStorage fallback ---------- */
const lsKey = (store, key) => `cmv4:${store}:${key}`;

const fallback = {
  get(store, key) {
    try {
      const raw = localStorage.getItem(lsKey(store, key));
      return raw == null ? undefined : JSON.parse(raw);
    } catch { return undefined; }
  },
  set(store, key, val) {
    try { localStorage.setItem(lsKey(store, key), JSON.stringify(val)); return true; }
    catch (e) { console.warn('[db] localStorage write failed:', e && e.message); return false; }
  },
  del(store, key) {
    try { localStorage.removeItem(lsKey(store, key)); return true; } catch { return false; }
  },
  keys(store) {
    const pre = `cmv4:${store}:`;
    const out = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(pre)) out.push(k.slice(pre.length));
      }
    } catch { /* ignore */ }
    return out;
  },
};

/* ---------- Public API (all async, all non-throwing) ---------- */

export async function dbGet(store, key) {
  const db = await open();
  if (!db || useFallback) return fallback.get(store, key);
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(undefined);
    } catch { resolve(undefined); }
  });
}

export async function dbSet(store, key, val) {
  const db = await open();
  if (!db || useFallback) return fallback.set(store, key, val);
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).put(val, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(fallback.set(store, key, val));
      tx.onabort = () => resolve(fallback.set(store, key, val));
    } catch { resolve(fallback.set(store, key, val)); }
  });
}

export async function dbDel(store, key) {
  const db = await open();
  if (!db || useFallback) return fallback.del(store, key);
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch { resolve(false); }
  });
}

export async function dbKeys(store) {
  const db = await open();
  if (!db || useFallback) return fallback.keys(store);
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).getAllKeys();
      req.onsuccess = () => resolve((req.result || []).map(String));
      req.onerror = () => resolve([]);
    } catch { resolve([]); }
  });
}

export async function dbClear(store) {
  const db = await open();
  if (!db || useFallback) {
    fallback.keys(store).forEach((k) => fallback.del(store, k));
    return true;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).clear();
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch { resolve(false); }
  });
}

/** Wipe every store — used by "Reset Demo Data". */
export async function dbClearAll() {
  for (const s of STORES) await dbClear(s);
  // Clear fallback copies too, so a reset is a real reset.
  for (const s of STORES) fallback.keys(s).forEach((k) => fallback.del(s, k));
  return true;
}

export const storageKind = () => (useFallback ? 'localStorage' : 'IndexedDB');
