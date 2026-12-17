// Players and progress live only on this iPad (localStorage). Nothing is sent anywhere.
const KEY = "kids-site-v1";

const blank = () => ({ players: [], current: null });

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || blank(); }
  catch { return blank(); }
}
let state = load();
const listeners = new Set();

function save() {
  for (let tries = 0; tries < 30; tries++) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); break; }
    catch {
      // Storage full: drop the oldest gallery picture of whoever has the most, then retry.
      const p = [...state.players].sort((a, b) => b.gallery.length - a.gallery.length)[0];
      if (!p || !p.gallery.length) break;
      p.gallery.pop();
    }
  }
  listeners.forEach((fn) => fn());
}

export const onChange = (fn) => listeners.add(fn);
export const players = () => state.players;
export const me = () => state.players.find((p) => p.id === state.current) || null;

export function addPlayer({ name, avatar, year, colour }) {
  const p = {
    id: Math.random().toString(36).slice(2, 9),
    name: name.trim().slice(0, 16) || "Friend",
    avatar, year: Number(year), colour,
    stars: 0, memo: {}, read: {}, quiz: {}, best: {}, gallery: [],
  };
  state.players.push(p);
  state.current = p.id;
  save();
  return p;
}
export function editPlayer(id, { name, avatar, year, colour }) {
  const p = state.players.find((x) => x.id === id);
  if (!p) return;
  p.name = name.trim().slice(0, 16) || p.name;
  p.avatar = avatar; p.year = Number(year); p.colour = colour;
  save();
}
export function choose(id) { state.current = id; save(); }
export function removePlayer(id) {
  state.players = state.players.filter((p) => p.id !== id);
  if (state.current === id) state.current = null;
  save();
}
export function update(fn) {
  const p = me();
  if (!p) return;
  fn(p);
  save();
}

// Younger = school year 0–2, older = 3+.
export const isYoung = () => (me()?.year ?? 1) <= 2;

export function addStars(n) {
  let before = 0, after = 0;
  update((p) => { before = p.stars; p.stars += n; after = p.stars; });
  return { before, after };
}

// Memorise: each item has up to 3 stars (listen, fill gaps, build it).
export function memoStars(id) { return me()?.memo[id] || 0; }
export function setMemoLevel(id, level) {
  let gained = 0;
  update((p) => {
    const cur = p.memo[id] || 0;
    if (level > cur) { gained = level - cur; p.memo[id] = level; p.stars += gained; }
  });
  return gained;
}

export function markQuiz(id, score) {
  let gained = 0;
  update((p) => {
    const cur = p.quiz[id] || 0;
    if (score > cur) { gained = score - cur; p.quiz[id] = score; p.stars += gained; }
  });
  return gained;
}
export function markRead(id) {
  let gained = 0;
  update((p) => { if (!p.read[id]) { p.read[id] = 1; p.stars += 1; gained = 1; } });
  return gained;
}
export function setBest(game, score) {
  let isBest = false;
  update((p) => { if (score > (p.best[game] || 0)) { p.best[game] = score; isBest = true; } });
  return isBest;
}

// Pictures now live in IndexedDB (js/gallery.js). Older versions kept them here;
// art.js moves them across once and then empties this list.
export function clearOldGallery(id) {
  const p = state.players.find((x) => x.id === id);
  if (p && p.gallery?.length) { p.gallery = []; save(); }
}
