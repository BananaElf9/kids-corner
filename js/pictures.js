// Colouring-in pages. Every shape with class "f" can be tapped to fill it.
// Shapes are drawn back-to-front; all are closed so they fill cleanly.

const S = 'class="f" fill="#fff"';

function petals(cx, cy, n, r, w, h, extra = "") {
  return Array.from({ length: n }, (_, i) =>
    `<ellipse ${S} cx="${cx}" cy="${cy - r}" rx="${w}" ry="${h}" transform="rotate(${(360 / n) * i} ${cx} ${cy})" ${extra}/>`).join("");
}

export const PICTURES = [
  {
    id: "rose", title: "Rose of Love", emoji: "🌹",
    svg: `<rect ${S} x="0" y="0" width="400" height="400"/>
      <path ${S} d="M195 210 C190 270 205 320 198 395 L210 395 C214 320 202 270 207 210 Z"/>
      <path ${S} d="M200 300 C150 280 120 300 105 330 C150 335 180 325 200 305 Z"/>
      <path ${S} d="M204 260 C250 230 285 245 300 270 C260 285 225 280 204 265 Z"/>
      ${petals(200, 150, 8, 42, 34, 46)}
      ${petals(200, 150, 6, 22, 22, 30)}
      <circle ${S} cx="200" cy="150" r="20"/>
      <circle ${S} cx="60" cy="60" r="28"/>
      <path ${S} d="M310 80 l14 28 30 4 -22 21 6 30 -28 -15 -28 15 6 -30 -22 -21 30 -4 z"/>`,
  },
  {
    id: "lamp", title: "Shining Lamp", emoji: "🪔",
    svg: `<rect ${S} x="0" y="0" width="400" height="400"/>
      ${Array.from({ length: 12 }, (_, i) => `<polygon ${S} points="200,150 ${200 + 170 * Math.cos((i * 30 - 5) * Math.PI / 180)},${150 + 170 * Math.sin((i * 30 - 5) * Math.PI / 180)} ${200 + 170 * Math.cos((i * 30 + 5) * Math.PI / 180)},${150 + 170 * Math.sin((i * 30 + 5) * Math.PI / 180)}"/>`).join("")}
      <circle ${S} cx="200" cy="150" r="70"/>
      <path ${S} d="M200 85 C175 120 175 160 200 180 C225 160 225 120 200 85 Z"/>
      <path ${S} d="M200 120 C190 140 190 160 200 172 C210 160 210 140 200 120 Z"/>
      <path ${S} d="M80 230 C110 300 290 300 320 230 Z"/>
      <path ${S} d="M320 235 C360 220 370 250 345 265 L320 258 Z"/>
      <path ${S} d="M90 232 L60 215 L70 240 Z"/>
      <rect ${S} x="160" y="280" width="80" height="30" rx="8"/>
      <rect ${S} x="120" y="310" width="160" height="30" rx="10"/>`,
  },
  {
    id: "seedling", title: "Tender Seedling", emoji: "🌱",
    svg: `<rect ${S} x="0" y="0" width="400" height="260"/>
      <rect ${S} x="0" y="260" width="400" height="140"/>
      <circle ${S} cx="330" cy="70" r="40"/>
      ${Array.from({ length: 8 }, (_, i) => `<rect ${S} x="326" y="0" width="8" height="22" transform="rotate(${i * 45} 330 70) translate(0 -2)"/>`).join("")}
      <path ${S} d="M60 90 C60 70 90 65 100 80 C110 60 145 65 145 90 C160 90 160 115 140 115 L70 115 C50 115 45 92 60 90 Z"/>
      <path ${S} d="M195 300 C192 240 198 200 196 170 L206 170 C208 200 204 240 207 300 Z"/>
      <path ${S} d="M200 200 C160 200 130 175 125 145 C165 145 195 170 200 200 Z"/>
      <path ${S} d="M202 180 C240 175 270 145 270 115 C230 120 205 150 202 180 Z"/>
      <path ${S} d="M140 290 L260 290 L245 380 L155 380 Z"/>
      <rect ${S} x="130" y="275" width="140" height="25" rx="6"/>
      <ellipse ${S} cx="80" cy="330" rx="22" ry="12"/>
      <ellipse ${S} cx="330" cy="345" rx="26" ry="13"/>`,
  },
  {
    id: "dino", title: "Happy Dinosaur", emoji: "🦕",
    svg: `<rect ${S} x="0" y="0" width="400" height="300"/>
      <rect ${S} x="0" y="300" width="400" height="100"/>
      ${[0, 1, 2, 3, 4].map((i) => `<polygon ${S} points="${130 + i * 32},${185 - (i === 2 ? 10 : 0)} ${146 + i * 32},${140 - (i === 2 ? 12 : 0)} ${162 + i * 32},${185 - (i === 2 ? 10 : 0)}"/>`).join("")}
      <path ${S} d="M100 230 C60 230 30 250 20 270 C60 265 90 262 110 258 Z"/>
      <ellipse ${S} cx="200" cy="240" rx="110" ry="65"/>
      <path ${S} d="M280 210 C300 160 300 120 310 100 L340 110 C330 140 320 180 300 230 Z"/>
      <ellipse ${S} cx="330" cy="95" rx="40" ry="28"/>
      <circle ${S} cx="340" cy="88" r="7"/>
      <rect ${S} x="130" y="280" width="30" height="50" rx="10"/>
      <rect ${S} x="175" y="285" width="30" height="50" rx="10"/>
      <rect ${S} x="225" y="285" width="30" height="50" rx="10"/>
      <rect ${S} x="265" y="278" width="30" height="50" rx="10"/>
      <circle ${S} cx="170" cy="230" r="14"/>
      <circle ${S} cx="225" cy="250" r="10"/>
      <circle ${S} cx="200" cy="215" r="8"/>
      <circle ${S} cx="60" cy="60" r="30"/>`,
  },
  {
    id: "ocean", title: "Under the Sea", emoji: "🐠",
    svg: `<rect ${S} x="0" y="0" width="400" height="400"/>
      <path ${S} d="M0 340 C60 320 120 350 200 335 C280 320 340 350 400 330 L400 400 L0 400 Z"/>
      <path ${S} d="M40 340 C30 300 55 280 40 240 C60 270 55 300 60 340 Z"/>
      <path ${S} d="M340 340 C330 290 360 270 345 220 C370 260 365 300 365 340 Z"/>
      <path ${S} d="M90 170 C130 110 230 110 260 170 C230 230 130 230 90 170 Z"/>
      <path ${S} d="M255 170 L320 120 L310 170 L320 220 Z"/>
      <path ${S} d="M160 128 C175 100 205 100 215 125 Z"/>
      <path ${S} d="M150 140 C160 160 160 185 150 205 C140 185 140 160 150 140 Z"/>
      <path ${S} d="M195 135 C205 160 205 185 195 210 C185 185 185 160 195 135 Z"/>
      <circle ${S} cx="120" cy="160" r="10"/>
      <circle ${S} cx="60" cy="90" r="14"/><circle ${S} cx="85" cy="55" r="9"/><circle ${S} cx="70" cy="25" r="6"/>
      <path ${S} d="M250 290 L265 255 L280 290 L310 300 L280 310 L265 345 L250 310 L220 300 Z"/>
      <ellipse ${S} cx="150" cy="330" rx="30" ry="14"/>`,
  },
  {
    id: "rocket", title: "Space Rocket", emoji: "🚀",
    svg: `<rect ${S} x="0" y="0" width="400" height="400"/>
      <circle ${S} cx="80" cy="80" r="45"/>
      <ellipse ${S} cx="80" cy="80" rx="75" ry="14" transform="rotate(-20 80 80)"/>
      <circle ${S} cx="330" cy="320" r="40"/>
      <circle ${S} cx="315" cy="305" r="9"/><circle ${S} cx="345" cy="330" r="12"/>
      <path ${S} d="M200 40 C250 90 255 190 240 280 L160 280 C145 190 150 90 200 40 Z"/>
      <circle ${S} cx="200" cy="150" r="26"/>
      <circle ${S} cx="200" cy="150" r="16"/>
      <path ${S} d="M160 220 L115 290 L160 280 Z"/>
      <path ${S} d="M240 220 L285 290 L240 280 Z"/>
      <rect ${S} x="170" y="280" width="60" height="18"/>
      <path ${S} d="M172 298 C175 340 190 365 200 385 C210 365 225 340 228 298 Z"/>
      <path ${S} d="M185 298 C188 325 195 340 200 352 C205 340 212 325 215 298 Z"/>
      ${[[320, 70], [360, 150], [40, 250], [100, 350], [300, 200]].map(([x, y]) => `<path ${S} d="M${x} ${y - 12} l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1 z"/>`).join("")}`,
  },
  {
    id: "house", title: "Home & Rainbow", emoji: "🏡",
    svg: `<rect ${S} x="0" y="0" width="400" height="400"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => `<path ${S} d="M${30 + i * 14} 230 A${170 - i * 14} ${170 - i * 14} 0 0 1 ${370 - i * 14} 230 L${356 - i * 14} 230 A${156 - i * 14} ${156 - i * 14} 0 0 0 ${44 + i * 14} 230 Z"/>`).join("")}
      <path ${S} d="M0 300 C100 270 300 270 400 300 L400 400 L0 400 Z"/>
      <rect ${S} x="130" y="210" width="140" height="120"/>
      <polygon ${S} points="115,215 200,140 285,215"/>
      <rect ${S} x="182" y="260" width="36" height="70" rx="4"/>
      <rect ${S} x="145" y="230" width="28" height="28"/>
      <rect ${S} x="227" y="230" width="28" height="28"/>
      <rect ${S} x="240" y="160" width="20" height="35"/>
      <circle ${S} cx="60" cy="340" r="14"/><circle ${S} cx="340" cy="350" r="14"/>
      ${petals(60, 340, 6, 18, 9, 12)}${petals(340, 350, 6, 18, 9, 12)}`,
  },
  {
    id: "butterfly", title: "Butterfly", emoji: "🦋",
    svg: `<rect ${S} x="0" y="0" width="400" height="400"/>
      <path ${S} d="M195 190 C120 70 30 90 50 170 C60 210 130 215 195 200 Z"/>
      <path ${S} d="M205 190 C280 70 370 90 350 170 C340 210 270 215 205 200 Z"/>
      <path ${S} d="M195 205 C120 220 70 280 110 320 C150 350 185 280 195 215 Z"/>
      <path ${S} d="M205 205 C280 220 330 280 290 320 C250 350 215 280 205 215 Z"/>
      <circle ${S} cx="120" cy="150" r="25"/><circle ${S} cx="280" cy="150" r="25"/>
      <circle ${S} cx="130" cy="285" r="16"/><circle ${S} cx="270" cy="285" r="16"/>
      <ellipse ${S} cx="200" cy="230" rx="12" ry="80"/>
      <circle ${S} cx="200" cy="140" r="16"/>
      <path ${S} d="M196 126 C185 100 170 90 160 85 L163 81 C176 88 190 98 200 124 Z"/>
      <path ${S} d="M204 126 C215 100 230 90 240 85 L237 81 C224 88 210 98 200 124 Z"/>`,
  },
  {
    id: "garden", title: "Terraced Garden", emoji: "⛰️",
    svg: `<rect ${S} x="0" y="0" width="400" height="400"/>
      <circle ${S} cx="330" cy="70" r="35"/>
      ${[0, 1, 2, 3, 4].map((i) => `<path ${S} d="M${20 + i * 30} ${380 - i * 45} L${380 - i * 30} ${380 - i * 45} L${370 - i * 30} ${345 - i * 45} L${30 + i * 30} ${345 - i * 45} Z"/>`).join("")}
      <rect ${S} x="160" y="125" width="80" height="45"/>
      <path ${S} d="M165 125 C165 70 235 70 235 125 Z"/>
      <rect ${S} x="196" y="55" width="8" height="18"/>
      ${[0, 1, 2, 3].map((i) => `<rect ${S} x="${168 + i * 19}" y="135" width="10" height="35"/>`).join("")}
      ${[[60, 330], [340, 330], [95, 285], [305, 285], [125, 240], [275, 240]].map(([x, y]) => `<path ${S} d="M${x} ${y - 40} C${x - 12} ${y - 15} ${x - 10} ${y} ${x} ${y} C${x + 10} ${y} ${x + 12} ${y - 15} ${x} ${y - 40} Z"/>`).join("")}`,
  },
  {
    id: "mandala", title: "Pattern Flower", emoji: "🌸",
    svg: `<rect ${S} x="0" y="0" width="400" height="400"/>
      <circle ${S} cx="200" cy="200" r="185"/>
      ${petals(200, 200, 16, 140, 22, 40)}
      <circle ${S} cx="200" cy="200" r="120"/>
      ${petals(200, 200, 12, 88, 26, 34)}
      <circle ${S} cx="200" cy="200" r="60"/>
      ${petals(200, 200, 8, 38, 14, 20)}
      <circle ${S} cx="200" cy="200" r="18"/>`,
  },
];

export const picture = (id) => PICTURES.find((p) => p.id === id);
