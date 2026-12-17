// Little delights: sounds, confetti, read-aloud.

let ctx;
function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, start, dur, type = "sine", vol = 0.18) {
  const a = audio();
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, a.currentTime + start);
  g.gain.linearRampToValueAtTime(vol, a.currentTime + start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + start + dur);
  o.connect(g).connect(a.destination);
  o.start(a.currentTime + start); o.stop(a.currentTime + start + dur + 0.05);
}
export const sound = {
  tap() { try { tone(660, 0, 0.08, "triangle", 0.08); } catch {} },
  good() { try { tone(784, 0, 0.12); tone(1047, 0.09, 0.18); } catch {} },
  oops() { try { tone(220, 0, 0.18, "triangle", 0.12); tone(180, 0.12, 0.2, "triangle", 0.1); } catch {} },
  win() { try { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.09, 0.3)); } catch {} },
  pop() { try { tone(400 + Math.random() * 500, 0, 0.07, "sine", 0.1); } catch {} },
};

// Confetti burst over the whole screen.
export function confetti(count = 120) {
  const c = document.createElement("canvas");
  c.className = "confetti";
  document.body.appendChild(c);
  const dpr = window.devicePixelRatio || 1;
  c.width = innerWidth * dpr; c.height = innerHeight * dpr;
  const g = c.getContext("2d"); g.scale(dpr, dpr);
  const colours = ["#ff595e", "#ffca3a", "#8ac926", "#1982c4", "#6a4c93", "#ff99c8", "#00bbf9"];
  const bits = Array.from({ length: count }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 200, y: innerHeight / 2.5,
    vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 16 - 4,
    r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.4,
    w: 6 + Math.random() * 8, h: 4 + Math.random() * 6,
    col: colours[(Math.random() * colours.length) | 0],
  }));
  let frame = 0;
  (function tick() {
    g.clearRect(0, 0, innerWidth, innerHeight);
    bits.forEach((b) => {
      b.vy += 0.45; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.r += b.vr;
      g.save(); g.translate(b.x, b.y); g.rotate(b.r);
      g.fillStyle = b.col; g.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); g.restore();
    });
    if (++frame < 150) requestAnimationFrame(tick); else c.remove();
  })();
}

// Read aloud with word highlighting. onWord(i) is called as each word is spoken.
let voice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices();
  voice = vs.find((v) => /en-AU/i.test(v.lang) && /karen|lee|catherine/i.test(v.name))
    || vs.find((v) => /en-AU/i.test(v.lang))
    || vs.find((v) => /en-GB/i.test(v.lang))
    || vs.find((v) => /^en/i.test(v.lang)) || null;
}
if ("speechSynthesis" in window) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}
export const canSpeak = "speechSynthesis" in window;

// Smooth out names the speech engine mangles.
function sayable(text) {
  return text
    .replace(/Bahá'u'lláh/g, "Baha-oolah")
    .replace(/'Abdu'l-Bahá/g, "Abdul-Baha")
    .replace(/Báb/g, "Baab")
    .replace(/…/g, ".");
}

export function speak(text, { rate = 0.85, onWord, onEnd } = {}) {
  if (!canSpeak) { onEnd?.(); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(sayable(text));
  if (voice) u.voice = voice;
  u.lang = voice?.lang || "en-AU";
  u.rate = rate; u.pitch = 1.05;
  if (onWord) {
    // Map character offsets in the spoken text back to word indexes.
    const spoken = sayable(text);
    const starts = []; spoken.replace(/\S+/g, (_m, i) => starts.push(i));
    u.onboundary = (e) => {
      if (e.name && e.name !== "word") return;
      let idx = 0; while (idx + 1 < starts.length && starts[idx + 1] <= e.charIndex) idx++;
      onWord(idx);
    };
  }
  u.onend = () => onEnd?.();
  u.onerror = () => onEnd?.();
  speechSynthesis.speak(u);
}
export function stopSpeaking() { if (canSpeak) speechSynthesis.cancel(); }
