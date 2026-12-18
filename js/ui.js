import { confetti, sound } from "./fx.js";
import { me } from "./store.js";

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
export const rand = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
export const pick = (arr) => arr[(Math.random() * arr.length) | 0];

// Setting the hash we're already on fires no event, so ask for a redraw ourselves.
export function go(hash) {
  if (location.hash === hash) dispatchEvent(new HashChangeEvent("hashchange"));
  else location.hash = hash;
}

// Big friendly celebration card.
export function celebrate({ title = "Amazing!", msg = "", stars = 0, emoji = "🎉", next } = {}) {
  sound.win(); confetti();
  const el = document.createElement("div");
  el.className = "modal-back";
  el.innerHTML = `
    <div class="modal pop-in">
      <div class="modal-emoji bounce">${emoji}</div>
      <h2>${esc(title)}</h2>
      ${msg ? `<p>${esc(msg)}</p>` : ""}
      ${stars > 0 ? `<div class="earned">+${stars} ⭐</div>` : ""}
      <div class="row center">
        ${next ? `<button class="btn big" data-next>${esc(next.label)}</button>` : ""}
        <button class="btn big ${next ? "ghost" : ""}" data-close>${next ? "Stay here" : "Yay!"}</button>
      </div>
    </div>`;
  document.body.appendChild(el);
  const close = () => el.remove();
  el.querySelector("[data-close]").onclick = close;
  const n = el.querySelector("[data-next]");
  if (n) n.onclick = () => { close(); next.go(); };
}

export function toast(text) {
  const t = document.createElement("div");
  t.className = "toast";
  t.textContent = text;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add("show"), 10);
  setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 400); }, 2200);
}

export function shake(el) {
  el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake");
}

export const greeting = () => {
  const h = new Date().getHours();
  const name = me()?.name || "friend";
  if (h < 12) return `Good morning, ${name}!`;
  if (h < 17) return `Good afternoon, ${name}!`;
  return `Good evening, ${name}!`;
};
