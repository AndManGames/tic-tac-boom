const paths = [
  "M4 5l6 3 3-6 2 6 7-3-4 7 4 5-7-1-3 6-2-6-8 2 5-6z",
  "M12 2l9 4v6q-1 6-9 10-8-4-9-10V6z M8 12l3 3 5-6",
  "M3 7h17l-5-5m6 15H4l5 5",
  "M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3m-6 16 3-3 3 3",
  "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6m9-7v8m-4-4h8",
  "M9 3H3v18h6l4-7-5-3 5-8h8v18h-7",
  "M3 4v9a9 9 0 0 0 18 0V4h-6v9a3 3 0 0 1-6 0V4zM3 9h6m6 0h6",
  "M21 10a9 9 0 1 0-2 8 M21 4v6h-6 M9 9h6v6H9z",
  "M4 21V10a8 8 0 1 1 16 0v11l-4-3-4 3-4-3z M9 10v2m6-2v2",
  "M15 3a6 6 0 0 0-6 8l-7 7 4 4 7-7a6 6 0 0 0 8-7l-4 4-5-5z",
  "M11 2 2 13h6l-2 9 9-12H9zM20 3l-5 6m6 1-8 11",
  "M12 10a2 2 0 1 0 .1 0M9 10 4 7l4-4 3 6m4 1 5-3-4-4-3 6m-2 6-3 6h8l-3-6",
  "M5 7h14v14H5zM12 7V3h3M8 12v3m8-3v3m-6 3h4M2 12v4m20-4v4",
  "M9 21H2v-3q1-5 7-5t7 5v3z M9 3a4 4 0 1 0 .1 0M16 4q6 4 0 8m2 2q5 1 4 7h-3",
  "M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1zM12 6v15",
  "M3 6h5m4 0h9M3 18h10m4 0h4M10 3v6m5 6v6M3 12h12m4 0h2m-4-3v6",
  "M7 4v16M17 4v16",
  "M9 5l7 7-7 7",
  "M6 6l12 12M6 18 18 6",
  "M8 11l8-5M8 13l8 5M8 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
];
export const icon = (i: number) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[i]}"/></svg>`;
export const logo = `<svg class="logo" role="img" aria-label="Tic Tac Boom" viewBox="0 0 600 345">
<defs><linearGradient id="hot" x2="0" y2="1"><stop stop-color="#fff9ac"/><stop offset=".38" stop-color="#ffcd30"/><stop offset="1" stop-color="#ff691c"/></linearGradient><linearGradient id="ice" x2="0" y2="1"><stop stop-color="white"/><stop offset=".6" stop-color="#ecfaff"/><stop offset="1" stop-color="#95b5ec"/></linearGradient><radialGradient id="shell" cx="35%" cy="25%" r="70%"><stop stop-color="#414568"/><stop offset=".7" stop-color="#141833"/><stop offset="1" stop-color="#050518"/></radialGradient></defs>
<path fill="#ff5e19" d="M98 260 4 214l129 7L42 89l122 75-16-48 65 34-25-103 107 99L447 61l-38 96L562 85l-82 109 116-20-105 74 75 55-171-25-96 67-99-55-148 45z"/><path fill="#ffce29" d="M87 129l153 91-25-117 83 77 121-92-51 119 134-77-68 113 113-49-91 74-139-1-20 65-42-66-161 35 64-58z"/>
<g stroke="#08091a" stroke-width="6"><path stroke="#ff9921" stroke-width="9" fill="none" d="M321 65q3-66 46-37t43 5"/><path fill="#464760" d="m300 56 7-23 42 13-7 25z"/><circle cx="300" cy="124" r="75" fill="url(#shell)"/></g><path fill="none" stroke="#9ceaff" stroke-width="5" stroke-linecap="round" d="M237 111q4-33 42-49"/><path fill="#21eeff" d="M250 88l43 20q-36 21-43-20"/><path fill="#ff379c" d="M350 88l-43 20q36 21 43-20"/>
<path class="spark" fill="#ffeb62" d="m410 24 15-24-5 22 33-10-25 18 27 9-34-1 6 23-16-21-19 15 11-22-21-13 22 5-5-23z"/>
<g transform="translate(302 0) rotate(-5 0 210) skewX(-10)" stroke-linejoin="round" font-family="Orbitron" font-weight="900" text-anchor="middle" paint-order="stroke">
${[0, 1, 2].map((n) => `<g transform="translate(0 ${[13, 7, 0][n]})" stroke="${["#08091c", "#93351c", "#08091c"][n]}" stroke-width="${[23, 13, 12][n]}"><text x="31" y="200" font-size="87" textLength="393" lengthAdjust="spacingAndGlyphs" fill="url(#ice)">TIC TAC</text><text x="52" y="299" font-size="121" textLength="483" lengthAdjust="spacingAndGlyphs" fill="url(#hot)">BOOM</text></g>`).join("")}</g></svg>`;
export function sky() {
  let seed = 71;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return `<svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 1400 900">${Array.from(
    { length: 320 },
    () => {
      const x = r() * 1400,
        y = r() * 900;
      return `<circle cx="${x}" cy="${y}" r="${r() * 1.7}" opacity="${r() * 0.8}" fill="${r() < 0.4 ? "white" : x < 700 ? "cyan" : "#ff54cc"}"/>`;
    },
  ).join("")}${Array.from({ length: 110 }, () => {
    const a = r() * 6.28,
      x = Math.cos(a),
      y = Math.sin(a),
      s = 300 + r() * 550;
    return `<path d="M${700 + x * s} ${420 + y * s * 0.77}l${x * 200} ${y * 154}v${r() * 6}z" opacity="${r() * 0.24}" fill="${x < 0 ? "#29dfff" : "#ff2b96"}"/>`;
  }).join(
    "",
  )}</svg><div class="grid"></div><div class="float cross"></div><div class="float ring"></div>`;
}
