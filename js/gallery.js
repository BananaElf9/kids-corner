// Saved artwork lives in IndexedDB (much more room than localStorage),
// one record per picture, tagged with the player who made it.
const DB = "kids-gallery", STORE = "art", PER_PLAYER = 60;

let dbp;
function db() {
  if (!dbp) {
    dbp = new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: "t" }).createIndex("player", "player");
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    // Ask the browser not to clear it when space runs low.
    navigator.storage?.persist?.().catch(() => {});
  }
  return dbp;
}

function tx(mode, fn) {
  return db().then((d) => new Promise((res, rej) => {
    const t = d.transaction(STORE, mode);
    const out = fn(t.objectStore(STORE));
    t.oncomplete = () => res(out?.result ?? out);
    t.onerror = t.onabort = () => rej(t.error);
  }));
}

export async function listArt(player) {
  const all = await tx("readonly", (s) => s.index("player").getAll(player));
  return all.sort((a, b) => b.t - a.t);
}

export async function addArt(player, img) {
  let t = Date.now();
  const existing = await listArt(player);
  while (existing.some((a) => a.t === t)) t++;
  await tx("readwrite", (s) => {
    s.put({ t, player, img });
    existing.slice(PER_PLAYER - 1).forEach((a) => s.delete(a.t));
  });
  return existing.length === 0; // true = first picture
}

export const removeArt = (t) => tx("readwrite", (s) => s.delete(t));
