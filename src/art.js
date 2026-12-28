import { CanvasTexture, SRGBColorSpace, RepeatWrapping } from "three";
import art from "./art.json";

export const FONT = '"Shantell Sans", sans-serif';

export const sites = [
  {
    id: "vrcmods", play: "Start browsing", url: "https://vrcmods.com", name: "vrcmods.com", title: "VRCMods",
    text: "Thousands of free VRChat avatars, models and Unity assets.",
    dark: "#04110f", light: "#4dd0c4", loading: ["Waking up avatars", "Counting polygons", "Asking for the way", "Compiling shaders"],
  },
  {
    id: "crateyard", play: "Start creating", url: "https://crateyard.com", name: "crateyard.com", title: "Crateyard",
    text: "Make VRChat avatars and 3D assets right in your browser.",
    dark: "#150d16", light: "#ffb454", loading: ["Watering the sprout", "Opening crates", "Rigging the jelly", "Sanding splinters"],
  },
  {
    id: "sbox", play: "Open the tools", url: "https://sbox.cool", name: "sbox.cool", title: "sbox.cool",
    text: "Free model, material and terrain tools for s&box developers.",
    dark: "#0b0615", light: "#a855f7", loading: ["Raising mountains", "Flexing the thumb", "Importing models", "Baking materials"],
  },
  {
    id: "buglab", play: "Start playing", url: "https://buglabgames.com", name: "buglabgames.com", title: "BugLab Games",
    text: "Free, quirky games for s&box. Making games, not bugs.",
    dark: "#0c2413", light: "#58c66b", loading: ["Stacking frogs", "Hiding bugs", "Labelling jars", "Ribbiting"],
  },
];

export function canvas(width, height, draw) {
  const element = document.createElement("canvas");
  element.width = width;
  element.height = height;
  draw?.(element.getContext("2d"), width, height);
  return element;
}

export function texture(source) {
  const map = new CanvasTexture(source);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

const LOGO_STYLE = `svg{--line:#14161b;--teal:#3fd6c0;--jelly:#46dba2;--wood:#d98d45;--skin:#e29a66;--frog:#63b857;fill:none;stroke:var(--line);stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
.logo .fill{stroke:none;transform:translate(5px,4px)}.dot{fill:var(--line);stroke:none}.white{fill:#fff}.thin{stroke-width:2.5}`;
let fontFace = "";

export async function loadFont() {
  const [file] = await Promise.all([
    fetch("/shantell-sans.woff2").then((response) => response.blob()),
    document.fonts.load(`800 40px ${FONT}`),
  ]);
  const data = await new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
  fontFace = `@font-face{font-family:S;src:url(${data});font-weight:400 800}`;
}

// Draws an SVG into a canvas. The font is embedded because SVG images cannot reach page fonts.
export async function svgCanvas(viewBox, width, height, body, fit = "xMidYMid meet") {
  const image = new Image();
  image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width}" height="${height}" preserveAspectRatio="${fit}"><style>${fontFace}text{font-family:S;font-weight:800;stroke:none;text-anchor:middle}${LOGO_STYLE}</style>${body}</svg>`);
  await image.decode();
  return canvas(width, height, (context) => context.drawImage(image, 0, 0, width, height));
}

const range = (count, make) => Array.from({ length: count }, (_, i) => make(i)).join("");
// Deterministic scatter, so covers look the same on every visit.
const scatter = (i, spread, seed = 1) => ((Math.sin(i * 127.1 + seed * 311.7) * 43758.5453) % 1 + 1) % 1 * spread;

const glow = (id, color, x, y, r) =>
  `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
const fade = (id, ...stops) =>
  `<linearGradient id="${id}" x2="0" y2="1">${stops.map(([at, color]) => `<stop offset="${at}" stop-color="${color}"/>`).join("")}</linearGradient>`;

const scenes = {
  vrcmods: `<defs>${fade("bg", [0, "#020807"], [0.6, "#07302c"], [1, "#0b5a50"])}${glow("g", "#4dd0c4", 310, 300, 270)}${fade("tt", [0, "#ffffff"], [0.5, "#c9fff6"], [0.52, "#3fc9b7"], [1, "#0d7f73"])}</defs>
    <path fill="url(#bg)" stroke="none" d="M0 0H620V560H0Z"/><g fill="#d8fff8" stroke="none">${range(90, (i) => `<circle cx="${scatter(i, 620)}" cy="${scatter(i, 340, 2)}" r="${0.6 + scatter(i, 2.2, 3)}" opacity="${0.3 + scatter(i, 0.7, 4)}"/>`)}</g>
    <g stroke="#4dd0c4" stroke-width="2.5" opacity=".75">${range(17, (i) => `<path d="M310 372L${-660 + i * 121} 570"/>`)}${range(8, (i) => `<path d="M0 ${376 + i * i * 3.7}H620"/>`)}</g>
    <path fill="url(#g)" opacity=".8" stroke="none" d="M0 0H620V560H0Z"/>`,
  crateyard: `<defs>${fade("bg", [0, "#0d0a12"], [1, "#1c1220"])}${glow("a", "#c47d12", 110, 420, 330)}${glow("b", "#12937f", 330, 330, 330)}${glow("c", "#9c1f66", 560, 420, 300)}${fade("tt", [0, "#fff7dc"], [0.5, "#ffd27a"], [0.52, "#f39a2d"], [1, "#b35410"])}</defs>
    <path fill="url(#bg)" stroke="none" d="M0 0H620V560H0Z"/><path fill="url(#a)" stroke="none" d="M0 0H620V560H0Z"/><path fill="url(#b)" stroke="none" d="M0 0H620V560H0Z"/><path fill="url(#c)" stroke="none" d="M0 0H620V560H0Z"/>
    <g stroke="#fff" stroke-width="1.5" opacity=".09">${range(16, (i) => `<path d="M${i * 42} 0V560M0 ${i * 42}H620"/>`)}</g>
    ${[[48, 408, 96, 9], [482, 420, 104, -8], [92, 330, 64, -12], [508, 336, 62, 14]].map(([x, y, s, r]) => `<g transform="translate(${x} ${y}) rotate(${r})" stroke-width="5"><path fill="#8a5426" d="M0 0H${s}V${s}H0Z"/><path fill="#b87738" d="M9 9H${s - 9}V${s - 9}H9Z"/><path d="M9 ${s - 9}L${s - 9} 9M9 ${s / 3}H${s - 9}M9 ${s * 0.67}H${s - 9}"/></g>`).join("")}
    <g fill="#ffe9b0" stroke="none">${range(36, (i) => `<circle cx="${scatter(i, 620, 5)}" cy="${120 + scatter(i, 330, 6)}" r="${1 + scatter(i, 3, 7)}" opacity="${0.25 + scatter(i, 0.6, 8)}"/>`)}</g>`,
  sbox: `<defs>${fade("bg", [0, "#08040f"], [0.55, "#2d0f52"], [1, "#7c2fd0"])}${glow("g", "#d8b4fe", 310, 260, 240)}${fade("m", [0, "#c99cff"], [1, "#2b0f4d"])}${fade("tt", [0, "#ffffff"], [0.5, "#ead5ff"], [0.52, "#a855f7"], [1, "#5b18a8"])}</defs>
    <path fill="url(#bg)" stroke="none" d="M0 0H620V560H0Z"/><circle cx="310" cy="250" r="150" fill="#f3e2ff" stroke="none" opacity=".16"/><path fill="url(#g)" opacity=".7" stroke="none" d="M0 0H620V560H0Z"/>
    <path fill="url(#m)" stroke="#1a0833" stroke-width="4" d="M-10 470L60 330 96 372 160 262 222 366 262 330 330 420 400 318 446 372 512 268 572 356 630 312V570H-10Z"/>
    <g stroke="#ecd9ff" stroke-width="1.8" opacity=".55">${range(12, (i) => `<path d="M-10 ${400 + i * 15}Q155 ${360 + i * 17} 310 ${400 + i * 15}T630 ${400 + i * 15}"/>`)}${range(20, (i) => `<path d="M${310 + (i - 9.5) * 34} 400L${310 + (i - 9.5) * 92} 570"/>`)}</g>
    <path fill="#fff" fill-opacity=".85" stroke="none" d="M160 262L180 296 164 290 152 300 142 292ZM512 268L532 304 516 296 504 306 492 298Z"/>`,
  buglab: `<defs>${fade("bg", [0, "#f8fbf4"], [1, "#d6ead0"])}${fade("tt", [0, "#5fc56d"], [0.5, "#3c9a4c"], [0.52, "#23713a"], [1, "#0f4423"])}</defs>
    <path fill="url(#bg)" stroke="none" d="M0 0H620V560H0Z"/><g stroke="#7ab883" stroke-width="1.5" opacity=".5">${range(26, (i) => `<path d="M${i * 25} 0V560M0 ${i * 25}H620"/>`)}</g><g stroke="#3f8f50" stroke-width="2" opacity=".5">${range(7, (i) => `<path d="M${i * 100} 0V560M0 ${i * 100}H620"/>`)}</g>
    <g stroke="#1d5a30" stroke-width="5"><path fill="#cdf5d2" fill-opacity=".8" d="M56 300V250M56 250H104V300L146 396C150 408 144 416 132 416H28C16 416 10 408 14 396L56 300Z"/><path fill="#5fd06f" d="M34 352C60 340 96 364 126 350L146 396C150 408 144 416 132 416H28C16 416 10 408 14 396Z"/><circle cx="66" cy="384" r="7" fill="#fff"/><circle cx="96" cy="372" r="5" fill="#fff"/><path d="M48 250H112"/>
    <circle cx="534" cy="300" r="52" fill="#e6fbff" fill-opacity=".8"/><path stroke-width="16" d="M500 342L462 402"/><g stroke-width="4"><ellipse cx="534" cy="302" rx="17" ry="23" fill="#e35d4f"/><path d="M534 280V325M517 292L502 284M516 304H499M518 316L504 326M551 292L566 284M552 304H569M550 316L564 326M528 280L520 268M540 280L548 268"/></g></g>`,
};

// Logos are measured and re-centred, because their artwork is not centred in its own box.
export async function logoCanvas(site) {
  const source = await svgCanvas("20 0 240 240", 960, 960, `<g class="logo">${art.logos[site.id]}</g>`), size = source.width;
  const { data } = source.getContext("2d").getImageData(0, 0, size, size);
  let left = size, right = 0, top = size, bottom = 0;
  for (let i = 3, n = 0; i < data.length; i += 4, n++) {
    if (data[i] < 20) continue;
    const x = n % size, y = (n / size) | 0;
    left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); bottom = Math.max(bottom, y);
  }
  const w = right - left + 1, h = bottom - top + 1, scale = 700 / Math.max(w, h);
  return canvas(720, 720, (c) => c.drawImage(source, left, top, w, h, 360 - (w * scale) / 2, 360 - (h * scale) / 2, w * scale, h * scale));
}

// The logo as a die-cut sticker: thick white edge, soft shadow.
function sticker(c, logo, x, y, size, edge, glowColor) {
  const cut = canvas(logo.width, logo.height, (s, w, h) => { s.drawImage(logo, 0, 0); s.globalCompositeOperation = "source-in"; s.fillStyle = "#fff"; s.fillRect(0, 0, w, h); });
  const layer = canvas(size + edge * 4, size + edge * 4, (s) => { for (let a = 0; a < 40; a++) s.drawImage(cut, edge * 2 + Math.cos(a * 0.157) * edge, edge * 2 + Math.sin(a * 0.157) * edge, size, size); });
  const left = x - size / 2, top = y - size / 2;
  c.save();
  c.shadowColor = glowColor;
  c.shadowBlur = edge * 7;
  c.drawImage(layer, left - edge * 2, top - edge * 2);
  c.shadowColor = "#000a";
  c.shadowBlur = edge * 2;
  c.shadowOffsetY = edge * 1.4;
  c.drawImage(layer, left - edge * 2, top - edge * 2);
  c.restore();
  c.drawImage(logo, left, top, size, size);
}

// Chunky box-art lettering: extruded, outlined and shaded, always fitted to the width.
function lettering(c, text, x, y, width, size, [high, middle, low], deep) {
  c.save();
  c.textAlign = "center";
  c.textBaseline = "alphabetic";
  c.lineJoin = "round";
  c.font = `800 ${size}px ${FONT}`;
  const fit = Math.min(1, width / c.measureText(text).width);
  size *= fit;
  c.font = `800 ${size}px ${FONT}`;
  c.strokeStyle = c.fillStyle = deep;
  c.lineWidth = size * 0.2;
  for (let i = 9; i >= 0; i--) { c.strokeText(text, x, y + i * size * 0.012); c.fillText(text, x, y + i * size * 0.012); }
  c.strokeStyle = "#fff";
  c.lineWidth = size * 0.075;
  c.strokeText(text, x, y);
  const fill = c.createLinearGradient(0, y - size * 0.75, 0, y + size * 0.08);
  [[0, "#ffffff"], [0.2, high], [0.55, middle], [0.57, low], [1, middle]].forEach(([at, color]) => fill.addColorStop(at, color));
  c.fillStyle = fill;
  c.fillText(text, x, y);
  c.restore();
}

const METAL = {
  vrcmods: [["#b8fff2", "#3fd6c0", "#128a7b"], "#03211e", "Dress up. Log in."],
  crateyard: [["#ffeab0", "#ffb52e", "#d9690f"], "#3b1405", "Build it. Wear it."],
  sbox: [["#f0dcff", "#b368ff", "#6d1fd0"], "#1c0538", "Tools for makers"],
  buglab: [["#c9ffcf", "#4fcf63", "#17823a"], "#06280f", "Games, not bugs"],
};

const background = (site, width, height) => svgCanvas("0 0 620 560", width, height, scenes[site.id], "xMidYMid slice");

export async function coverCanvas(site, logo) {
  const W = 1200, H = 1180, [metal, deep, line] = METAL[site.id], cover = await background(site, W, H), c = cover.getContext("2d");
  // Darken the edges so the middle reads first.
  const vignette = c.createRadialGradient(W / 2, H * 0.5, 260, W / 2, H * 0.5, 860);
  vignette.addColorStop(0, "#0000");
  vignette.addColorStop(1, site.id === "buglab" ? "#0a3a1899" : "#000c");
  c.fillStyle = vignette;
  c.fillRect(0, 0, W, H);
  c.save();
  c.translate(W / 2, 610);
  c.globalAlpha = 0.2;
  c.fillStyle = site.light;
  for (let i = 0; i < 18; i++) { c.rotate(Math.PI / 9); c.beginPath(); c.moveTo(0, 0); c.lineTo(900, -70); c.lineTo(900, 70); c.fill(); }
  c.restore();

  sticker(c, logo, W / 2, 640, 600, 13, site.light);
  lettering(c, site.title, W / 2, 232, 1010, 236, metal, deep);

  // Bottom strip: rating, address, format
  c.fillStyle = site.dark;
  c.fillRect(0, 1010, W, 170);
  c.fillStyle = site.light;
  c.fillRect(0, 1002, W, 10);
  c.textAlign = "center";
  c.fillStyle = "#fff";
  c.font = `800 66px ${FONT}`;
  c.fillText(site.name, W / 2, 1090, 640);
  c.fillStyle = site.light;
  c.font = `700 38px ${FONT}`;
  c.fillText(line, W / 2, 1142);
  c.fillStyle = "#fff";
  c.fillRect(48, 1036, 122, 118);
  c.fillStyle = "#111";
  c.font = `800 78px ${FONT}`;
  c.fillText("M", 109, 1106);
  c.font = `800 24px ${FONT}`;
  c.fillText("FOR MEOW", 109, 1140, 108);
  c.fillStyle = "#fff";
  c.fillRect(1030, 1036, 122, 118);
  c.fillStyle = "#111";
  c.font = `800 46px ${FONT}`;
  c.fillText("PC", 1091, 1078);
  c.font = `800 25px ${FONT}`;
  c.fillText("CD-ROM", 1091, 1106, 108);
  for (let i = 0; i < 15; i++) c.fillRect(1044 + i * 6.6, 1116, 2 + (i * 7) % 3, 28);

  // Foil frame
  const foil = c.createLinearGradient(0, 0, W, H);
  [["#fff", 0], [site.light, 0.25], ["#fff", 0.5], [site.light, 0.75], ["#fff", 1]].forEach(([color, at]) => foil.addColorStop(at, color));
  c.strokeStyle = foil;
  c.lineWidth = 14;
  c.strokeRect(7, 7, W - 14, H - 14);
  return cover;
}

export async function discCanvas(site, logo) {
  const S = 1024, M = S / 2, [metal, deep] = METAL[site.id], picture = await background(site, S, S);
  const ring = (c, r, color, width) => { c.beginPath(); c.arc(M, M, r, 0, 7); c.strokeStyle = color; c.lineWidth = width; c.stroke(); };
  return canvas(S, S, (c) => {
    const annulus = (outside, inside) => { c.beginPath(); c.arc(M, M, outside, 0, Math.PI * 2); c.moveTo(M + inside, M); c.arc(M, M, inside, 0, Math.PI * 2, true); c.clip(); };
    annulus(508, 64);
    const shine = c.createConicGradient(0.5, M, M);
    ["#f4f7fb", "#a9b5c6", "#d5f5ff", "#d9c4ff", "#ffd0e4", "#eef2f7", "#a9b5c6", "#cbffe1", "#fff2bd", "#f4f7fb"].forEach((color, i, all) => shine.addColorStop(i / (all.length - 1), color));
    c.fillStyle = shine;
    c.fillRect(0, 0, S, S);

    // Printed area, from the clear hub to just inside the rim
    c.save();
    annulus(488, 132);
    c.drawImage(picture, 0, 0);
    const shade = c.createRadialGradient(M, M, 150, M, M, 488);
    shade.addColorStop(0, site.dark + "66");
    shade.addColorStop(0.72, site.dark + "22");
    shade.addColorStop(1, site.dark + "f2");
    c.fillStyle = shade;
    c.fillRect(0, 0, S, S);
    c.fillStyle = site.dark + "d9";
    c.fillRect(0, 648, S, 400);
    c.fillStyle = site.light;
    c.fillRect(0, 644, S, 7);
    c.restore();

    sticker(c, logo, M, 218, 276, 8, site.light);
    lettering(c, site.title, M, 790, 640, 150, metal, deep);
    c.textAlign = "center";
    c.fillStyle = "#fff";
    c.font = `700 40px ${FONT}`;
    c.fillText(site.name, M, 868);

    // Small print around the rim
    c.fillStyle = "#ffffffd9";
    c.font = `700 23px ${FONT}`;
    c.textBaseline = "middle";
    const print = `${site.title.toUpperCase()} * PLEASE DO NOT LICK THE DISC * DO NOT FEED TO CAT * `.repeat(2), step = (Math.PI * 2) / print.length;
    [...print].forEach((letter, i) => { c.save(); c.translate(M, M); c.rotate(i * step); c.fillText(letter, 0, -466); c.restore(); });

    // Rainbow sheen over everything
    c.globalCompositeOperation = "screen";
    c.globalAlpha = 0.26;
    const sheen = c.createConicGradient(0.9, M, M);
    ["#0000", "#7fe8ff", "#0000", "#0000", "#ff9ed8", "#fff3a0", "#0000", "#0000", "#9dffb8", "#0000"].forEach((color, i, all) => sheen.addColorStop(i / (all.length - 1), color));
    c.fillStyle = sheen;
    c.fillRect(0, 0, S, S);
    c.globalCompositeOperation = "source-over";
    c.globalAlpha = 1;
    ring(c, 488, site.light, 8);
    ring(c, 500, "#ffffffaa", 5);
    ring(c, 132, site.light, 8);
    ring(c, 98, "#ffffffcc", 6);
    ring(c, 68, "#8893a5", 8);
  });
}

export const posterCanvas = () => svgCanvas("4 4 232 332", 696, 996, art.poster.replace(/<path stroke-width="3" fill="#fffd"[^>]*\/>/, ""));

const SKIES = {
  sunset: ["#5b45b0", "#c060b4", "#ff8f7d", "#ffc977", "#fff0a8", "#574a8f", "#3b3468"],
  night: ["#060a24", "#121b48", "#22306b", "#3a4a8c", "#f3f6ff", "#141a3c", "#0b1029"],
  day: ["#3f9df0", "#74bff7", "#a8dbfb", "#d9f2ff", "#fff3b0", "#6fbf6a", "#4d7fa8"],
};

export function skyCanvas(name) {
  const [a, b, c, d, sun, hill, tower] = SKIES[name], stars = name !== "day";
  return svgCanvas("0 0 420 360", 840, 720, `<defs>${fade("s", [0, a], [0.4, b], [0.68, c], [1, d])}${glow("g", sun, 120, name === "night" ? 80 : 240, 170)}${fade("h", [0, hill], [1, tower])}</defs>
    <path fill="url(#s)" stroke="none" d="M0 0H420V360H0Z"/>${stars ? `<g fill="#fff" stroke="none">${range(name === "night" ? 80 : 22, (i) => `<circle cx="${scatter(i, 420, 9)}" cy="${scatter(i, name === "night" ? 250 : 110, 10)}" r="${0.6 + scatter(i, 1.5, 11)}"/>`)}</g>` : ""}
    <path fill="url(#g)" stroke="none" d="M0 0H420V360H0Z" opacity=".8"/><circle cx="120" cy="${name === "night" ? 80 : 240}" r="32" fill="${sun}" stroke="none"/>
    <g fill="#fff" stroke="none" opacity="${name === "night" ? 0.14 : 0.75}"><path d="M210 112c-20 0-22-24-2-28 2-22 36-26 44-6 18-10 38 4 32 20 14 2 10 14-2 14ZM20 70c-14 0-15-17-1-20 2-15 25-18 31-4 13-7 26 3 22 14 10 1 7 10-1 10Z"/></g>
    <path fill="url(#h)" stroke="none" d="M0 290C60 262 110 270 170 286S330 250 420 280V360H0Z"/><path fill="${tower}" stroke="none" d="M194 300L200 110 206 24 213 20 219 112 228 300Z"/><path stroke="#fff" stroke-opacity=".35" stroke-width="2" d="M212 40V280M201 150L222 146M200 200L224 196"/>
    <path fill="${tower}" stroke="none" d="M250 300V262H270V248H288V300ZM296 300V270H322V300ZM40 306V276H58V260H76V306Z"/><g fill="#ffd873" stroke="none"><path d="M255 270h5v6h-5ZM275 256h5v6h-5ZM302 278h5v6h-5ZM312 286h5v6h-5ZM62 268h5v6h-5ZM46 284h5v6h-5Z"/></g>
    <path fill="${hill}" stroke="none" d="M0 322C90 296 170 330 250 312S370 306 420 320V360H0Z"/>`);
}

export function woodCanvas() {
  return canvas(2048, 1024, (c, w, h) => {
    const planks = 6;
    for (let p = 0; p < planks; p++) {
      const y = (p * h) / planks, shade = scatter(p, 16, 21);
      c.fillStyle = `hsl(${25 + scatter(p, 4, 22)} 47% ${45 + shade / 2}%)`;
      c.fillRect(0, y, w, h / planks);
      for (let i = 0; i < 34; i++) {
        const base = y + scatter(i + p * 50, h / planks, 23), bend = scatter(i, 14, 24) - 7;
        c.strokeStyle = `hsla(20 55% ${22 + scatter(i, 20, 25)}% / ${0.08 + scatter(i, 0.2, 26)})`;
        c.lineWidth = 1 + scatter(i, 3, 27);
        c.beginPath();
        c.moveTo(0, base);
        c.bezierCurveTo(w * 0.3, base + bend, w * 0.6, base - bend, w, base);
        c.stroke();
      }
      for (let k = 0; k < 2; k++) {
        const x = scatter(k + p * 7, w, 28), cy = y + h / planks / 2 + scatter(k + p, 40, 29) - 20;
        for (let r = 5; r > 0; r--) {
          c.strokeStyle = `hsla(18 60% 22% / ${0.32 - r * 0.045})`;
          c.lineWidth = 3;
          c.beginPath();
          c.ellipse(x, cy, r * 13, r * 5, 0, 0, 7);
          c.stroke();
        }
      }
      c.fillStyle = "#4b2a12aa";
      c.fillRect(0, y, w, 4);
      c.fillStyle = "#ffffff22";
      c.fillRect(0, y + 4, w, 3);
    }
  });
}

export function wallCanvas() {
  const source = canvas(256, 256, (c) => {
    c.fillStyle = "#8394d4";
    c.fillRect(0, 0, 256, 256);
    c.fillStyle = "#7e8fd0";
    for (let x = 0; x < 256; x += 64) c.fillRect(x, 0, 32, 256);
    for (let i = 0; i < 900; i++) {
      c.fillStyle = i % 2 ? "#ffffff0d" : "#0000000a";
      c.fillRect(scatter(i, 256, 31), scatter(i, 256, 32), 2, 2);
    }
  });
  const map = texture(source);
  map.wrapS = map.wrapT = RepeatWrapping;
  map.repeat.set(9, 5);
  return map;
}

export const chipsCanvas = () => svgCanvas("0 0 400 300", 1024, 768, `<defs>${fade("r", [0, "#ff5a44"], [0.5, "#d9261c"], [1, "#94120f"])}${glow("g", "#ffe37a", 200, 150, 170)}</defs>
  <path fill="url(#r)" stroke="none" d="M0 0H400V300H0Z"/><path fill="url(#g)" stroke="none" d="M0 0H400V300H0Z"/><path fill="#ffc928" stroke="none" d="M0 96C120 60 260 128 400 82V196C270 232 130 170 0 210Z"/><path fill="#1c1a22" stroke="none" d="M0 90C120 54 260 122 400 76V84C260 130 120 62 0 98ZM0 206C130 166 270 228 400 192V200C270 236 130 174 0 214Z"/>
  <g transform="rotate(-3 200 150)"><text x="204" y="150" font-size="72" fill="#5c0c08">NACHO</text><text x="200" y="146" font-size="72" fill="#d9261c" style="stroke:#fff;stroke-width:9;paint-order:stroke">NACHO</text><text x="200" y="190" font-size="46" fill="#1c1a22">KIBBLE</text></g>
  <g fill="#ffae2b" stroke="#7a3b06" stroke-width="4"><path d="M300 214L366 226 322 270ZM40 220L98 236 50 274ZM318 26L372 40 330 72Z"/></g><text x="196" y="266" font-size="22" fill="#fff">EXTREME FISH FLAVOUR</text><text x="80" y="54" font-size="20" fill="#fff">NET WT: NOT ENOUGH</text>
  ${range(40, (i) => `<path stroke="#ffffff66" stroke-width="3" d="M${i * 10 + 3} 0V13M${i * 10 + 3} 287V300"/>`)}`);

export const canCanvas = (kind) => canvas(1024, 512, (c, w, h) => {
  const [top, bottom, ink, accent, label] = { cola: ["#2f6fe8", "#0b2f86", "#fff", "#ff4b3e", "COLA"], frag: ["#7d35d8", "#371070", "#a6ff3c", "#a6ff3c", "FRAG"], volt: ["#23262f", "#0a0b0f", "#a6ff3c", "#a6ff3c", "VOLT"] }[kind];
  const fill = c.createLinearGradient(0, 0, 0, h);
  fill.addColorStop(0, top);
  fill.addColorStop(1, bottom);
  c.fillStyle = fill;
  c.fillRect(0, 0, w, h);
  c.textAlign = "center";
  for (const x of [w / 4, (w * 3) / 4]) {
    c.fillStyle = accent;
    if (kind === "volt") {
      c.beginPath();
      [[20, -190], [-80, 20], [-10, 20], [-50, 180], [90, -50], [20, -50], [80, -190]].forEach(([dx, dy]) => c.lineTo(x + dx, h / 2 + dy));
      c.fill();
    } else {
      c.beginPath();
      c.ellipse(x, h / 2, 190, 100, -0.15, 0, 7);
      c.fill();
      c.fillStyle = kind === "cola" ? ink : "#2b0b58";
      c.font = `800 120px ${FONT}`;
      c.fillText(label, x, h / 2 + 42);
    }
    c.fillStyle = "#fff";
    c.font = `700 30px ${FONT}`;
    c.fillText(kind === "volt" ? "VOLT ENERGY" : "0% NUTRITION", x, h - 40);
  }
});

export const floppyCanvas = (label, color) => canvas(256, 256, (c) => {
  c.fillStyle = color;
  c.fillRect(0, 0, 256, 256);
  c.fillStyle = "#c9d0da";
  c.fillRect(62, 0, 132, 84);
  c.fillStyle = color;
  c.fillRect(142, 12, 32, 60);
  c.fillStyle = "#fffdf2";
  c.fillRect(30, 118, 196, 138);
  c.fillStyle = "#d8443b";
  c.fillRect(30, 118, 196, 20);
  c.fillStyle = "#23262f";
  c.textAlign = "center";
  c.font = `700 42px ${FONT}`;
  label.split("\n").forEach((line, i) => c.fillText(line, 128, 184 + i * 44));
});

export const mousePadCanvas = () => canvas(768, 600, (c, w, h) => {
  const fill = c.createLinearGradient(0, 0, w, h);
  fill.addColorStop(0, "#141a3a");
  fill.addColorStop(1, "#4a2c8f");
  c.fillStyle = fill;
  c.fillRect(0, 0, w, h);
  c.strokeStyle = "#6ef0ff55";
  c.lineWidth = 3;
  for (let i = -4; i < 14; i++) { c.beginPath(); c.moveTo(w / 2 + (i - 5) * 26, 280); c.lineTo(w / 2 + (i - 5) * 150, h); c.stroke(); }
  for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, 280 + i * i * 6.5); c.lineTo(w, 280 + i * i * 6.5); c.stroke(); }
  c.fillStyle = "#ff8b3d";
  c.beginPath();
  c.arc(w / 2, 280, 150, Math.PI, 0);
  c.fill();
  c.beginPath();
  [[-140, 200], [-120, 60], [-40, 136], [40, 136], [120, 60], [140, 200]].forEach(([x, y]) => c.lineTo(w / 2 + x, y));
  c.fill();
  c.fillStyle = "#fff";
  c.font = `800 74px ${FONT}`;
  c.textAlign = "center";
  c.fillText("SDKMODS", w / 2, h - 60);
  c.strokeStyle = "#0a0d1f";
  c.lineWidth = 16;
  c.strokeRect(8, 8, w - 16, h - 16);
});

// Big-box game: front, spine and a plain back.
export const gameBoxCanvas = (title, back, ink) => canvas(512, 640, (c, w, h) => {
  const fill = c.createLinearGradient(0, 0, w, h);
  fill.addColorStop(0, back);
  fill.addColorStop(1, "#0b0c12");
  c.fillStyle = fill;
  c.fillRect(0, 0, w, h);
  c.fillStyle = ink;
  c.globalAlpha = 0.22;
  for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(w * 0.5, h * 0.62, 40 + i * 44, 0, 7); c.lineWidth = 12; c.strokeStyle = ink; c.stroke(); }
  c.globalAlpha = 1;
  c.beginPath();
  [[-95, 100], [-95, -60], [-50, -20], [50, -20], [95, -60], [95, 100]].forEach(([x, y]) => c.lineTo(w / 2 + x, h * 0.6 + y));
  c.fill();
  c.textAlign = "center";
  c.font = `800 92px ${FONT}`;
  title.split(" ").forEach((word, i) => c.fillText(word, w / 2, 120 + i * 92, w - 40));
});

export const labelCanvas = (text, width, height, { background = "#fff8e6", color = "#23262f", size = 60, border = 0 } = {}) => canvas(width, height, (c) => {
  c.fillStyle = background;
  c.fillRect(0, 0, width, height);
  if (border) { c.strokeStyle = color; c.lineWidth = border; c.strokeRect(border / 2, border / 2, width - border, height - border); }
  c.fillStyle = color;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = `800 ${size}px ${FONT}`;
  const lines = text.split("\n");
  lines.forEach((line, i) => c.fillText(line, width / 2, height / 2 + (i - (lines.length - 1) / 2) * size * 1.05));
});

// The inside of the PC, seen through its side window.
export const motherboardCanvas = () => canvas(1024, 1024, (c, w, h) => {
  const back = c.createRadialGradient(500, 460, 60, 500, 500, 700);
  back.addColorStop(0, "#1b6bff");
  back.addColorStop(0.55, "#0a2a86");
  back.addColorStop(1, "#040a2a");
  c.fillStyle = back;
  c.fillRect(0, 0, w, h);
  c.fillStyle = "#0c5a4a";
  c.fillRect(150, 90, 620, 800);
  c.strokeStyle = "#39d6a3aa";
  c.lineWidth = 3;
  for (let i = 0; i < 46; i++) {
    const x = 160 + scatter(i, 590, 41), y = 100 + scatter(i, 770, 42);
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + 50, y); c.lineTo(x + 80, y + 36); c.lineTo(x + 80, y + 90); c.stroke();
  }
  for (let i = 0; i < 4; i++) { c.fillStyle = ["#1a1d2b", "#e2433a", "#1a1d2b", "#ffcf3f"][i]; c.fillRect(600 + i * 38, 130, 22, 300); }
  for (let i = 0; i < 4; i++) { c.fillStyle = "#f1ead6"; c.fillRect(190, 560 + i * 76, 430, 22); }
  c.fillStyle = "#c33bd6"; c.fillRect(170, 600, 560, 34);
  c.fillStyle = "#20242f"; c.fillRect(170, 634, 560, 34);
  for (let i = 0; i < 18; i++) { c.fillStyle = i % 3 ? "#cfd6e4" : "#23262f"; c.beginPath(); c.arc(180 + scatter(i, 380, 43), 480 + scatter(i, 60, 44), 13, 0, 7); c.fill(); }
  ["#ff4b3e", "#ffd23f", "#4be36a", "#f2f4ff"].forEach((color, i) => { c.strokeStyle = color; c.lineWidth = 12; c.beginPath(); c.moveTo(1024, 700 + i * 30); c.bezierCurveTo(820, 640 + i * 60, 900, 260 + i * 20, 740, 200 + i * 40); c.stroke(); });
  c.strokeStyle = "#9fe8ff"; c.lineWidth = 16; c.shadowColor = "#39b6ff"; c.shadowBlur = 60;
  for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(60, 40); c.lineTo(960, 40); c.moveTo(60, 984); c.lineTo(960, 984); c.stroke(); }
});
