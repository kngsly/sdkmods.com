import {
  BackSide, BoxGeometry, CatmullRomCurve3, CircleGeometry, ConeGeometry, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, LatheGeometry, Mesh,
  MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, Path, PlaneGeometry, Shape, SphereGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries, mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canCanvas, canvas, chipsCanvas, floppyCanvas, FONT, gameBoxCanvas, labelCanvas, motherboardCanvas, mousePadCanvas, texture } from "./art.js";

const paints = new Map(), outlines = new Map(), hulls = new WeakMap();

export function paint(color, roughness = 0.6, extra) {
  if (extra) return new MeshStandardMaterial({ ...(color && { color }), roughness, ...extra });
  const key = color + roughness;
  if (!paints.has(key)) paints.set(key, new MeshStandardMaterial({ color, roughness }));
  return paints.get(key);
}

const glowing = (color, strength = 1.6) => paint("#111", 0.4, { emissive: color, emissiveIntensity: strength });

// Ink outline: the same shape, inside out and pushed along smooth normals.
function outlineMaterial(size) {
  if (!outlines.has(size)) {
    const material = new MeshBasicMaterial({ color: "#1b1d24", side: BackSide });
    material.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", `vec3 transformed = position + normal * ${size.toFixed(4)};`);
    };
    material.customProgramCacheKey = () => `outline${size}`;
    outlines.set(size, material);
  }
  return outlines.get(size);
}

function hull(geometry) {
  if (!hulls.has(geometry)) {
    const copy = geometry.clone();
    for (const name of Object.keys(copy.attributes)) if (name !== "position") copy.deleteAttribute(name);
    const smooth = mergeVertices(copy, 1e-3);
    smooth.computeVertexNormals();
    hulls.set(geometry, smooth);
  }
  return hulls.get(geometry);
}

export function mesh(geometry, material, { outline = 0.02, cast = true, at, turn } = {}) {
  const object = new Mesh(geometry, material);
  object.castShadow = cast;
  object.receiveShadow = true;
  if (at) object.position.set(...at);
  if (turn) object.rotation.set(...turn);
  if (outline) {
    const line = new Mesh(hull(geometry), outlineMaterial(outline));
    line.raycast = () => {};
    object.add(line);
  }
  return object;
}

const box = (w, h, d, r = 0.06) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
const plane = (w, h, source, extra) => mesh(new PlaneGeometry(w, h), paint(null, 0.65, { map: texture(source), ...extra }), { outline: 0, cast: false });
const lathe = (points, segments = 40) => new LatheGeometry(points.map(([x, y]) => new Vector2(x, y)), segments);
const group = (...children) => { const result = new Group(); result.add(...children); return result; };
const act = (object, action, data) => { Object.assign(object.userData, { action, ...data }); return object; };

const BEIGE = "#e9dec2", BEIGE_DARK = "#cbbd98", PALE = "#ece3cb", CHARCOAL = "#2a2d36";

export function makeMonitor(screenMaterial) {
  const root = new Group();
  root.add(mesh(lathe([[0, 0], [1.25, 0], [1.3, 0.05], [1.26, 0.14], [0.7, 0.24], [0.5, 0.34], [0, 0.34]]).scale(1, 1, 0.85), paint(BEIGE_DARK, 0.55)));
  root.add(mesh(new CylinderGeometry(0.42, 0.55, 0.5, 32), paint(BEIGE_DARK, 0.55), { at: [0, 0.5, 0] }));

  // Tapered tube housing behind the bezel.
  const back = box(4.3, 3.7, 2.2, 0.16), position = back.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const t = Math.max(0, 0.6 - position.getZ(i)) / 1.7;
    position.setXY(i, position.getX(i) * (1 - 0.34 * t), position.getY(i) * (1 - 0.36 * t) + 0.1 * t);
  }
  back.computeVertexNormals();
  root.add(mesh(back, paint(BEIGE_DARK, 0.55), { at: [0, 2.72, -0.75] }));
  for (let i = 0; i < 7; i++) root.add(mesh(box(2.5 - i * 0.05, 0.03, 0.07, 0.01), paint("#6d6450", 0.9), { outline: 0, at: [0, 4.53 - i * 0.053, -0.35 - i * 0.16], turn: [0.32, 0, 0] }));

  const outer = new Shape(), w = 2.32, h = 1.98, r = 0.2;
  outer.moveTo(-w + r, -h).lineTo(w - r, -h).quadraticCurveTo(w, -h, w, -h + r).lineTo(w, h - r).quadraticCurveTo(w, h, w - r, h).lineTo(-w + r, h).quadraticCurveTo(-w, h, -w, h - r).lineTo(-w, -h + r).quadraticCurveTo(-w, -h, -w + r, -h);
  const rounded = (shape, x, y, dy, q) => shape.moveTo(-x + q, -y + dy).lineTo(x - q, -y + dy).quadraticCurveTo(x, -y + dy, x, -y + q + dy).lineTo(x, y - q + dy).quadraticCurveTo(x, y + dy, x - q, y + dy).lineTo(-x + q, y + dy).quadraticCurveTo(-x, y + dy, -x, y - q + dy).lineTo(-x, -y + q + dy).quadraticCurveTo(-x, -y + dy, -x + q, -y + dy);
  outer.holes.push(rounded(new Path(), 1.9, 1.46, 0.26, 0.12));
  root.add(mesh(new ExtrudeGeometry(outer, { depth: 0.34, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 4, curveSegments: 10 }), paint(BEIGE, 0.5), { at: [0, 2.72, 0.3] }));
  const inner = rounded(new Shape(), 1.97, 1.53, 0.26, 0.12);
  inner.holes.push(rounded(new Path(), 1.76, 1.32, 0.26, 0.16));
  root.add(mesh(new ExtrudeGeometry(inner, { depth: 0.1, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3, curveSegments: 10 }), paint("#4b4a47", 0.5), { outline: 0, at: [0, 2.72, 0.37] }));

  const glass = new PlaneGeometry(3.6, 2.7, 36, 28), points = glass.attributes.position;
  for (let i = 0; i < points.count; i++) points.setZ(i, 0.15 * (1 - (points.getX(i) / 1.8) ** 2 * 0.5 - (points.getY(i) / 1.35) ** 2 * 0.5));
  const screen = act(mesh(glass, screenMaterial, { outline: 0, cast: false, at: [0, 2.98, 0.37] }), "screen");
  root.add(screen);

  root.add(mesh(box(0.98, 0.22, 0.04, 0.03), paint(PALE, 0.5), { outline: 0.012, at: [-1.55, 0.95, 0.72] }));
  root.add(Object.assign(plane(0.9, 0.17, labelCanvas("PURRTRON 2000", 512, 96, { size: 60 }), {}), { name: "badge" }));
  root.getObjectByName("badge").position.set(-1.55, 0.95, 0.745);
  const buttons = [0.35, 0.63, 0.91, 1.19].map((x, i) => act(mesh(box(0.2, 0.12, 0.09, 0.03), paint(PALE, 0.45), { outline: 0.012, at: [x, 0.95, 0.73] }), "monitorButton", { index: i }));
  const power = act(mesh(new CylinderGeometry(0.15, 0.15, 0.1, 28).rotateX(Math.PI / 2), paint(PALE, 0.45), { outline: 0.014, at: [1.9, 0.95, 0.74] }), "monitorPower");
  const led = mesh(new SphereGeometry(0.04, 12, 10), glowing("#54ff5e", 2), { outline: 0, at: [1.58, 0.95, 0.74] });
  root.add(...buttons, power, led);

  const noteCanvas = canvas(256, 256), noteMap = texture(noteCanvas);
  const write = (text) => { labelCanvas(text, 256, 256, { background: "#ffe95c", size: 62 }); noteCanvas.getContext("2d").drawImage(labelCanvas(text, 256, 256, { background: "#ffe95c", size: 62 }), 0, 0); noteMap.needsUpdate = true; };
  const sheet = new PlaneGeometry(0.85, 0.85, 1, 10), curl = sheet.attributes.position;
  for (let i = 0; i < curl.count; i++) curl.setZ(i, ((0.42 - curl.getY(i)) / 0.85) ** 2 * 0.16);
  const note = act(mesh(sheet, paint(null, 0.9, { map: noteMap, side: DoubleSide }), { outline: 0, at: [2.28, 4.62, 0.76], turn: [0, 0, -0.14] }), "note");
  root.add(note);
  return { root, screen, led, power, buttons, note, write };
}

export function makeTower() {
  const root = new Group(), shell = paint(BEIGE, 0.5), dark = paint(CHARCOAL, 0.5);
  root.add(act(mesh(box(2.2, 4.2, 3.6, 0.1), shell, { at: [0, 2.2, 0] }), "tower"));
  root.add(act(mesh(box(2.24, 4.1, 0.16, 0.06), paint(PALE, 0.5), { at: [0, 2.2, 1.82], outline: 0.014 }), "tower"));
  for (const x of [-0.85, 0.85]) for (const z of [-1.4, 1.4]) root.add(mesh(new CylinderGeometry(0.14, 0.16, 0.12, 16), dark, { at: [x, 0.06, z], outline: 0 }));

  // Disc drive. The tray plate hides inside the case until it slides out.
  root.add(mesh(box(1.94, 0.42, 0.05, 0.03), paint("#8f866f", 0.8), { at: [0, 3.72, 1.895], outline: 0 }));
  const tray = act(new Group(), "tray");
  tray.position.set(0, 3.72, 1.92);
  tray.add(mesh(box(1.86, 0.34, 0.08, 0.03), paint(BEIGE, 0.5), { outline: 0.012 }));
  tray.add(mesh(box(1.76, 0.06, 1.8, 0.02), paint(CHARCOAL, 0.45), { at: [0, -0.06, -0.93], outline: 0.01 }));
  tray.add(mesh(new CylinderGeometry(0.09, 0.09, 0.09, 20), paint(PALE, 0.4), { at: [0, 0, -0.93], outline: 0 }));
  tray.add(mesh(box(0.2, 0.08, 0.05, 0.02), paint(PALE, 0.4), { at: [0.72, -0.07, 0.05], outline: 0.008 }));
  const label = plane(0.62, 0.11, labelCanvas("COMPACT CAT 52x", 512, 90, { background: "#e9dec2", size: 54 }));
  label.position.set(-0.52, 0.08, 0.042);
  tray.add(label);
  const discLed = mesh(new SphereGeometry(0.03, 10, 8), glowing("#ffb02e", 0), { outline: 0, at: [0.42, -0.07, 0.045] });
  tray.add(discLed);
  root.add(tray);

  // Fan controller, floppy drive, buttons
  root.add(mesh(box(1.86, 0.36, 0.07, 0.03), dark, { at: [0, 3.26, 1.9], outline: 0.01 }));
  const knobs = [-0.66, -0.22, 0.22, 0.66].map((x) => {
    const knob = act(group(
      mesh(new CylinderGeometry(0.11, 0.12, 0.12, 24).rotateX(Math.PI / 2), paint("#b7bdc9", 0.25, { metalness: 0.8 }), { outline: 0.008 }),
      mesh(box(0.025, 0.09, 0.02, 0.005), glowing("#38b6ff", 2.4), { at: [0, 0.045, 0.065], outline: 0 })), "knob");
    knob.position.set(x, 3.26, 1.98);
    return knob;
  });
  root.add(...knobs);
  const floppy = act(group(
    mesh(box(1.5, 0.34, 0.06, 0.03), shell, { outline: 0.01 }),
    mesh(box(1.2, 0.06, 0.04, 0.01), paint("#15161b", 0.9), { at: [0, 0.05, 0.03], outline: 0 }),
    mesh(box(0.17, 0.08, 0.06, 0.02), paint(PALE, 0.4), { at: [0.52, -0.09, 0.04], outline: 0.006 })), "floppyDrive");
  floppy.position.set(0, 2.84, 1.9);
  root.add(floppy);

  const power = act(group(
    mesh(new CylinderGeometry(0.24, 0.24, 0.1, 36).rotateX(Math.PI / 2), paint(PALE, 0.35), { outline: 0.012 }),
    mesh(new TorusGeometry(0.155, 0.02, 10, 36), glowing("#38b6ff", 2.4), { outline: 0, at: [0, 0, 0.055] })), "towerPower");
  power.position.set(0, 2.22, 1.92);
  root.add(power);
  const lights = [["#54ff5e", 0.5], ["#ff4b3e", 0.68]].map(([color, x]) => mesh(new SphereGeometry(0.038, 10, 8), glowing(color, 2), { outline: 0, at: [x, 2.22, 1.905] }));
  root.add(...lights);
  for (let i = 0; i < 9; i++) root.add(mesh(box(1.6, 0.05, 0.05, 0.02), paint("#786f59", 0.8), { at: [0, 0.42 + i * 0.12, 1.9], outline: 0 }));
  const badge = plane(0.5, 0.5, labelCanvas("meowtel\ninside", 256, 256, { background: "#1c4fb0", color: "#fff", size: 52, border: 12 }), { roughness: 0.3 });
  badge.position.set(-0.68, 1.78, 1.905);
  const sticker = plane(0.62, 0.32, labelCanvas("LAN\nPARTY", 256, 132, { background: "#e2433a", color: "#fff", size: 54 }));
  sticker.position.set(0.66, 1.76, 1.905);
  sticker.rotation.z = 0.12;
  root.add(badge, sticker);

  // Windowed side panel with a neon-lit motherboard and a fan
  const side = act(new Group(), "sideWindow"), board = texture(motherboardCanvas());
  const inside = mesh(new PlaneGeometry(2.7, 2.9), new MeshBasicMaterial({ map: board }), { outline: 0, cast: false, at: [0, 0, 0.01] });
  const frame = new Shape([new Vector2(-1.5, -1.6), new Vector2(1.5, -1.6), new Vector2(1.5, 1.6), new Vector2(-1.5, 1.6)]);
  frame.holes.push(new Path([new Vector2(-1.32, -1.42), new Vector2(1.32, -1.42), new Vector2(1.32, 1.42), new Vector2(-1.32, 1.42)]));
  side.add(inside, mesh(new ExtrudeGeometry(frame, { depth: 0.05, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }), dark, { outline: 0.01 }));
  const fan = new Group();
  for (let i = 0; i < 7; i++) {
    const blade = mesh(new PlaneGeometry(0.28, 0.5), paint("#1d54d8", 0.3, { emissive: "#2f9dff", emissiveIntensity: 1.1, side: DoubleSide }), { outline: 0, cast: false, at: [0, 0.34, 0], turn: [0, 0.6, 0] }), arm = group(blade);
    arm.rotation.z = (i / 7) * Math.PI * 2;
    fan.add(arm);
  }
  fan.add(mesh(new CylinderGeometry(0.15, 0.15, 0.1, 24).rotateX(Math.PI / 2), paint("#dff2ff", 0.3), { outline: 0 }));
  fan.position.set(-0.55, 0.62, 0.09);
  side.add(fan, mesh(new TorusGeometry(0.66, 0.035, 12, 48), glowing("#38b6ff", 2.6), { outline: 0, at: [-0.55, 0.62, 0.09] }));
  side.add(mesh(new PlaneGeometry(2.64, 2.84), new MeshPhysicalMaterial({ transparent: true, opacity: 0.14, roughness: 0.02, color: "#bfe4ff" }), { outline: 0, cast: false, at: [0, 0, 0.17] }));
  side.rotation.y = Math.PI / 2;
  side.position.set(1.11, 2.25, 0);
  root.add(side);
  return { root, tray, discLed, knobs, floppy, power, lights, fan, inside };
}

// A full 104-key board. Each key is its own mesh so it can be pressed.
const LETTERS = (text) => [...text].map((letter) => [`Key${letter}`, letter]);
const pads = (...entries) => entries.map(([code, label, x, row, w = 1, h = 1]) => ({ code, label, x, row, w, h }));
function keyLayout() {
  const keys = [];
  const line = (row, start, entries) => entries.reduce((x, [code, label, w = 1]) => { if (code) keys.push({ code, label, x, row, w, h: 1 }); return x + w; }, start);
  const functions = (from) => range4(from).map((n) => [`F${n}`, `F${n}`]);
  line(0, 0, [["Escape", "Esc"], [null, "", 1], ...functions(1), [null, "", 0.5], ...functions(5), [null, "", 0.5], ...functions(9)]);
  line(1, 0, [["Backquote", "~\n`"], ..."1!2@3#4$5%6^7&8*9(0)".match(/../g).map(([n, s]) => [`Digit${n}`, `${s}\n${n}`]), ["Minus", "_\n-"], ["Equal", "+\n="], ["Backspace", "Back", 2]]);
  line(2, 0, [["Tab", "Tab", 1.5], ...LETTERS("QWERTYUIOP"), ["BracketLeft", "{\n["], ["BracketRight", "}\n]"], ["Backslash", "|\n\\", 1.5]]);
  line(3, 0, [["CapsLock", "Caps", 1.75], ...LETTERS("ASDFGHJKL"), ["Semicolon", ":\n;"], ["Quote", "\"\n'"], ["Enter", "Enter", 2.25]]);
  line(4, 0, [["ShiftLeft", "Shift", 2.25], ...LETTERS("ZXCVBNM"), ["Comma", "<\n,"], ["Period", ">\n."], ["Slash", "?\n/"], ["ShiftRight", "Shift", 2.75]]);
  line(5, 0, [["ControlLeft", "Ctrl", 1.25], ["MetaLeft", "Paw", 1.25], ["AltLeft", "Alt", 1.25], ["Space", "", 6.25], ["AltRight", "Alt", 1.25], ["MetaRight", "Paw", 1.25], ["ContextMenu", "Menu", 1.25], ["ControlRight", "Ctrl", 1.25]]);
  line(0, 15.25, [["PrintScreen", "Prt"], ["ScrollLock", "Scr"], ["Pause", "Brk"]]);
  line(1, 15.25, [["Insert", "Ins"], ["Home", "Hm"], ["PageUp", "PU"]]);
  line(2, 15.25, [["Delete", "Del"], ["End", "End"], ["PageDown", "PD"]]);
  keys.push(...pads(["ArrowUp", "↑", 16.25, 4], ["ArrowLeft", "←", 15.25, 5], ["ArrowDown", "↓", 16.25, 5], ["ArrowRight", "→", 17.25, 5]));
  line(1, 18.5, [["NumLock", "Num"], ["NumpadDivide", "/"], ["NumpadMultiply", "*"], ["NumpadSubtract", "-"]]);
  ["789", "456", "123"].forEach((digits, i) => line(2 + i, 18.5, [...digits].map((n) => [`Numpad${n}`, n])));
  line(5, 18.5, [["Numpad0", "0", 2], ["NumpadDecimal", "."]]);
  keys.push(...pads(["NumpadAdd", "+", 21.5, 2, 1, 2], ["NumpadEnter", "Ent", 21.5, 4, 1, 2]));
  return keys;
}
const range4 = (from) => [0, 1, 2, 3].map((i) => from + i);

export function makeKeyboard() {
  const UNIT = 0.232, COLUMNS = 12, ROWS = 9, CELL_W = 170, CELL_H = 226, layout = keyLayout();
  const sheet = canvas(COLUMNS * CELL_W, ROWS * CELL_H), c = sheet.getContext("2d");
  c.textAlign = "center";
  c.textBaseline = "middle";
  const root = new Group(), deck = new Group(), keys = [];
  const material = paint(null, 0.5, { map: null });
  root.add(act(mesh(box(5.5, 0.24, 1.98, 0.09), paint(BEIGE, 0.5), { at: [0, 0.14, 0] }), "keyboard"));
  root.add(mesh(box(5.28, 0.05, 1.7, 0.03), paint("#5d5747", 0.9), { at: [0, 0.255, 0.02], outline: 0 }));
  layout.forEach((key, index) => {
    const column = index % COLUMNS, row = Math.floor(index / COLUMNS), x = column * CELL_W, y = row * CELL_H;
    const hot = /^(Key[WASD]|Arrow)/.test(key.code), modifier = key.label.length > 1 && !key.label.includes("\n");
    c.fillStyle = hot ? "#ff8f33" : key.code === "Escape" ? "#e2483d" : modifier ? "#bfb28f" : "#efe7d1";
    c.fillRect(x, y, CELL_W, CELL_H);
    c.fillStyle = key.code === "Escape" ? "#fff" : "#2a2620";
    c.save();
    c.translate(x + CELL_W / 2, y + CELL_H / 2);
    c.scale(1 / key.w, 1 / key.h);
    if (key.label.includes("\n")) {
      c.font = `700 66px ${FONT}`;
      key.label.split("\n").forEach((part, i) => c.fillText(part, 0, i ? 44 : -40));
    } else {
      c.font = `700 ${key.label.length === 1 ? 108 : 60}px ${FONT}`;
      c.fillText(key.label, 0, 4);
    }
    c.restore();

    const w = key.w * UNIT - 0.018, d = key.h * UNIT - 0.018, geometry = box(w, 0.17, d, 0.032), position = geometry.attributes.position, uv = geometry.attributes.uv;
    for (let i = 0; i < position.count; i++) {
      const up = (position.getY(i) + 0.085) / 0.17;
      position.setX(i, position.getX(i) - Math.sign(position.getX(i)) * up * 0.02);
      position.setZ(i, position.getZ(i) - Math.sign(position.getZ(i)) * up * 0.016 - up * 0.006);
      if (up > 0.99) position.setY(i, position.getY(i) - 0.014 * (1 - Math.min(1, (position.getX(i) / (w / 2)) ** 2)));
      uv.setXY(i, (column + 0.06 + 0.88 * (position.getX(i) / w + 0.5)) / COLUMNS, 1 - (row + 0.06 + 0.88 * (position.getZ(i) / d + 0.5)) / ROWS);
    }
    geometry.computeVertexNormals();
    const cap = act(mesh(geometry, material, { outline: 0 }), "key", { code: key.code });
    cap.position.set((key.x + key.w / 2 - 11.25) * UNIT, 0.36, (key.row + (key.row ? 0.25 : 0) + key.h / 2 - 3.1) * UNIT);
    deck.add(cap);
    keys.push({ code: key.code, cap, rest: cap.position.y, down: 0, held: false });
  });
  material.map = texture(sheet);
  root.add(deck);
  const lamps = [0, 1, 2].map((i) => mesh(new SphereGeometry(0.025, 10, 8), glowing("#54ff5e", i ? 0.15 : 2.2), { outline: 0, at: [1.98 + i * 0.22, 0.28, -0.6] }));
  root.add(...lamps);
  root.rotation.x = 0.07;
  return { root, keys, lamps };
}

export function makeSpeaker() {
  const root = act(new Group(), "speaker"), cones = [];
  root.add(mesh(box(0.92, 1.9, 0.95, 0.09), paint(BEIGE, 0.5), { at: [0, 0.98, 0] }));
  root.add(mesh(box(0.8, 1.74, 0.05, 0.05), paint("#3b3a3a", 0.9), { at: [0, 1, 0.47], outline: 0 }));
  for (const [y, size] of [[0.72, 0.31], [1.44, 0.18]]) {
    root.add(mesh(new TorusGeometry(size, 0.035, 12, 40), paint("#c7ccd6", 0.25, { metalness: 0.8 }), { at: [0, y, 0.5], outline: 0 }));
    const cone = mesh(lathe([[0, 0.05], [size * 0.32, 0.04], [size * 0.36, 0], [size * 0.9, 0.1], [size, 0.09]]).rotateX(Math.PI / 2), paint("#1c1d22", 0.7, { side: DoubleSide }), { at: [0, y, 0.49], outline: 0 });
    root.add(cone);
    cones.push(cone);
  }
  const led = mesh(new SphereGeometry(0.03, 10, 8), glowing("#54ff5e", 0.2), { at: [0.3, 0.2, 0.5], outline: 0 });
  root.add(led);
  return { root, cones, led };
}

export function makeLavaLamp() {
  const root = act(new Group(), "lava"), metal = paint("#b7bdc9", 0.22, { metalness: 0.85 }), wax = paint("#ff4fa0", 0.35, { emissive: "#ff2f8e", emissiveIntensity: 0.9 });
  root.add(mesh(lathe([[0, 0], [0.46, 0], [0.48, 0.06], [0.28, 0.62], [0.3, 0.7], [0, 0.7]]), metal));
  root.add(mesh(lathe([[0, 2.0], [0.2, 2.0], [0.17, 2.32], [0.12, 2.38], [0, 2.38]]), metal));
  root.add(mesh(lathe([[0, 0.68], [0.29, 0.68], [0.36, 1.0], [0.33, 1.4], [0.2, 2.02], [0, 2.02]]), new MeshPhysicalMaterial({ color: "#8a4dff", emissive: "#5a22d8", emissiveIntensity: 0.45, transparent: true, opacity: 0.42, roughness: 0.05 }), { outline: 0.014, cast: false }));
  const blobs = [0.17, 0.13, 0.1, 0.12, 0.08].map((size) => mesh(new SphereGeometry(size, 20, 16), wax, { outline: 0, cast: false }));
  root.add(...blobs);
  return { root, blobs, wax };
}

export function makeWindow(skyMap) {
  const root = new Group(), white = paint("#fbfaf5", 0.5), sky = act(mesh(new PlaneGeometry(4.1, 3.4), new MeshBasicMaterial({ map: skyMap }), { outline: 0, cast: false, at: [0, 1.95, 0.02] }), "sky");
  root.add(sky);
  for (const [w, h, x, y, d] of [[4.6, 0.28, 0, 3.72, 0.34], [0.28, 3.6, -2.15, 1.95, 0.34], [0.28, 3.6, 2.15, 1.95, 0.34], [0.14, 3.4, 0, 1.95, 0.2], [4.2, 0.14, 0, 2.3, 0.2]]) root.add(mesh(box(w, h, d, 0.04), white, { at: [x, y, 0.1], outline: 0.016 }));
  root.add(act(mesh(box(5.1, 0.24, 1.75, 0.06), white, { at: [0, 0.1, 0.85] }), "sill"));
  for (const x of [-1.7, 1.7]) root.add(mesh(box(0.2, 0.5, 0.9, 0.05), white, { at: [x, -0.25, 0.45], outline: 0.014 }));
  const pole = mesh(new CylinderGeometry(0.05, 0.05, 5.5, 14).rotateZ(Math.PI / 2), paint("#c79a4a", 0.3, { metalness: 0.7 }), { at: [0, 4.05, 0.42], outline: 0.012 });
  root.add(pole);
  const curtains = [-1, 1].map((side) => {
    const cloth = new PlaneGeometry(0.95, 3.75, 40, 12), position = cloth.attributes.position;
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i), y = position.getY(i), pinch = 1 - 0.42 * Math.exp(-(((y + 0.7) / 0.6) ** 2));
      position.setX(i, x * pinch + side * (1 - pinch) * 0.45);
      position.setZ(i, Math.sin(x * 26) * 0.07 * (0.6 + pinch * 0.4));
    }
    cloth.computeVertexNormals();
    return act(mesh(cloth, paint("#d8504a", 0.95, { side: DoubleSide }), { outline: 0, at: [side * 2.33, 2.2, 0.42] }), "curtain", { side });
  });
  root.add(...curtains);

  const plant = act(new Group(), "plant");
  plant.add(mesh(lathe([[0, 0], [0.27, 0], [0.35, 0.42], [0.41, 0.42], [0.41, 0.56], [0.33, 0.56], [0.31, 0.46], [0, 0.46]]), paint("#d9683f", 0.8)));
  for (let i = 0; i < 11; i++) {
    const tall = 0.7 + ((i * 37) % 10) / 14, leaf = new ConeGeometry(0.13, tall, 10, 8).translate(0, tall / 2, 0).scale(1, 1, 0.28), position = leaf.attributes.position;
    for (let k = 0; k < position.count; k++) position.setZ(k, position.getZ(k) + (position.getY(k) / tall) ** 2 * 0.26);
    leaf.computeVertexNormals();
    const stem = mesh(leaf, paint(i % 2 ? "#3fa35a" : "#5cc06d", 0.7), { outline: 0.012, at: [0, 0.44, 0] });
    stem.rotation.set(0.28 + (i % 3) * 0.16, i * 2.4, 0, "YXZ");
    plant.add(stem);
  }
  plant.position.set(-1.6, 0.22, 0.9);
  root.add(plant);
  return { root, sky, plant, curtains };
}

export function makePoster(source) {
  const root = act(new Group(), "poster"), tape = () => paint("#fffbe8", 0.6, { transparent: true, opacity: 0.8 });
  const sheet = new PlaneGeometry(2.6, 3.72, 12, 16).translate(1.3, -1.86, 0), position = sheet.attributes.position;
  for (let i = 0; i < position.count; i++) position.setZ(i, 0.03 + 0.09 * (-position.getY(i) / 3.72) ** 6 * Math.abs(position.getX(i) / 1.3 - 1));
  sheet.computeVertexNormals();
  root.add(mesh(sheet, paint(null, 0.55, { map: texture(source), side: DoubleSide }), { outline: 0 }));
  const corner = mesh(new PlaneGeometry(0.62, 0.22), tape(), { outline: 0, cast: false, at: [2.52, -0.06, 0.07], turn: [0, 0, -0.7] });
  root.add(mesh(new PlaneGeometry(0.62, 0.22), tape(), { outline: 0, cast: false, at: [0.08, -0.06, 0.07], turn: [0, 0, 0.7] }), corner);
  return { root, corner };
}

export function makeChips() {
  const W = 2.1, H = 1.55, art = chipsCanvas(), top = new PlaneGeometry(W, H, 34, 26), position = top.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i) / (W / 2), y = position.getY(i) / (H / 2), seam = Math.max(0, 1 - Math.abs(y) ** 5), side = Math.max(0, 1 - Math.abs(x) ** 4);
    const crease = Math.sin(x * 9 + y * 4) * 0.018 + Math.sin(x * 23 - y * 13) * 0.01;
    position.setZ(i, 0.3 * Math.sqrt(seam * side) + crease * Math.sqrt(seam * side) + 0.012);
    position.setX(i, position.getX(i) * (1 - 0.06 * seam * (1 - y * y)));
  }
  const bottom = top.clone().scale(1, 1, -0.75), index = bottom.index;
  for (let i = 0; i < index.count; i += 3) { const a = index.getX(i); index.setX(i, index.getX(i + 1)); index.setX(i + 1, a); }
  const bag = mergeGeometries([top, bottom]).rotateX(-Math.PI / 2);
  bag.computeVertexNormals();
  return art.then((source) => act(mesh(bag, paint(null, 0.28, { map: texture(source), metalness: 0.25 }), { outline: 0.02 }), "chips"));
}

export const crispGeometry = () => {
  const geometry = new CylinderGeometry(0.2, 0.2, 0.035, 3, 4), position = geometry.attributes.position;
  for (let i = 0; i < position.count; i++) position.setY(i, position.getY(i) + position.getX(i) ** 2 * 0.9);
  geometry.computeVertexNormals();
  return geometry;
};

export function makeCan(kind, crushed) {
  const metal = paint("#d5dae3", 0.22, { metalness: 0.9 }), radius = 0.33, height = crushed ? 0.95 : 1.2;
  const wall = new CylinderGeometry(radius, radius, height, 40, 18, true), caps = lathe([[0, -height / 2 + 0.05], [0.22, -height / 2 + 0.05], [0.27, -height / 2 - 0.03], [radius, -height / 2]]), lid = lathe([[radius, height / 2], [0.29, height / 2 + 0.06], [0.27, height / 2 + 0.02], [0, height / 2 + 0.02]]);
  const squash = (geometry) => {
    if (!crushed) return geometry;
    const position = geometry.attributes.position;
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i), y = position.getY(i), z = position.getZ(i), angle = Math.atan2(z, x), t = y / height, middle = 1 - (2 * t) ** 2;
      const dent = 1 - Math.max(0, middle) * (0.3 + 0.16 * Math.sin(angle * 3 + t * 9) + 0.1 * Math.sin(angle * 5 - t * 14));
      position.setXYZ(i, x * dent + t * 0.16, y * 0.6 + x * 0.16, z * dent * (1 - 0.1 * middle));
    }
    geometry.computeVertexNormals();
    return geometry;
  };
  const root = act(new Group(), "can", { kind, crushed });
  root.add(mesh(squash(wall), paint(null, 0.25, { map: texture(canCanvas(kind)), metalness: 0.55, side: DoubleSide }), { outline: 0.016 }));
  root.add(mesh(squash(caps), metal, { outline: 0 }), mesh(squash(lid), metal, { outline: 0.01 }));
  if (!crushed) root.add(mesh(new TorusGeometry(0.075, 0.02, 8, 20).scale(1, 1.4, 1).rotateX(Math.PI / 2), metal, { outline: 0, at: [0, height / 2 + 0.05, 0.04] }));
  return { root, height: crushed ? height * 0.72 : height + 0.06, radius };
}

export function makeFloppy(label, color) {
  const root = act(new Group(), "floppy");
  root.add(mesh(box(1.05, 0.07, 1.05, 0.03), paint(color, 0.5), { outline: 0.014 }));
  const face = plane(1, 1, floppyCanvas(label, color));
  face.rotation.x = -Math.PI / 2;
  face.position.y = 0.037;
  root.add(face);
  return root;
}

export function makeGameBox(title, back, ink) {
  const root = act(new Group(), "gameBox"), [w, h, d] = [0.34, 1.12, 0.9];
  root.add(mesh(box(w, h, d, 0.02), paint(back, 0.4), { outline: 0.016 }));
  const face = texture(gameBoxCanvas(title, back, ink));
  for (const side of [-1, 1]) root.add(mesh(new PlaneGeometry(d - 0.03, h - 0.03), paint(null, 0.35, { map: face }), { outline: 0, at: [side * (w / 2 + 0.003), 0, 0], turn: [0, side * Math.PI / 2, 0] }));
  const spine = plane(h - 0.04, w - 0.03, labelCanvas(title.toUpperCase(), 768, 220, { background: back, color: ink, size: 128 - Math.max(0, title.length - 8) * 6 }), { roughness: 0.35 });
  spine.position.z = d / 2 + 0.003;
  spine.rotation.z = -Math.PI / 2;
  root.add(spine);
  return root;
}

export function makeTrophy() {
  const root = act(new Group(), "trophy"), gold = paint("#ffc43d", 0.18, { metalness: 0.9 });
  root.add(mesh(box(0.62, 0.24, 0.5, 0.04), paint("#3a2417", 0.5), { at: [0, -0.4, 0], outline: 0.014 }));
  root.add(mesh(lathe([[0, -0.28], [0.2, -0.28], [0.06, -0.16], [0.06, -0.02], [0.24, 0.12], [0.32, 0.5], [0.28, 0.5], [0.2, 0.16], [0, 0.08]]), gold, { outline: 0.014 }));
  for (const side of [-1, 1]) root.add(mesh(new TorusGeometry(0.14, 0.03, 10, 24), gold, { at: [side * 0.36, 0.28, 0], outline: 0.01 }));
  const plate = plane(0.5, 0.15, labelCanvas("BEST NAPPER", 512, 150, { background: "#ffd873", size: 66 }));
  plate.position.set(0, -0.4, 0.255);
  root.add(plate);
  return root;
}

export function makeMouse() {
  const root = act(new Group(), "mouse");
  // One egg shape, reused slightly larger for the two buttons.
  const egg = (scale, keep) => {
    const shape = new SphereGeometry(1, 64, 44).scale(0.4 * scale, 0.32 * scale, 0.6 * scale), position = shape.attributes.position, kept = [];
    for (let i = 0; i < position.count; i++) if (position.getY(i) < 0) position.setY(i, position.getY(i) * 0.3);
    shape.computeVertexNormals();
    if (keep) {
      for (let i = 0; i < shape.index.count; i += 3) {
        const corners = [0, 1, 2].map((k) => shape.index.getX(i + k));
        if (corners.every((v) => keep(position.getX(v), position.getY(v), position.getZ(v)))) kept.push(...corners);
      }
      shape.setIndex(kept);
    }
    return shape;
  };
  root.add(mesh(egg(1), paint("#e4e7ee", 0.35), { outline: 0.02 }));
  for (const side of [-1, 1]) root.add(mesh(egg(1.035, (x, y, z) => x * side > 0.028 && z < -0.1 && y > 0.03), paint("#343946", 0.35), { outline: 0 }));
  root.add(mesh(new CylinderGeometry(0.095, 0.095, 0.075, 24).rotateZ(Math.PI / 2), glowing("#ff3b2f", 1.5), { outline: 0.01, at: [0, 0.27, -0.27] }));
  const paw = plane(0.26, 0.26, labelCanvas("SDK", 128, 128, { background: "#e4e7ee", color: "#8a92a3", size: 58 }));
  paw.rotation.x = -Math.PI / 2 + 0.24;
  paw.position.set(0, 0.318, 0.2);
  root.add(paw);
  return root;
}

// A cable that follows whatever it is plugged into.
export function makeCord() {
  const cord = mesh(new BoxGeometry(0.01, 0.01, 0.01), paint("#2a2d36", 0.6), { outline: 0 });
  cord.frustumCulled = false;
  cord.raycast = () => {};
  cord.userData.stretch = (points) => {
    cord.geometry.dispose();
    cord.geometry = new TubeGeometry(new CatmullRomCurve3(points), 30, 0.036, 7);
  };
  return cord;
}

export function makeMousePad() {
  const root = act(new Group(), "pad"), top = plane(2.2, 1.7, mousePadCanvas(), { roughness: 0.95 });
  root.add(mesh(box(2.24, 0.05, 1.74, 0.02), paint("#14182c", 0.95), { at: [0, 0.03, 0], outline: 0.012 }));
  top.rotation.x = -Math.PI / 2;
  top.position.y = 0.058;
  root.add(top);
  return root;
}

export function makeYarn() {
  const source = canvas(1024, 512, (c, w, h) => {
    c.fillStyle = "#e23a6e";
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      const angle = Math.floor(i / 20) * 1.1, x = (i * 397) % w, y = (i * 211) % h;
      c.save();
      c.translate(x, y);
      c.rotate(angle);
      for (let k = -5; k < 6; k++) {
        c.strokeStyle = k % 2 ? "#ff7fa6" : "#b81f50";
        c.lineWidth = 7;
        c.beginPath();
        c.moveTo(-120, k * 9);
        c.quadraticCurveTo(0, k * 9 - 34, 120, k * 9);
        c.stroke();
      }
      c.restore();
    }
  });
  const root = act(new Group(), "yarn");
  root.add(mesh(new SphereGeometry(0.4, 40, 28), paint(null, 0.95, { map: texture(source), bumpMap: texture(source), bumpScale: 3 }), { outline: 0.02 }));
  const strand = new CatmullRomCurve3([[0.3, 0.26, 0], [0.42, 0.1, 0.12], [0.45, -0.12, 0.05], [0.34, -0.22, -0.12]].map((p) => new Vector3(...p)));
  root.add(mesh(new TubeGeometry(strand, 20, 0.026, 8), paint("#ff7fa6", 0.95), { outline: 0.01 }));
  return root;
}

export const CASE = { w: 2.05, h: 0.17, d: 1.85 };

// Jewel case lying flat: hinged lid with the cover art, disc underneath.
export function makeCase(site, cover, print) {
  const { w, h, d } = CASE, root = act(new Group(), "case", { site }), black = paint("#17191f", 0.35);
  root.add(mesh(box(w, 0.08, d, 0.025), black, { at: [0, -h / 2 + 0.04, 0], outline: 0.018 }));
  root.add(mesh(new CylinderGeometry(0.1, 0.1, 0.06, 24), paint("#3a3f4c", 0.4), { at: [0.06, 0, 0], outline: 0 }));
  const lid = new Group();
  lid.position.set(-w / 2, -h / 2 + 0.08, 0);
  lid.add(mesh(box(w, h - 0.08, d, 0.02), new MeshPhysicalMaterial({ color: "#dfe9f5", transparent: true, opacity: 0.06, roughness: 0.12, envMapIntensity: 0.4 }), { at: [w / 2, (h - 0.08) / 2, 0], outline: 0.016 }));
  lid.add(mesh(box(0.2, h - 0.078, d + 0.002, 0.02), black, { at: [0.1, (h - 0.08) / 2, 0], outline: 0 }));
  const art = mesh(new PlaneGeometry(w - 0.22, d - 0.05), new MeshPhysicalMaterial({ map: texture(cover), roughness: 0.55, clearcoat: 0.25, clearcoatRoughness: 0.3, envMapIntensity: 0.3 }), { outline: 0, cast: false, at: [w / 2 + 0.1, h - 0.07, 0], turn: [-Math.PI / 2, 0, 0] });
  lid.add(art);
  const spine = plane(d - 0.1, 0.14, labelCanvas(site.title.toUpperCase(), 768, 64, { background: "#17191f", color: "#fff", size: 48 }));
  spine.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
  spine.position.set(0.1, h - 0.075, 0);
  lid.add(spine);
  root.add(lid);

  const disc = new Group(), face = texture(print);
  disc.add(mesh(new CircleGeometry(0.8, 72).rotateX(-Math.PI / 2), new MeshPhysicalMaterial({ map: face, alphaTest: 0.5, roughness: 0.18, metalness: 0.25, clearcoat: 1, iridescence: 0.6 }), { outline: 0, at: [0, 0.012, 0] }));
  disc.add(mesh(new CircleGeometry(0.8, 72).rotateX(Math.PI / 2), new MeshPhysicalMaterial({ alphaMap: face, map: face, alphaTest: 0.5, color: "#dfe6ff", roughness: 0.08, metalness: 0.9, iridescence: 1 }), { outline: 0 }));
  disc.position.set(0.06, 0.012, 0);
  root.add(disc);
  return { root, lid, disc };
}

export const cable = (points, color = "#3b3a3a", size = 0.035) => mesh(new TubeGeometry(new CatmullRomCurve3(points.map((p) => new Vector3(...p))), 48, size, 8), paint(color, 0.6), { outline: 0 });
export const slab = (w, h, d, material, at) => mesh(new BoxGeometry(w, h, d), material, { at, outline: 0 });
export { box };
