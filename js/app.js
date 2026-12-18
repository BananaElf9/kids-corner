import * as store from "./store.js";
import { QUOTES, ALL_MEMO } from "./quotes.js";
import { TOPICS } from "./explore.js";
import { memoList, memoItemView } from "./memorise.js";
import { exploreHome, topicView } from "./exploreView.js";
import { gamesHome, mathsGame, spellGame, matchGame, qualityGame } from "./games.js";
import { artHome, drawView, colourList, colourView } from "./art.js";
import { stopSpeaking, sound, speak, canSpeak } from "./fx.js";
import { esc, greeting, celebrate, go, $, $$ } from "./ui.js";

const AVATARS = ["🦖", "🦄", "🐼", "🦊", "🐯", "🐧", "🐙", "🦁", "🐨", "🐸", "🦋", "🐬"];
const COLOURS = ["#4361ee", "#f72585", "#06a77d", "#ff924c", "#8338ec", "#e63946"];
const STICKERS = ["🌟", "🦄", "🐉", "🌈", "🍩", "🚂", "🦋", "🏰", "🎸", "🐳", "🍕", "🌻", "🦜", "🚁", "🎠", "🐞", "🧁", "🦒", "🛸", "🎡",
  "🐲", "🍭", "🏝️", "🦩", "🎨", "🐠", "🌋", "🪐", "🦚", "🏆"];
const STARS_PER_STICKER = 5;

const app = $("#app");
const topbar = $("#topbar");

// ───────── Top bar ─────────
function renderTop() {
  const p = store.me();
  topbar.innerHTML = p ? `
    <a class="home-btn" href="#/" aria-label="Home">🏠</a>
    <a class="star-count" href="#/stickers" aria-label="My stars and stickers"><span class="spin-star">⭐</span> <b>${p.stars}</b></a>
    <button class="me" data-who style="--c:${p.colour}"><span>${p.avatar}</span> ${esc(p.name)}</button>`
    : `<span class="logo">🌈 Kids Corner</span>`;
  const w = $("[data-who]", topbar);
  if (w) w.onclick = () => go("#/who");
}

// ───────── Who's playing ─────────
function whoView() {
  const ps = store.players();
  app.innerHTML = `
    <section class="page who">
      <h1 class="title-pop">🌈 Who's playing?</h1>
      <div class="who-grid">
        ${ps.map((p, i) => `
          <button class="who-card" data-id="${p.id}" style="--c:${p.colour}; --d:${i * 80}ms">
            <span class="who-avatar">${p.avatar}</span>
            <span class="who-name">${esc(p.name)}</span>
            <span class="who-stars">⭐ ${p.stars}</span>
          </button>`).join("")}
        <button class="who-card add" data-add style="--d:${ps.length * 80}ms">
          <span class="who-avatar">➕</span><span class="who-name">New player</span>
        </button>
      </div>
      ${ps.length ? `<div class="row center"><button class="btn small ghost" data-edit>✏️ Fix my name or school year</button>
        <button class="btn tiny ghost manage" data-manage>Grown-ups: remove a player</button></div>` : ""}
    </section>`;
  $$("[data-id]", app).forEach((b) => (b.onclick = () => { sound.good(); store.choose(b.dataset.id); go("#/"); }));
  $("[data-add]", app).onclick = () => addPlayerView();
  const ed = $("[data-edit]", app);
  if (ed) ed.onclick = () => {
    ed.textContent = "Tap the player to change 👆";
    $$("[data-id]", app).forEach((b) => {
      b.classList.add("wobble");
      b.onclick = () => addPlayerView(store.players().find((x) => x.id === b.dataset.id));
    });
  };
  const m = $("[data-manage]", app);
  if (m) m.onclick = () => {
    app.querySelectorAll("[data-id]").forEach((b) => {
      b.onclick = () => {
        const p = store.players().find((x) => x.id === b.dataset.id);
        const ans = window.prompt(`Type DELETE to remove ${p.name} and all their stars.`);
        if (ans === "DELETE") { store.removePlayer(p.id); whoView(); }
      };
      b.classList.add("wobble");
    });
  };
}

function addPlayerView(existing) {
  let avatar = existing?.avatar || AVATARS[0], colour = existing?.colour || COLOURS[0], year = existing?.year ?? 1;
  app.innerHTML = `
    <section class="page who">
      <a class="back" href="#/who">‹ Back</a>
      <h1>${existing ? "✏️ Change my details" : "👋 Hello! Who are you?"}</h1>
      <div class="card form">
        <label>My name is
          <input id="name" maxlength="16" autocomplete="off" autocapitalize="words" placeholder="Type your name" value="${esc(existing?.name || "")}" />
        </label>
        <div class="label">Pick your buddy</div>
        <div class="pick-row">${AVATARS.map((a) => `<button class="pick ${a === avatar ? "on" : ""}" data-a="${a}">${a}</button>`).join("")}</div>
        <div class="label">Favourite colour</div>
        <div class="pick-row">${COLOURS.map((c) => `<button class="pick dot ${c === colour ? "on" : ""}" data-c="${c}" style="background:${c}"></button>`).join("")}</div>
        <div class="label">School year</div>
        <div class="pick-row">${[["R", 0], ["1", 1], ["2", 2], ["3", 3], ["4", 4], ["5", 5], ["6", 6]].map(([t, y]) => `<button class="pick yr ${y === year ? "on" : ""}" data-y="${y}">${t}</button>`).join("")}</div>
        <button class="btn huge" data-go>${existing ? "Save ✓" : "Let's go! 🚀"}</button>
        ${existing ? `<p class="hint">Your stars and stickers stay the same.</p>` : ""}
      </div>
    </section>`;
  const group = (attr, set) => $$(`[data-${attr}]`, app).forEach((b) => (b.onclick = () => {
    sound.tap(); set(b.dataset[attr]);
    $$(`[data-${attr}]`, app).forEach((x) => x.classList.toggle("on", x === b));
  }));
  group("a", (v) => (avatar = v));
  group("c", (v) => (colour = v));
  group("y", (v) => (year = Number(v)));
  $("[data-go]", app).onclick = () => {
    const name = $("#name", app).value.trim();
    if (!name) { $("#name", app).focus(); $("#name", app).classList.add("shake"); return; }
    if (existing) { store.editPlayer(existing.id, { name, avatar, colour, year }); store.choose(existing.id); go("#/"); return; }
    store.addPlayer({ name, avatar, colour, year });
    celebrate({ emoji: avatar, title: `Welcome, ${name}!`, msg: "Every time you learn something you earn stars ⭐. Collect stars to unlock stickers!" });
    go("#/");
  };
}

// ───────── Home ─────────
function quoteOfTheDay() {
  const day = Math.floor(Date.now() / 86400000);
  return QUOTES[day % QUOTES.length];
}

function homeView() {
  const p = store.me();
  const q = quoteOfTheDay();
  const learned = ALL_MEMO.filter((m) => store.memoStars(m.id) === 3).length;
  const explored = Object.keys(p.read).length;
  const nextSticker = STARS_PER_STICKER - (p.stars % STARS_PER_STICKER);
  const tiles = [
    { href: "#/explore", emoji: "🔭", name: "Explore", blurb: `${explored}/${TOPICS.length} explored`, colour: "#2a9d8f" },
    { href: "#/memorise", emoji: "⭐", name: "Memorise", blurb: `${learned} learned by heart`, colour: "#f4a261" },
    { href: "#/games", emoji: "🎮", name: "Games", blurb: "Maths, spelling & more", colour: "#4361ee" },
    { href: "#/art", emoji: "🎨", name: "Art Studio", blurb: "Draw & colour in", colour: "#f72585" },
  ];
  app.innerHTML = `
    <section class="page home">
      <div class="hello">
        <div class="hello-avatar bounce" style="--c:${p.colour}">${p.avatar}</div>
        <div><h1>${esc(greeting())}</h1>
        <p class="sub">${nextSticker === STARS_PER_STICKER && p.stars ? "You just unlocked a sticker! 🎉" : `${nextSticker} more ⭐ until your next sticker!`}</p></div>
      </div>
      <a class="qotd card" href="#/memorise/item/q${q.n}" style="--c:${q.colour}">
        <span class="qotd-tag">${q.emoji} Today's quote · ${esc(q.quality)}</span>
        <span class="qotd-text">“${esc(q.text)}”</span>
        <span class="qotd-by">— ${esc(q.by)}</span>
        ${canSpeak ? `<button class="btn tiny ghost" data-say>🔊</button>` : ""}
      </a>
      <div class="big-tiles">
        ${tiles.map((t, i) => `<a class="big-tile" href="${t.href}" style="--c:${t.colour}; --d:${i * 70}ms">
          <span class="big-tile-emoji">${t.emoji}</span>
          <span class="big-tile-name">${t.name}</span>
          <span class="big-tile-blurb">${t.blurb}</span></a>`).join("")}
      </div>
    </section>`;
  const say = $("[data-say]", app);
  if (say) say.onclick = (e) => { e.preventDefault(); e.stopPropagation(); speak(q.text); };
}

// ───────── Stickers ─────────
function stickersView() {
  const p = store.me();
  const unlocked = Math.min(STICKERS.length, Math.floor(p.stars / STARS_PER_STICKER));
  app.innerHTML = `
    <section class="page">
      <header class="page-head">
        <h1>📒 My Sticker Book</h1>
        <p class="sub">You have <b>${p.stars} ⭐</b>. Every ${STARS_PER_STICKER} stars unlocks a new sticker!</p>
        <div class="progress-pill">${unlocked} of ${STICKERS.length} stickers</div>
      </header>
      <div class="sticker-book">
        ${STICKERS.map((s, i) => `<button class="sticker ${i < unlocked ? "got" : ""}" style="--d:${i * 20}ms" ${i < unlocked ? `data-s="${s}"` : "disabled"}>
          ${i < unlocked ? s : `<span class="lock">🔒</span><small>${(i + 1) * STARS_PER_STICKER}⭐</small>`}</button>`).join("")}
      </div>
      <h2 class="cat-head" style="--c:#06a77d">How to earn stars</h2>
      <div class="card earn">
        <p>⭐ Memorise: up to 3 stars for each quote and prayer</p>
        <p>🔭 Explore: 1 star for reading + up to 3 for the quiz</p>
        <p>🎮 Games: stars for every good game</p>
        <p>🎨 Art: 2 stars for your first saved picture</p>
      </div>
    </section>`;
  $$("[data-s]", app).forEach((b) => (b.onclick = () => { sound.pop(); b.classList.remove("jiggle"); void b.offsetWidth; b.classList.add("jiggle"); }));
}

// ───────── Router ─────────
let lastStars = null;
function route() {
  stopSpeaking();
  $$(".modal-back").forEach((m) => m.remove());
  const hash = location.hash.replace(/^#\/?/, "");
  const [a, b, c, d] = hash.split("/");
  const p = store.me();
  if (!p && a !== "who") { whoView(); renderTop(); return; }
  renderTop();
  document.body.dataset.page = a || "home";
  switch (a) {
    case "": case undefined: homeView(); break;
    case "who": whoView(); break;
    case "memorise": b === "item" ? memoItemView(app, c, d) : memoList(app, b || "quotes"); break;
    case "explore": b ? topicView(app, b) : exploreHome(app); break;
    case "games":
      ({ maths: mathsGame, spell: spellGame, match: matchGame, quality: qualityGame }[b] || gamesHome)(app); break;
    case "art": artHome(app); break;
    case "draw": drawView(app); break;
    case "colour": b ? colourView(app, b) : colourList(app); break;
    case "stickers": stickersView(); break;
    default: homeView();
  }
  window.scrollTo(0, 0);
  lastStars = store.me()?.stars ?? null;
}

// When stars cross a sticker boundary, show the new sticker.
store.onChange(() => {
  const p = store.me();
  renderTop();
  if (!p || lastStars === null) { lastStars = p?.stars ?? null; return; }
  const before = Math.floor(lastStars / STARS_PER_STICKER), after = Math.floor(p.stars / STARS_PER_STICKER);
  if (after > before && after <= STICKERS.length) {
    setTimeout(() => celebrate({ emoji: STICKERS[after - 1], title: "New sticker!", msg: "It's in your Sticker Book.", next: { label: "See my stickers", go: () => go("#/stickers") } }), 1400);
  }
  lastStars = p.stars;
  const sc = $(".star-count", topbar);
  if (sc) { sc.classList.remove("pulse"); void sc.offsetWidth; sc.classList.add("pulse"); }
});

addEventListener("hashchange", route);
route();

if ("serviceWorker" in navigator && location.protocol === "https:") {
  // When a new version takes over, reload once so the new code is running.
  const had = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (had && !reloaded) { reloaded = true; location.reload(); }
  });
  navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then((r) => {
    r.update().catch(() => {});
    document.addEventListener("visibilitychange", () => { if (!document.hidden) r.update().catch(() => {}); });
  });
}
