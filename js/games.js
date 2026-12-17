import { me, isYoung, addStars, setBest } from "./store.js";
import { speak, canSpeak, sound } from "./fx.js";
import { esc, shuffle, rand, pick, celebrate, shake, $, $$ } from "./ui.js";

export function gamesHome(root) {
  const best = me()?.best || {};
  const games = [
    { id: "maths", name: "Maths Rocket", emoji: "🚀", colour: "#4361ee", blurb: "Answer fast to fly to the stars!", best: best.maths },
    { id: "spell", name: "Spelling Bee", emoji: "🐝", colour: "#f9c74f", blurb: "Listen, then build the word.", best: best.spell },
    { id: "match", name: "Memory Match", emoji: "🃏", colour: "#f72585", blurb: "Find all the pairs!", best: best.match },
    { id: "quality", name: "Quality Quest", emoji: "🗺️", colour: "#06a77d", blurb: "Which quality is it?", best: best.quality },
  ];
  root.innerHTML = `
    <section class="page">
      <header class="page-head"><h1>🎮 Games</h1><p class="sub">Every game gives you stars.</p></header>
      <div class="big-tiles">
        ${games.map((g, i) => `<a class="big-tile" href="#/games/${g.id}" style="--c:${g.colour}; --d:${i * 60}ms">
          <span class="big-tile-emoji">${g.emoji}</span>
          <span class="big-tile-name">${g.name}</span>
          <span class="big-tile-blurb">${g.blurb}</span>
          ${g.best ? `<span class="best">Best: ${g.best}</span>` : ""}
        </a>`).join("")}
      </div>
    </section>`;
}

// ───────────────── Maths Rocket ─────────────────
function mathsQuestion(year) {
  const r = Math.random();
  if (year <= 0) { const a = rand(1, 5), b = rand(0, 5); return r < 0.7 ? [`${a} + ${b}`, a + b] : [`${a + b} − ${b}`, a]; }
  if (year === 1) { const a = rand(1, 10), b = rand(1, 10); return r < 0.6 ? [`${a} + ${b}`, a + b] : [`${a + b} − ${b}`, a]; }
  if (year === 2) {
    if (r < 0.4) { const a = rand(5, 40), b = rand(2, 20); return [`${a} + ${b}`, a + b]; }
    if (r < 0.7) { const a = rand(10, 50), b = rand(1, a); return [`${a} − ${b}`, a - b]; }
    const t = pick([2, 5, 10]), b = rand(1, 10); return [`${t} × ${b}`, t * b];
  }
  if (year === 3) {
    if (r < 0.3) { const a = rand(10, 90), b = rand(5, 60); return [`${a} + ${b}`, a + b]; }
    if (r < 0.5) { const a = rand(20, 99), b = rand(5, a); return [`${a} − ${b}`, a - b]; }
    const t = pick([2, 3, 4, 5, 10]), b = rand(1, 10);
    return r < 0.85 ? [`${t} × ${b}`, t * b] : [`${t * b} ÷ ${t}`, b];
  }
  // Year 4+
  if (r < 0.2) { const a = rand(100, 900), b = rand(10, 99); return [`${a} + ${b}`, a + b]; }
  if (r < 0.35) { const a = rand(100, 999), b = rand(10, 99); return [`${a} − ${b}`, a - b]; }
  const t = rand(2, 12), b = rand(2, 12);
  return r < 0.75 ? [`${t} × ${b}`, t * b] : [`${t * b} ÷ ${t}`, b];
}

export function mathsGame(root) {
  const year = me()?.year ?? 1;
  const TIME = 60;
  let score = 0, streak = 0, left = TIME, q, answer = "", timer, playing = false;
  root.innerHTML = `
    <section class="page game maths" style="--c:#4361ee">
      <a class="back" href="#/games">‹ Games</a>
      <div class="sky" id="sky">
        <div class="stars-bg"></div>
        <div class="rocket" id="rocket">🚀</div>
        <div class="hud"><span id="time">⏱ ${TIME}</span><span id="score">⭐ 0</span><span id="streak"></span></div>
      </div>
      <div class="card maths-card" id="play">
        <p class="sub center">Year ${year === 0 ? "R" : year} maths · 60 seconds</p>
        <button class="btn huge" data-start>Blast off! 🚀</button>
      </div>
    </section>`;
  const play = $("#play", root);
  const rocket = $("#rocket", root);
  const hud = (sel, v) => ($(sel, root).textContent = v);

  const newQ = () => { q = mathsQuestion(year); answer = ""; drawQ(); };
  const drawQ = () => {
    play.innerHTML = `
      <div class="sum">${q[0]} = <span class="ans ${answer ? "" : "empty"}">${answer || "?"}</span></div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "⌫", 0, "✓"].map((k) => `<button class="key ${k === "✓" ? "go" : ""}" data-k="${k}">${k}</button>`).join("")}</div>`;
    $$(".key", play).forEach((b) => (b.onpointerdown = (e) => { e.preventDefault(); press(String(b.dataset.k)); }));
  };
  const press = (k) => {
    if (!playing) return;
    if (k === "⌫") answer = answer.slice(0, -1);
    else if (k === "✓") return check();
    else if (answer.length < 4) answer += k;
    sound.tap();
    const a = $(".ans", play); a.textContent = answer || "?"; a.classList.toggle("empty", !answer);
    if (String(q[1]).length === answer.length && Number(answer) === q[1]) check();
  };
  const check = () => {
    if (!answer) return;
    if (Number(answer) === q[1]) {
      score++; streak++; sound.good();
      hud("#score", `⭐ ${score}`);
      hud("#streak", streak >= 3 ? `🔥 ${streak}` : "");
      rocket.style.setProperty("--h", Math.min(score * 4, 85) + "%");
      rocket.classList.remove("boost"); void rocket.offsetWidth; rocket.classList.add("boost");
      newQ();
    } else {
      streak = 0; sound.oops(); hud("#streak", "");
      shake($(".sum", play)); answer = ""; drawQ();
    }
  };
  const end = () => {
    playing = false; clearInterval(timer);
    const isBest = setBest("maths", score);
    const stars = Math.min(5, Math.floor(score / 5));
    if (stars) addStars(stars);
    play.innerHTML = `<p class="big-score">${score} right!</p>${isBest && score ? `<p class="center">🏆 New best!</p>` : ""}
      <button class="btn huge" data-start>Play again 🚀</button>`;
    $("[data-start]", play).onclick = start;
    celebrate({ emoji: "🚀", title: score >= 20 ? "To the stars!" : "Great flying!", msg: `You got ${score} right in 60 seconds.`, stars });
  };
  const start = () => {
    score = 0; streak = 0; left = TIME; playing = true;
    hud("#score", "⭐ 0"); hud("#streak", ""); hud("#time", `⏱ ${left}`);
    rocket.style.setProperty("--h", "0%");
    newQ();
    clearInterval(timer);
    timer = setInterval(() => {
      if (!document.body.contains(root) || !$("#time", root)) { clearInterval(timer); return; }
      left--; hud("#time", `⏱ ${left}`);
      if (left <= 0) end();
    }, 1000);
  };
  $("[data-start]", play).onclick = start;
  const onKey = (e) => {
    if (!document.body.contains(play)) return removeEventListener("keydown", onKey);
    if (/^[0-9]$/.test(e.key)) press(e.key);
    else if (e.key === "Backspace") press("⌫");
    else if (e.key === "Enter") press("✓");
  };
  addEventListener("keydown", onKey);
}

// ───────────────── Spelling Bee ─────────────────
const WORDS = {
  young: [
    ["cat", "The cat is asleep."], ["dog", "My dog can run fast."], ["sun", "The sun is hot."], ["red", "I have a red ball."],
    ["bed", "Time for bed."], ["fish", "A fish can swim."], ["frog", "The frog can jump."], ["jump", "I can jump high."],
    ["tree", "A bird is in the tree."], ["book", "I love this book."], ["play", "Let's play outside."], ["rain", "The rain is wet."],
    ["star", "Look at that star."], ["home", "We are going home."], ["like", "I like apples."], ["look", "Look at me!"],
    ["said", "Mum said yes."], ["they", "They are my friends."], ["was", "It was fun."], ["come", "Come with me."],
    ["have", "I have two hands."], ["some", "Can I have some?"], ["ship", "The ship is on the sea."], ["moon", "The moon is bright."],
    ["milk", "I drink milk."], ["duck", "The duck says quack."], ["shop", "We went to the shop."], ["hand", "Hold my hand."],
  ],
  old: [
    ["because", "I smiled because I was happy."], ["beautiful", "The garden is beautiful."], ["different", "Every snowflake is different."],
    ["friend", "She is my best friend."], ["believe", "I believe in you."], ["island", "Japan is made of islands."],
    ["through", "We walked through the forest."], ["thought", "I thought about it."], ["enough", "Is there enough for everyone?"],
    ["important", "Being kind is important."], ["favourite", "Blue is my favourite colour."], ["colour", "What colour is the sky?"],
    ["neighbour", "Our neighbour has a dog."], ["eight", "An octopus has eight arms."], ["separate", "Keep them separate."],
    ["ocean", "Whales live in the ocean."], ["knowledge", "Reading gives us knowledge."], ["library", "I borrowed a book from the library."],
    ["surprise", "It was a big surprise!"], ["minute", "Wait a minute."], ["special", "Today is a special day."],
    ["answer", "Do you know the answer?"], ["question", "Can I ask a question?"], ["height", "What is your height?"],
    ["heart", "Love fills my heart."], ["learn", "I love to learn."], ["guard", "The dog will guard the house."],
    ["patience", "Patience is a virtue."], ["courage", "The lion has courage."], ["honesty", "Honesty is the best policy."],
  ],
};

export function spellGame(root) {
  const young = isYoung();
  const list = shuffle(WORDS[young ? "young" : "old"]).slice(0, 8);
  let i = 0, score = 0, built = [], tries = 0;
  root.innerHTML = `
    <section class="page game spell" style="--c:#f9a826">
      <a class="back" href="#/games">‹ Games</a>
      <header class="page-head"><h1>🐝 Spelling Bee</h1><p class="sub" id="prog"></p></header>
      <div class="card spell-card" id="play"></div>
    </section>`;
  const play = $("#play", root);
  const say = (w, s) => speak(`${w}. ${s} ${w}.`, { rate: 0.8 });

  const round = () => {
    if (i >= list.length) return finish();
    $("#prog", root).textContent = `Word ${i + 1} of ${list.length} · ⭐ ${score}`;
    const [word, sentence] = list[i];
    built = []; tries = 0;
    const extra = young ? 0 : 3;
    const letters = shuffle([...word, ...Array.from({ length: extra }, () => "aeioustrnl"[rand(0, 9)])]);
    play.innerHTML = `
      ${canSpeak ? `<button class="btn huge" data-say>🔊 Hear the word</button>` : ""}
      <div class="look" id="look"></div>
      <div class="slots">${[...word].map(() => `<span class="slot"></span>`).join("")}</div>
      <div class="tiles">${letters.map((l, k) => `<button class="tile" data-k="${k}">${l}</button>`).join("")}</div>
      <div class="row center"><button class="btn ghost small" data-undo>⌫ Undo</button>
      ${canSpeak ? `<button class="btn ghost small" data-showme>👀 Show me</button>` : ""}</div>`;
    const look = $("#look", play);
    // Look, cover, spell: younger players (or iPads without a voice) see the word first.
    if (young || !canSpeak) {
      look.textContent = word;
      setTimeout(() => { if (look.isConnected) look.textContent = ""; }, 2500);
    }
    const sayBtn = $("[data-say]", play);
    if (sayBtn) { sayBtn.onclick = () => say(word, sentence); setTimeout(() => say(word, sentence), 300); }
    const show = $("[data-showme]", play);
    if (show) show.onclick = () => { look.textContent = word; look.classList.remove("hidden"); tries++; setTimeout(() => (look.textContent = ""), 1500); };
    const slots = $$(".slot", play);
    const draw = () => slots.forEach((s, k) => { s.textContent = built[k]?.l || ""; s.classList.toggle("filled", !!built[k]); });
    $$(".tile", play).forEach((t) => (t.onclick = () => {
      if (built.length >= word.length) return;
      sound.pop(); built.push({ l: t.textContent, el: t }); t.disabled = true; draw();
      if (built.length === word.length) {
        const guess = built.map((b) => b.l).join("");
        if (guess === word) {
          sound.good(); score += tries ? 0 : 1; slots.forEach((s) => s.classList.add("right"));
          setTimeout(() => { i++; round(); }, 900);
        } else {
          sound.oops(); tries++; shake($(".slots", play));
          setTimeout(() => { built.forEach((b) => (b.el.disabled = false)); built = []; draw(); }, 700);
        }
      }
    }));
    $("[data-undo]", play).onclick = () => { const b = built.pop(); if (b) { b.el.disabled = false; draw(); } };
  };
  const finish = () => {
    setBest("spell", score);
    const stars = Math.ceil(score / 2);
    if (stars) addStars(stars);
    play.innerHTML = `<p class="big-score">${score} / ${list.length}</p><p class="center">first-try words</p><button class="btn huge" data-again>Play again 🐝</button>`;
    $("[data-again]", play).onclick = () => spellGame(root);
    celebrate({ emoji: "🐝", title: "Bee-autiful spelling!", msg: `You spelled ${score} words on the first try.`, stars });
  };
  round();
}

// ───────────────── Memory Match ─────────────────
const FACES = ["🦖", "🐙", "🦘", "🐝", "🌈", "🚀", "🌋", "🌙", "🍉", "🦄", "🐢", "🦁", "🌹", "⭐", "🍦", "🐧"];

export function matchGame(root) {
  const pairs = isYoung() ? 6 : 10;
  const cards = shuffle(shuffle(FACES).slice(0, pairs).flatMap((f) => [f, f]));
  let open = [], found = 0, moves = 0, lock = false;
  root.innerHTML = `
    <section class="page game" style="--c:#f72585">
      <a class="back" href="#/games">‹ Games</a>
      <header class="page-head"><h1>🃏 Memory Match</h1><p class="sub" id="moves">Moves: 0</p></header>
      <div class="match-grid ${pairs > 6 ? "many" : ""}">
        ${cards.map((f, k) => `<button class="mcard" data-k="${k}"><span class="front">${f}</span><span class="backside">?</span></button>`).join("")}
      </div>
    </section>`;
  $$(".mcard", root).forEach((c) => (c.onclick = () => {
    if (lock || c.classList.contains("flip")) return;
    sound.tap(); c.classList.add("flip"); open.push(c);
    if (open.length === 2) {
      moves++; $("#moves", root).textContent = `Moves: ${moves}`;
      const [a, b] = open;
      if (cards[a.dataset.k] === cards[b.dataset.k]) {
        sound.good(); a.classList.add("found"); b.classList.add("found"); open = []; found++;
        if (found === pairs) {
          const stars = moves <= pairs * 1.6 ? 3 : moves <= pairs * 2.4 ? 2 : 1;
          addStars(stars); setBest("match", Math.max(0, 100 - moves));
          setTimeout(() => celebrate({ emoji: "🃏", title: "All pairs found!", msg: `You did it in ${moves} moves.`, stars, next: { label: "Play again", go: () => matchGame(root) } }), 500);
        }
      } else {
        lock = true;
        setTimeout(() => { a.classList.remove("flip"); b.classList.remove("flip"); open = []; lock = false; }, 900);
      }
    }
  }));
}

// ───────────────── Quality Quest ─────────────────
// Little stories: which spiritual quality is the child showing?
const STORIES = [
  ["Sara shares her lunch with a new girl who forgot hers.", "Generosity"],
  ["Tom broke a cup and told his dad straight away.", "Truthfulness"],
  ["Ali waits calmly in the long line without complaining.", "Patience"],
  ["Mia lets her little brother have the first turn on the swing.", "Selflessness"],
  ["Leo says thank you to God for his family every night.", "Thankfulness"],
  ["Zara's friend said something unkind, but Zara forgives her.", "Forgiveness"],
  ["Noah stands up for a boy who is being teased.", "Courage"],
  ["Ava found a wallet and gave it back to the owner.", "Trustworthiness"],
  ["Sam gently helps a hurt bird and gives it water.", "Compassion"],
  ["Lily didn't win the race but is happy for her friend who did.", "Contentment"],
  ["Ben makes sure every child gets a fair share of the cake.", "Justice"],
  ["Ella smiles and plays with the child who is sitting alone.", "Kindness"],
  ["Even when it rains on her birthday, Rosa says 'tomorrow will be sunny!'", "Hopefulness"],
  ["Omar is the best reader in class but never shows off.", "Humility"],
  ["Every week Maya keeps going to children's class, even when it's hard.", "Steadfastness"],
];
const QUALITY_EMOJI = { Generosity: "🎁", Truthfulness: "🪞", Patience: "🐢", Selflessness: "🤝", Thankfulness: "🙏", Forgiveness: "🕊️", Courage: "🦁", Trustworthiness: "🔐", Compassion: "🐾", Contentment: "😌", Justice: "⚖️", Kindness: "🤗", Hopefulness: "🌅", Humility: "🌱", Steadfastness: "🏔️" };

export function qualityGame(root) {
  const rounds = shuffle(STORIES).slice(0, 6);
  let i = 0, score = 0;
  root.innerHTML = `
    <section class="page game" style="--c:#06a77d">
      <a class="back" href="#/games">‹ Games</a>
      <header class="page-head"><h1>🗺️ Quality Quest</h1><p class="sub" id="prog"></p></header>
      <div class="card" id="play"></div>
    </section>`;
  const play = $("#play", root);
  const step = () => {
    if (i >= rounds.length) {
      setBest("quality", score);
      const stars = score >= 6 ? 3 : score >= 4 ? 2 : 1;
      addStars(stars);
      play.innerHTML = `<p class="big-score">${score} / ${rounds.length}</p><button class="btn huge" data-again>Play again</button>`;
      $("[data-again]", play).onclick = () => qualityGame(root);
      celebrate({ emoji: "🗺️", title: "Quest complete!", msg: "You can spot good qualities everywhere!", stars });
      return;
    }
    const [story, answer] = rounds[i];
    const options = shuffle([answer, ...shuffle(Object.keys(QUALITY_EMOJI).filter((q) => q !== answer)).slice(0, 2)]);
    $("#prog", root).textContent = `Story ${i + 1} of ${rounds.length} · ⭐ ${score}`;
    play.innerHTML = `<p class="story">${esc(story)}</p>
      ${canSpeak ? `<button class="btn ghost small" data-read>🔊 Read it</button>` : ""}
      <p class="q">Which quality is this?</p>
      <div class="answers big">${options.map((o) => `<button class="answer" data-o="${o}"><span>${QUALITY_EMOJI[o]}</span> ${o}</button>`).join("")}</div>`;
    const r = $("[data-read]", play);
    if (r) r.onclick = () => speak(story);
    $$(".answer", play).forEach((b) => (b.onclick = () => {
      const ok = b.dataset.o === answer;
      $$(".answer", play).forEach((x) => { x.disabled = true; if (x.dataset.o === answer) x.classList.add("right"); });
      if (ok) { score++; sound.good(); } else { sound.oops(); b.classList.add("wrong"); shake(b); }
      setTimeout(() => { i++; step(); }, ok ? 800 : 1500);
    }));
  };
  step();
}
