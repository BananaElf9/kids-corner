import { CATEGORIES, TOPICS, topic, category } from "./explore.js";
import { me, isYoung, markRead, markQuiz } from "./store.js";
import { speak, stopSpeaking, canSpeak, sound } from "./fx.js";
import { esc, celebrate, shake, go, pick, $, $$ } from "./ui.js";

// [[id|text]] → link to another topic on this site.
const linkify = (s) => esc(s).replace(/\[\[([a-z-]+)\|([^\]]+)\]\]/g, (_m, id, text) => `<a class="topic-link" href="#/explore/${id}">${text}</a>`);
const plain = (s) => s.replace(/\[\[[a-z-]+\|([^\]]+)\]\]/g, "$1");

export function exploreHome(root) {
  const p = me();
  const read = p ? Object.keys(p.read).length : 0;
  const surprise = pick(TOPICS);
  root.innerHTML = `
    <section class="page explore-home">
      <header class="page-head">
        <h1>🔭 Explore</h1>
        <p class="sub">Pick anything you're curious about. Read it, then try the quiz!</p>
        <div class="row center">
          <div class="progress-pill">${read} of ${TOPICS.length} explored</div>
          <a class="btn small" href="#/explore/${surprise.id}">🎲 Surprise me</a>
        </div>
      </header>
      ${CATEGORIES.map((c) => `
        <h2 class="cat-head" style="--c:${c.colour}"><span>${c.emoji}</span> ${esc(c.name)}</h2>
        <div class="topic-row">
          ${TOPICS.filter((t) => t.cat === c.id).map((t) => `
            <a class="topic-card ${p?.read[t.id] ? "done" : ""}" href="#/explore/${t.id}" style="--c:${c.colour}">
              <span class="topic-emoji">${t.emoji}</span>
              <span class="topic-title">${esc(t.title)}</span>
              ${p?.quiz[t.id] === 3 ? `<span class="badge">🏅</span>` : p?.read[t.id] ? `<span class="badge">✓</span>` : ""}
            </a>`).join("")}
        </div>`).join("")}
    </section>`;
}

export function topicView(root, id) {
  const t = topic(id);
  if (!t) { go("#/explore"); return; }
  const c = category(t.cat);
  let level = isYoung() ? "easy" : "more";
  const related = TOPICS.filter((x) => x.id !== t.id && (x.cat === t.cat || t[level].join(" ").includes(`[[${x.id}|`))).slice(0, 4);

  root.innerHTML = `
    <section class="page topic" style="--c:${c.colour}">
      <a class="back" href="#/explore">‹ Explore</a>
      <div class="topic-hero">
        <div class="topic-hero-emoji float">${t.emoji}</div>
        <div><div class="cat-tag">${c.emoji} ${esc(c.name)}</div><h1>${esc(t.title)}</h1></div>
      </div>
      <div class="row">
        <div class="seg">
          <button data-lvl="easy">🐣 Easy read</button>
          <button data-lvl="more">🦉 Tell me more</button>
        </div>
        ${canSpeak ? `<button class="btn small" data-readall>🔊 Read to me</button>` : ""}
      </div>
      <article class="card topic-text" id="text"></article>
      <div class="facts card">
        <h3>🤯 Did you know?</h3>
        <p id="fact"></p>
        <button class="btn small ghost" data-fact>Another fact ›</button>
      </div>
      <div class="quiz card" id="quiz"></div>
      ${related.length ? `<h3 class="more-head">Explore next</h3>
        <div class="topic-row">${related.map((r) => `<a class="topic-card small" href="#/explore/${r.id}" style="--c:${category(r.cat).colour}"><span class="topic-emoji">${r.emoji}</span><span class="topic-title">${esc(r.title)}</span></a>`).join("")}</div>` : ""}
    </section>`;

  const text = $("#text", root);
  const renderText = () => {
    stopSpeaking();
    $$("[data-lvl]", root).forEach((b) => b.classList.toggle("on", b.dataset.lvl === level));
    text.className = `card topic-text ${level}`;
    text.innerHTML = t[level].map((para, i) => `<p data-p="${i}">${linkify(para)}</p>`).join("");
  };
  $$("[data-lvl]", root).forEach((b) => (b.onclick = () => { level = b.dataset.lvl; sound.tap(); renderText(); }));
  renderText();

  const readBtn = $("[data-readall]", root);
  if (readBtn) {
    let reading = false;
    readBtn.onclick = () => {
      if (reading) { stopSpeaking(); reading = false; readBtn.textContent = "🔊 Read to me"; return; }
      reading = true; readBtn.textContent = "⏹ Stop";
      const paras = t[level];
      const next = (i) => {
        $$("p", text).forEach((p) => p.classList.toggle("reading", Number(p.dataset.p) === i));
        if (i >= paras.length || !reading) { reading = false; readBtn.textContent = "🔊 Read to me"; return; }
        speak(plain(paras[i]), { rate: 0.9, onEnd: () => next(i + 1) });
      };
      next(0);
    };
  }

  let f = 0;
  const showFact = () => { $("#fact", root).textContent = t.facts[f % t.facts.length]; f++; };
  showFact();
  $("[data-fact]", root).onclick = () => { sound.pop(); showFact(); };

  quiz($("#quiz", root), t);
}

function quiz(box, t) {
  let i = 0, score = 0;
  const step = () => {
    if (i >= t.quiz.length) {
      const readGain = markRead(t.id);
      const gained = markQuiz(t.id, score) + readGain;
      box.innerHTML = `<h3>🎯 Quiz done!</h3><p class="big-score">${score} / ${t.quiz.length}</p>
        <button class="btn" data-again>Try again</button>`;
      $("[data-again]", box).onclick = () => { i = 0; score = 0; step(); };
      if (score === t.quiz.length) celebrate({ emoji: "🏅", title: "Perfect score!", msg: `You're an expert on ${t.title}!`, stars: gained });
      else if (gained) celebrate({ emoji: "⭐", title: "Good job!", msg: "Want to get them all right? Try again!", stars: gained });
      return;
    }
    const q = t.quiz[i];
    box.innerHTML = `<h3>🎯 Quiz — question ${i + 1} of ${t.quiz.length}</h3>
      <p class="q">${esc(q.q)}</p>
      <div class="answers">${q.options.map((o, k) => `<button class="answer" data-k="${k}">${esc(o)}</button>`).join("")}</div>`;
    $$(".answer", box).forEach((b) => {
      b.onclick = () => {
        const right = Number(b.dataset.k) === q.a;
        $$(".answer", box).forEach((x) => { x.disabled = true; if (Number(x.dataset.k) === q.a) x.classList.add("right"); });
        if (right) { sound.good(); score++; } else { sound.oops(); b.classList.add("wrong"); shake(b); }
        setTimeout(() => { i++; step(); }, right ? 700 : 1400);
      };
    });
  };
  step();
}
