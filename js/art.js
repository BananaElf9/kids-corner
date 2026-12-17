import { PICTURES, picture } from "./pictures.js";
import { me, players, clearOldGallery, addStars } from "./store.js";
import { listArt, addArt, removeArt } from "./gallery.js";
import { sound } from "./fx.js";
import { esc, pick, toast, celebrate, go, $, $$ } from "./ui.js";

const PALETTE = ["#ff595e", "#ff924c", "#ffca3a", "#c5ca30", "#8ac926", "#36949d", "#1982c4", "#4267ac", "#6a4c93", "#f15bb5",
  "#ffffff", "#ffd6a5", "#a0522d", "#888888", "#222222"];
const PROMPTS = [
  "a dinosaur having a picnic 🦖", "your dream house 🏰", "a fish wearing a hat 🐠", "the best birthday cake ever 🎂",
  "a rocket flying to the Moon 🚀", "your family at the beach 🏖️", "a garden full of roses 🌹", "a robot that helps people 🤖",
  "a kangaroo playing football 🦘", "what makes you happy 😄", "a kind act you did today 🤗", "an octopus playing 8 instruments 🐙",
  "a magic tree 🌳", "a monster who is scared of the dark 👻", "Japan's bullet train 🚄", "a lamp shining in the dark 💡",
];

// Move pictures saved by the old localStorage version into IndexedDB (once).
let migrated;
function migrateOld() {
  if (!migrated) migrated = (async () => {
    for (const p of players()) {
      for (const g of [...(p.gallery || [])].reverse()) await addArt(p.id, g.img);
      clearOldGallery(p.id);
    }
  })().catch(() => {});
  return migrated;
}

export async function artHome(root) {
  root.innerHTML = `
    <section class="page">
      <header class="page-head"><h1>🎨 Art Studio</h1><p class="sub">Draw anything, or colour in a picture.</p></header>
      <div class="big-tiles two">
        <a class="big-tile" href="#/draw" style="--c:#ff595e"><span class="big-tile-emoji">✏️</span><span class="big-tile-name">Draw</span><span class="big-tile-blurb">Blank page, brushes and stamps</span></a>
        <a class="big-tile" href="#/colour" style="--c:#8338ec"><span class="big-tile-emoji">🖍️</span><span class="big-tile-name">Colour in</span><span class="big-tile-blurb">Tap to fill pictures</span></a>
      </div>
      <h2 class="cat-head" style="--c:#ff924c">🖼️ My Gallery</h2>
      <div data-gallery></div>
    </section>`;
  const box = $("[data-gallery]", root);
  let g = [];
  try { await migrateOld(); g = await listArt(me()?.id); }
  catch { box.innerHTML = `<p class="empty">Couldn't open the Gallery on this device.</p>`; return; }
  if (!box.isConnected) return;
  box.innerHTML = g.length ? `<div class="gallery">${g.map((a) => `
        <figure class="art"><img src="${a.img}" alt="">
          <figcaption><a class="btn tiny" href="${a.img}" download="art-${a.t}.jpg">⬇️</a><button class="btn tiny ghost" data-del="${a.t}">🗑️</button></figcaption>
        </figure>`).join("")}</div>`
    : `<p class="empty">Nothing here yet — your saved drawings will appear here.</p>`;
  $$("[data-del]", root).forEach((b) => (b.onclick = async () => { await removeArt(Number(b.dataset.del)); artHome(root); }));
}

// Save a canvas as a JPEG in this player's gallery.
async function toGallery(canvas) {
  const max = 1000, k = Math.min(1, max / Math.max(canvas.width, canvas.height));
  const c = document.createElement("canvas");
  c.width = Math.round(canvas.width * k); c.height = Math.round(canvas.height * k);
  const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
  g.drawImage(canvas, 0, 0, c.width, c.height);
  let first;
  try { await migrateOld(); first = await addArt(me()?.id, c.toDataURL("image/jpeg", 0.85)); }
  catch { toast("Oops — couldn't save. Try again? 🙈"); return; }
  if (first) { addStars(2); celebrate({ emoji: "🖼️", title: "Your first artwork!", msg: "It's in your Gallery.", stars: 2 }); }
  else { sound.win(); toast("Saved to your Gallery 🖼️"); }
}

// ───────────── Draw ─────────────
export function drawView(root) {
  let colour = "#1982c4", size = 10, tool = "brush", stamp = "⭐", hue = 0;
  root.innerHTML = `
    <section class="page studio">
      <div class="studio-top">
        <a class="back" href="#/art">‹ Art</a>
        <button class="btn small ghost" data-prompt>💡 Give me an idea</button>
        <span class="prompt" id="prompt"></span>
        <span class="spacer"></span>
        <button class="btn small ghost" data-undo>↶ Undo</button>
        <button class="btn small ghost" data-clear>🗑️</button>
        <button class="btn small" data-save>💾 Save</button>
      </div>
      <div class="studio-main">
        <div class="tools">
          <button class="tool on" data-tool="brush" title="Brush">🖌️</button>
          <button class="tool" data-tool="rainbow" title="Rainbow">🌈</button>
          <button class="tool" data-tool="spray" title="Spray">💨</button>
          <button class="tool" data-tool="stamp" title="Stamps">⭐</button>
          <button class="tool" data-tool="eraser" title="Eraser">🧽</button>
          <div class="sizes">${[4, 10, 22, 40].map((s) => `<button class="size ${s === size ? "on" : ""}" data-size="${s}"><i style="width:${Math.min(s, 30)}px;height:${Math.min(s, 30)}px"></i></button>`).join("")}</div>
        </div>
        <div class="canvas-wrap"><canvas id="cv"></canvas></div>
      </div>
      <div class="palette">${PALETTE.map((c) => `<button class="swatch ${c === colour ? "on" : ""}" data-c="${c}" style="background:${c}"></button>`).join("")}</div>
      <div class="stamps hidden" id="stamps">${["⭐", "❤️", "🌸", "🦋", "🐶", "🐱", "🦖", "🌈", "☀️", "🌙", "🚀", "🍓", "🎈", "🌳", "🐟", "👑"].map((s) => `<button class="stamp" data-s="${s}">${s}</button>`).join("")}</div>
    </section>`;

  const cv = $("#cv", root), wrap = $(".canvas-wrap", root);
  const g = cv.getContext("2d");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const fit = () => {
    const r = wrap.getBoundingClientRect();
    const old = cv.width ? g.getImageData(0, 0, cv.width, cv.height) : null;
    cv.width = r.width * dpr; cv.height = r.height * dpr;
    cv.style.width = r.width + "px"; cv.style.height = r.height + "px";
    g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height);
    if (old) g.putImageData(old, 0, 0);
    g.lineCap = "round"; g.lineJoin = "round";
  };
  fit();
  const undo = [];
  const snapshot = () => { undo.push(g.getImageData(0, 0, cv.width, cv.height)); if (undo.length > 15) undo.shift(); };

  let last = null;
  const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr }; };
  const strokeColour = () => tool === "eraser" ? "#ffffff" : tool === "rainbow" ? `hsl(${(hue += 4) % 360} 90% 55%)` : colour;
  const dot = (p) => {
    if (tool === "spray") {
      g.fillStyle = colour;
      for (let i = 0; i < 18; i++) { const a = Math.random() * 6.283, r = Math.random() * size * dpr * 1.6; g.fillRect(p.x + Math.cos(a) * r, p.y + Math.sin(a) * r, 1.6 * dpr, 1.6 * dpr); }
    } else if (tool === "stamp") {
      g.font = `${(size * 3 + 24) * dpr}px system-ui, "Apple Color Emoji"`; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(stamp, p.x, p.y); sound.pop();
    } else {
      g.fillStyle = strokeColour(); g.beginPath(); g.arc(p.x, p.y, (size * dpr) / 2, 0, 6.283); g.fill();
    }
  };
  cv.onpointerdown = (e) => {
    e.preventDefault(); cv.setPointerCapture(e.pointerId);
    snapshot(); last = pos(e); dot(last);
  };
  cv.onpointermove = (e) => {
    if (!last || tool === "stamp") return;
    const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of events) {
      const p = pos(ev);
      if (tool === "spray") { dot(p); last = p; continue; }
      const pressure = ev.pointerType === "pen" && ev.pressure ? 0.4 + ev.pressure : 1;
      g.strokeStyle = strokeColour(); g.lineWidth = size * dpr * pressure;
      g.beginPath(); g.moveTo(last.x, last.y); g.lineTo(p.x, p.y); g.stroke();
      last = p;
    }
  };
  cv.onpointerup = cv.onpointercancel = () => (last = null);

  $$(".tool", root).forEach((b) => (b.onclick = () => {
    tool = b.dataset.tool; sound.tap();
    $$(".tool", root).forEach((x) => x.classList.toggle("on", x === b));
    $("#stamps", root).classList.toggle("hidden", tool !== "stamp");
  }));
  $$(".size", root).forEach((b) => (b.onclick = () => { size = Number(b.dataset.size); $$(".size", root).forEach((x) => x.classList.toggle("on", x === b)); }));
  $$(".swatch", root).forEach((b) => (b.onclick = () => {
    colour = b.dataset.c; sound.tap();
    if (tool === "eraser" || tool === "rainbow" || tool === "stamp") { tool = "brush"; $$(".tool", root).forEach((x) => x.classList.toggle("on", x.dataset.tool === "brush")); $("#stamps", root).classList.add("hidden"); }
    $$(".swatch", root).forEach((x) => x.classList.toggle("on", x === b));
  }));
  $$(".stamp", root).forEach((b) => (b.onclick = () => { stamp = b.dataset.s; $$(".stamp", root).forEach((x) => x.classList.toggle("on", x === b)); }));
  $("[data-undo]", root).onclick = () => { const s = undo.pop(); if (s) g.putImageData(s, 0, 0); };
  $("[data-clear]", root).onclick = () => { snapshot(); g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); };
  $("[data-save]", root).onclick = () => toGallery(cv);
  $("[data-prompt]", root).onclick = () => { sound.pop(); $("#prompt", root).textContent = "Draw " + pick(PROMPTS); };
}

// ───────────── Colour in ─────────────
export function colourList(root) {
  root.innerHTML = `
    <section class="page">
      <a class="back" href="#/art">‹ Art</a>
      <header class="page-head"><h1>🖍️ Colour in</h1><p class="sub">Pick a picture, then tap the shapes to colour them.</p></header>
      <div class="colour-grid">
        ${PICTURES.map((p, i) => `<a class="colour-card" href="#/colour/${p.id}" style="--d:${i * 40}ms">
          <svg viewBox="0 0 400 400" stroke="#333" stroke-width="5" stroke-linejoin="round">${p.svg}</svg>
          <span>${p.emoji} ${esc(p.title)}</span></a>`).join("")}
      </div>
    </section>`;
}

export function colourView(root, id) {
  const p = picture(id);
  if (!p) { go("#/colour"); return; }
  const key = `colour-${me()?.id}-${id}`;
  let colour = "#ff595e";
  const history = [];
  root.innerHTML = `
    <section class="page studio">
      <div class="studio-top">
        <a class="back" href="#/colour">‹ Pictures</a>
        <h2 class="studio-title">${p.emoji} ${esc(p.title)}</h2>
        <span class="spacer"></span>
        <button class="btn small ghost" data-undo>↶ Undo</button>
        <button class="btn small ghost" data-reset>🧼 Start over</button>
        <button class="btn small" data-save>💾 Save</button>
      </div>
      <div class="colour-stage"><svg id="pic" viewBox="0 0 400 400" stroke="#333" stroke-width="4" stroke-linejoin="round">${p.svg}</svg></div>
      <div class="palette">${[...PALETTE, "#ffadad", "#caffbf", "#9bf6ff", "#bdb2ff"].map((c) => `<button class="swatch ${c === colour ? "on" : ""}" data-c="${c}" style="background:${c}"></button>`).join("")}</div>
    </section>`;
  const svg = $("#pic", root);
  const shapes = $$(".f", svg);
  // Restore earlier colouring of this picture.
  try { const saved = JSON.parse(localStorage.getItem(key) || "[]"); saved.forEach((c, i) => shapes[i] && c && shapes[i].setAttribute("fill", c)); } catch {}
  const persist = () => localStorage.setItem(key, JSON.stringify(shapes.map((s) => s.getAttribute("fill"))));
  shapes.forEach((s) => (s.onpointerdown = (e) => {
    e.preventDefault();
    history.push([s, s.getAttribute("fill")]);
    s.setAttribute("fill", colour); sound.pop(); persist();
  }));
  $$(".swatch", root).forEach((b) => (b.onclick = () => { colour = b.dataset.c; sound.tap(); $$(".swatch", root).forEach((x) => x.classList.toggle("on", x === b)); }));
  $("[data-undo]", root).onclick = () => { const h = history.pop(); if (h) { h[0].setAttribute("fill", h[1]); persist(); } };
  $("[data-reset]", root).onclick = () => { shapes.forEach((s) => s.setAttribute("fill", "#fff")); history.length = 0; persist(); };
  $("[data-save]", root).onclick = () => {
    // Serialise a copy with a fixed size (XMLSerializer already adds xmlns).
    const copy = svg.cloneNode(true);
    copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    copy.setAttribute("width", "800"); copy.setAttribute("height", "800");
    const xml = new XMLSerializer().serializeToString(copy);
    const img = new Image();
    img.onload = () => { const c = document.createElement("canvas"); c.width = c.height = 800; c.getContext("2d").drawImage(img, 0, 0, 800, 800); toGallery(c); };
    img.onerror = () => toast("Oops — couldn't save. Try again? 🙈");
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
  };
}
