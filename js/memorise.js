import { QUOTES, PRAYERS, memoItem } from "./quotes.js";
import { memoStars, setMemoLevel, isYoung } from "./store.js";
import { speak, stopSpeaking, canSpeak, sound } from "./fx.js";
import { esc, shuffle, celebrate, shake, go, $, $$ } from "./ui.js";

const starRow = (n) => [1, 2, 3].map((i) => `<span class="${i <= n ? "on" : ""}">★</span>`).join("");

export function memoList(root, tab = "quotes") {
  const items = tab === "prayers" ? PRAYERS.map((p) => ({ ...p })) : QUOTES.map((q) => ({ ...q, id: "q" + q.n, title: q.quality }));
  const mastered = items.filter((i) => memoStars(i.id) === 3).length;
  root.innerHTML = `
    <section class="page memo-list">
      <header class="page-head">
        <h1>⭐ Memorise</h1>
        <p class="sub">Learn the quotes and prayers by heart. Each one has 3 stars to win!</p>
        <div class="tabs">
          <a href="#/memorise/quotes" class="tab ${tab === "quotes" ? "on" : ""}">💬 Quotes</a>
          <a href="#/memorise/prayers" class="tab ${tab === "prayers" ? "on" : ""}">🙏 Prayers</a>
        </div>
        <div class="progress-pill">${mastered} of ${items.length} learned by heart</div>
      </header>
      <div class="memo-grid">
        ${items.map((it, i) => `
          <a class="memo-card ${memoStars(it.id) === 3 ? "done" : ""}" href="#/memorise/item/${it.id}"
             style="--c:${it.colour}; --d:${i * 25}ms">
            <span class="memo-num">${it.n ? "Lesson " + it.n : esc(it.lessons)}</span>
            <span class="memo-emoji">${it.emoji}</span>
            <span class="memo-title">${esc(it.title)}</span>
            <span class="stars">${starRow(memoStars(it.id))}</span>
          </a>`).join("")}
      </div>
    </section>`;
}

// Split into words, keeping punctuation attached for display, but compare on the bare word.
const tokenise = (text) => text.split(/\s+/).filter(Boolean);
const bare = (w) => w.toLowerCase().replace(/[^a-z'\-áíú]/gi, "");
const clean = (w) => w.replace(/[.,;:!?…]+$/, "").replace(/^…+/, "");

export function memoItemView(root, id, level) {
  const it = memoItem(id);
  if (!it) { go("#/memorise"); return; }
  const words = tokenise(it.text);
  const stars = memoStars(id);
  const lvl = Number(level) || Math.min(stars + 1, 3);
  const list = it.n ? "quotes" : "prayers";
  const all = it.n ? QUOTES.map((q) => "q" + q.n) : PRAYERS.map((p) => p.id);
  const idx = all.indexOf(id);
  const nextId = all[idx + 1];

  root.innerHTML = `
    <section class="page memo-item" style="--c:${it.colour}">
      <a class="back" href="#/memorise/${list}">‹ All ${list}</a>
      <div class="memo-hero">
        <div class="memo-hero-emoji float">${it.emoji}</div>
        <div>
          <div class="memo-num">${it.n ? "Lesson " + it.n : esc(it.lessons)}</div>
          <h1>${esc(it.title)}</h1>
          <div class="stars big">${starRow(stars)}</div>
        </div>
      </div>
      <div class="levels">
        ${[["1", "👂", "Listen"], ["2", "🧩", "Fill the gaps"], ["3", "🧱", "Build it"]].map(([n, e, t]) => `
          <a class="level ${String(lvl) === n ? "on" : ""} ${stars >= Number(n) ? "won" : ""}" href="#/memorise/item/${id}/${n}">
            <span>${e}</span>${t}${stars >= Number(n) ? " ✓" : ""}</a>`).join("")}
      </div>
      <div class="memo-board card" id="board"></div>
      <p class="by">— ${esc(it.by)}</p>
      ${it.meaning ? `<details class="meaning card"><summary>💡 What does it mean?</summary><p>${esc(it.meaning)}</p></details>` : ""}
    </section>`;

  const board = $("#board", root);
  const finish = (n) => {
    const gained = setMemoLevel(id, n);
    const done = Math.max(stars, n) >= 3;
    celebrate({
      emoji: n === 3 ? "🏆" : n === 2 ? "🧩" : "👂",
      title: n === 3 ? "You know it by heart!" : "Well done!",
      msg: n === 3 ? `You built the whole ${it.n ? "quote" : "prayer"}!` : "Ready for the next level?",
      stars: gained,
      next: done
        ? (nextId ? { label: "Next one ›", go: () => go(`#/memorise/item/${nextId}`) } : null)
        : { label: `Level ${n + 1} ›`, go: () => go(`#/memorise/item/${id}/${n + 1}`) },
    });
    memoItemView(root, id, Math.min(n + 1, 3));
  };

  if (lvl === 1) listenLevel(board, it, words, () => finish(1));
  if (lvl === 2) gapsLevel(board, words, () => finish(2));
  if (lvl === 3) buildLevel(board, words, () => finish(3));
}

function listenLevel(board, it, words, done) {
  board.innerHTML = `
    <p class="quote-text">${words.map((w, i) => `<span class="w" data-i="${i}">${esc(w)}</span>`).join(" ")}</p>
    <div class="row center">
      ${canSpeak ? `<button class="btn big" data-play>🔊 Read it to me</button>` : ""}
      <button class="btn big green" data-said>🗣️ I said it out loud!</button>
    </div>
    <p class="hint">Listen, then say it together. Tap a word to hear it.</p>`;
  const spans = $$(".w", board);
  const light = (i) => spans.forEach((s, j) => s.classList.toggle("lit", j === i));
  const play = $("[data-play]", board);
  if (play) play.onclick = () => {
    play.disabled = true;
    speak(it.text, { onWord: light, onEnd: () => { light(-1); play.disabled = false; } });
  };
  spans.forEach((s) => (s.onclick = () => speak(s.textContent, { rate: 0.8 })));
  $("[data-said]", board).onclick = () => { stopSpeaking(); done(); };
}

function gapsLevel(board, words, done) {
  const young = isYoung();
  // Hide some of the longer words, spread through the text.
  const candidates = words.map((w, i) => ({ i, b: bare(w) })).filter((x) => x.b.length >= (young ? 3 : 3));
  const share = young ? 0.25 : 0.45;
  const count = Math.max(2, Math.min(young ? 6 : 14, Math.round(candidates.length * share)));
  const hidden = new Set(shuffle(candidates).slice(0, count).map((x) => x.i));
  const order = [...hidden].sort((a, b) => a - b);
  let pos = 0;

  board.innerHTML = `
    <p class="quote-text">${words.map((w, i) => hidden.has(i)
      ? `<span class="gap" data-i="${i}">${"\u00a0".repeat(Math.max(4, w.length))}</span>`
      : `<span class="w">${esc(w)}</span>`).join(" ")}</p>
    <div class="bank">${shuffle(order).map((i) => `<button class="chip" data-i="${i}">${esc(clean(words[i]))}</button>`).join("")}</div>
    <p class="hint">Tap the words in the right order to fill the gaps.</p>`;
  const markNext = () => $$(".gap", board).forEach((g) => g.classList.toggle("next", Number(g.dataset.i) === order[pos]));
  markNext();
  $$(".chip", board).forEach((chip) => {
    chip.onclick = () => {
      const want = order[pos];
      if (bare(words[Number(chip.dataset.i)]) === bare(words[want])) {
        sound.good();
        const gap = $(`.gap[data-i="${want}"]`, board);
        gap.textContent = words[want]; gap.classList.add("filled"); gap.classList.remove("next");
        chip.classList.add("used"); chip.disabled = true;
        pos++;
        markNext();
        if (pos === order.length) setTimeout(done, 500);
      } else { sound.oops(); shake(chip); }
    };
  });
}

function buildLevel(board, words, done) {
  const young = isYoung();
  const choices = young ? 3 : 4;
  let pos = 1; // the first word is given
  board.innerHTML = `
    <p class="quote-text building"></p>
    <div class="bank" id="opts"></div>
    <div class="row center"><button class="btn ghost small" data-peek>👀 Peek</button></div>
    <p class="hint">Which word comes next?</p>`;
  const out = $(".building", board);
  const opts = $("#opts", board);
  const render = () => {
    out.innerHTML = words.slice(0, pos).map((w) => `<span class="w">${esc(w)}</span>`).join(" ") + ` <span class="cursor">▍</span>`;
    if (pos >= words.length) { setTimeout(done, 400); opts.innerHTML = ""; return; }
    const right = words[pos];
    const pool = [...new Set(words.filter((w) => bare(w) !== bare(right)).map((w) => w.replace(/[.,;:!?…]+$/, "")))];
    const options = shuffle([right.replace(/[.,;:!?…]+$/, ""), ...shuffle(pool).slice(0, choices - 1)]);
    opts.innerHTML = options.map((o) => `<button class="chip">${esc(o)}</button>`).join("");
    $$(".chip", opts).forEach((c) => {
      c.onclick = () => {
        if (bare(c.textContent) === bare(right)) { sound.pop(); pos++; render(); }
        else { sound.oops(); shake(c); }
      };
    });
  };
  render();
  $("[data-peek]", board).onclick = () => {
    const btn = $$(".chip", opts).find((c) => bare(c.textContent) === bare(words[pos]));
    if (btn) { btn.classList.add("peek"); setTimeout(() => btn.classList.remove("peek"), 900); }
  };
}
