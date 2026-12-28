import {
  Color, DirectionalLight, Euler, Group, HemisphereLight, MathUtils, NeutralToneMapping, PCFShadowMap, PerspectiveCamera, Plane, PMREMGenerator,
  PointLight, Quaternion, Raycaster, Scene, Vector2, Vector3, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Body, Box, ContactMaterial, Cylinder, Material, Plane as Barrier, Sphere, Vec3, World } from "cannon-es";
import { coverCanvas, discCanvas, loadFont, logoCanvas, posterCanvas, sites, skyCanvas, texture, wallCanvas, woodCanvas } from "./art.js";
import { makeScreen } from "./screen.js";
import { makeCat } from "./cat.js";
import { makeBrain } from "./brain.js";
import * as models from "./models.js";
import * as sound from "./sound.js";

const { clamp, damp, lerp } = MathUtils;
const html = document.documentElement, view = document.querySelector("#room"), tip = document.querySelector("#tip"), bubble = document.querySelector("#bubble"), choices = document.querySelector("#ready"), play = document.querySelector("#play"), eject = document.querySelector("#eject");
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const isTall = () => innerWidth / innerHeight < 0.95;
const STATIC = 1, ITEM = 2, CAT = 4, CD = 8, YARN = 16;

// Positions for wide and tall windows. The desk surface is y = 0 and the wall is z = -4.
const tall = isTall();
const layout = tall
  ? {
      desk: [4.45, 8.2], monitor: [1.05, -1.95], tower: [-2.35, -1.75, -0.16], poster: [-3.5, 9.15], window: [1.75, 5.2, 0.86], keyboard: [0.1, 1.35], sill: 1.75,
      cases: [[-1.15, 4.65], [1.15, 4.7], [-1.15, 6.75], [1.15, 6.8]], yarn: [2.55, 2.95], items: { chips: [-2.35, -1.6, 4.62], volt: [3.3, 0.35], cola: [0.35, 2.95], frag: [-2.75, 5.9], floppies: [2.9, 5.7] }, mouse: [3.3, 1.75],
      look: [0, 3.05, 0], pitch: 0.44, half: 3.95, up: [-2.2, 9.6],
    }
  : {
      desk: [9.9, 5.2], monitor: [0, -1.95], tower: [-4.75, -1.85, -0.3], poster: [-9.0, 6.95], window: [6.6, 2.75, 1], keyboard: [0, 1.0], sill: 7.3,
      cases: [[-5.0, 3.45], [-1.75, 3.6], [1.6, 3.55], [4.9, 3.5]], yarn: [7.3, 2.1], items: { chips: [-7.4, 1.0], volt: [5.5, -0.75], cola: [-4.2, 1.35], frag: [6.1, 0.9], floppies: [-7.6, -1.6] }, mouse: [4.95, 1.2],
      look: [0, 2.55, 0], pitch: 0.4, half: 8.9, up: [-1.6, 6.7],
    };

async function start() {
  await loadFont();
  const logos = await Promise.all(sites.map(logoCanvas));
  const [covers, discs, poster, ...skies] = await Promise.all([
    Promise.all(sites.map((site, i) => coverCanvas(site, logos[i]))), Promise.all(sites.map((site, i) => discCanvas(site, logos[i]))), posterCanvas(), ...["sunset", "night", "day"].map(skyCanvas),
  ]);
  const logoBySite = Object.fromEntries(sites.map((site, i) => [site.id, logos[i]]));

  // Renderer and light
  const renderer = new WebGLRenderer({ canvas: view, antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.toneMapping = NeutralToneMapping;
  const scene = new Scene();
  scene.background = new Color("#8394d4");
  scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.42;
  const sky = new HemisphereLight("#fff1e2", "#7d6a9a", 0.95), sun = new DirectionalLight("#fff0dc", 2.3);
  sun.position.set(tall ? -4 : -6, 12, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 4;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 12, bottom: -9, near: 1, far: 36 });
  const glow = new PointLight("#4f8dff", 5, 7), neon = new PointLight("#2f9dff", 9, 5);
  scene.add(sky, sun, glow, neon);
  const camera = new PerspectiveCamera(30, 1, 0.1, 80);

  // Physics
  const world = new World({ gravity: new Vec3(0, -26, 0) }), grippy = new Material("item");
  world.allowSleep = true;
  world.solver.iterations = 14;
  world.addContactMaterial(new ContactMaterial(grippy, grippy, { friction: 0.42, restitution: 0.22 }));
  const yarnMaterial = new Material("yarn");
  world.addContactMaterial(new ContactMaterial(yarnMaterial, grippy, { friction: 0.5, restitution: 0.62 }));
  const solid = (w, h, d, x, y, z, turn = 0) => {
    const body = new Body({ mass: 0, material: grippy, collisionFilterGroup: STATIC });
    body.addShape(new Box(new Vec3(w / 2, h / 2, d / 2)));
    body.position.set(x, y, z);
    body.quaternion.setFromEuler(0, turn, 0);
    world.addBody(body);
    return body;
  };

  const items = [], pickables = [], tweens = new Set(), springs = [];
  const add = (object, x = 0, y = 0, z = 0) => { object.position.set(x, y, z); scene.add(object); pickables.push(object); return object; };
  const tween = (seconds, step, ease = (t) => t * t * (3 - 2 * t)) => new Promise((done) => tweens.add({ time: 0, seconds, step, ease, done }));
  // A damped wobble that click handlers can kick.
  const spring = (apply, stiffness = 190, friction = 9) => { const s = { value: 0, speed: 0, target: 0, apply, stiffness, friction }; springs.push(s); return s; };

  function addItem(object, { shape, mass, position, turn = [0, 0, 0], kind = ITEM, hits = STATIC | ITEM | CAT | CD | YARN, voice = "thud", offset }) {
    const body = new Body({ mass, material: kind === YARN ? yarnMaterial : grippy, collisionFilterGroup: kind, collisionFilterMask: hits, linearDamping: 0.12, angularDamping: kind === YARN ? 0.35 : 0.3 });
    body.addShape(shape, offset);
    body.sleepSpeedLimit = 0.25;
    body.sleepTimeLimit = 0.4;
    const home = { position: new Vec3(...position), quaternion: new Quaternion().setFromEuler(new Euler(...turn)) }, item = { object, body, home, lost: 0 };
    body.position.copy(home.position);
    body.quaternion.copy(home.quaternion);
    body.addEventListener("collide", ({ contact }) => {
      const force = Math.abs(contact.getImpactVelocityAlongNormal());
      if (force > 2.2 && ready) sound[voice](force / 5);
    });
    object.traverse((part) => (part.userData.item = item));
    world.addBody(body);
    scene.add(object);
    items.push(item);
    return item;
  }

  // Room
  const [deskHalf, deskFront] = layout.desk;
  const wall = models.slab(60, 34, 0.4, models.paint(null, 0.95, { map: wallCanvas() }), [0, 6, -4.2]);
  wall.userData.action = "wall";
  const desk = new Group(), wood = texture(woodCanvas()), top = models.slab(deskHalf * 2, 0.5, deskFront + 4, models.paint(null, 0.55, { map: wood }), [0, -0.25, (deskFront - 4) / 2]);
  top.userData.action = "desk";
  desk.add(top, models.mesh(models.box(deskHalf * 2, 0.62, 0.3, 0.12), models.paint("#8f5426", 0.5), { at: [0, -0.27, deskFront] }));
  add(wall).position.set(0, 6, -4.2);
  // Side walls run past the camera, so only their inner faces ever show.
  const sideMap = wallCanvas();
  sideMap.repeat.set(7, 5);
  for (const side of [-1, 1]) {
    const flank = models.slab(0.4, 34, 48, models.paint(null, 0.95, { map: sideMap }), [side * (deskHalf + 0.2), 6, 20]);
    flank.castShadow = false;
    flank.userData.action = "wall";
    add(flank, side * (deskHalf + 0.2), 6, 20);
    add(models.slab(0.09, 34, 0.09, models.paint("#6374b8", 0.9), [0, 0, 0]), side * (deskHalf - 0.03), 6, -3.97);
    solid(4, 60, 60, side * (deskHalf + 2), 10, 20);
  }
  add(desk);
  solid(deskHalf * 2, 6, deskFront + 4.1, 0, -3, (deskFront - 4) / 2);
  solid(60, 40, 4, 0, 10, -6);
  // A low lip keeps slow rollers on the desk. Real throws still clear it.
  solid(deskHalf * 2, 0.3, 0.2, 0, 0.1, deskFront - 0.1);
  // On narrow windows the side walls are out of view, so the screen edges act as walls too.
  const edges = [-1, 1].map((side) => {
    const body = new Body({ mass: 0, material: grippy, collisionFilterGroup: STATIC });
    body.addShape(new Barrier());
    world.addBody(body);
    return { side, body };
  });

  const screen = makeScreen(logoBySite), monitor = models.makeMonitor(screen.material), [mx, mz] = layout.monitor;
  add(monitor.root, mx, 0, mz);
  solid(4.7, 4.7, 2.4, mx, 2.45, mz - 0.4);
  glow.position.set(mx, 2.9, mz + 2.2);
  const NOTES = ["feed\ncat!!", "already\nfed him", "he is\nlying", "feed cat\nAGAIN"];
  let note = 0;
  monitor.write(NOTES[0]);

  const tower = models.makeTower(), [tx, tz, tturn] = layout.tower;
  add(tower.root, tx, 0, tz).rotation.y = tturn;
  const towerBody = solid(2.25, 4.3, 3.7, tx, 2.15, tz, tturn);
  neon.position.set(tx + 1.9, 2.1, tz + 0.6);

  const board = models.makeKeyboard(), [kx, kz] = layout.keyboard;
  add(board.root, kx, 0.02, kz);
  solid(5.5, 0.42, 1.95, kx, 0.2, kz);
  const keyByCode = Object.fromEntries(board.keys.map((key) => [key.code, key]));
  add(models.cable([[kx + 0.4, 0.12, kz - 0.9], [kx + 0.7, 0.05, kz - 1.35], [kx - 1.7, 0.05, kz - 1.5], [kx - 2.5, 0.05, kz - 3]], "#cbbd98", 0.045));

  const speakers = [];
  let lava;
  if (!tall) {
    for (const x of [-2.95, 2.95]) {
      const speaker = models.makeSpeaker();
      add(speaker.root, x, 0, -1.9).rotation.y = -x * 0.05;
      solid(0.95, 1.95, 1, x, 0.97, -1.9);
      speakers.push(speaker);
    }
    lava = models.makeLavaLamp();
    add(lava.root, 4.25, 0, -2.6);
    solid(0.9, 2.4, 0.9, 4.25, 1.2, -2.6);
    add(models.makeMousePad(), 4.3, 0, 1.1).rotation.y = -0.06;
  }

  const skyMaps = skies.map(texture), pane = models.makeWindow(skyMaps[0]), [wx, wy, wscale] = layout.window;
  add(pane.root, wx, wy, -3.98).scale.setScalar(wscale);
  solid(5.1 * wscale, 0.24 * wscale, 1.75 * wscale, wx, wy + 0.1 * wscale, -3.98 + 0.85 * wscale);
  const picture = models.makePoster(poster);
  add(picture.root, layout.poster[0], layout.poster[1], -3.97).scale.setScalar(0.94);

  // Loose things
  const { items: spots } = layout;
  const chipsAt = [spots.chips[0], spots.chips[2] ?? 0.32, spots.chips[1]];
  const chips = addItem(await models.makeChips(), { shape: new Box(new Vec3(1.0, 0.24, 0.74)), mass: 0.5, position: chipsAt, turn: [0, 0.25, 0], voice: "crunch" });
  for (const [kind, crushed, spot, turn] of [["volt", false, spots.volt, [0, 0.4, 0]], ["cola", true, spots.cola, [0, 0.7, 0]], ["frag", true, spots.frag, [0, 2.6, 0]]]) {
    const can = models.makeCan(kind, crushed);
    const shape = crushed ? new Box(new Vec3(0.29, can.height / 2, 0.27)) : new Cylinder(can.radius, can.radius, can.height, 14);
    addItem(can.root, { shape, mass: crushed ? 0.18 : 0.6, position: [spot[0], can.height / 2 + 0.03, spot[1]], turn, voice: "clink" });
  }
  [["MAPS", "#26282f"], ["cat\npics", "#2f6fe8"], ["DO NOT\nEAT", "#e2433a"]].forEach(([label, color], i) => addItem(models.makeFloppy(label, color), {
    shape: new Box(new Vec3(0.53, 0.05, 0.53)), mass: 0.2, position: [spots.floppies[0] + (i - 1) * 0.06, 0.06 + i * 0.11, spots.floppies[1]], turn: [0, 0.3 - i * 0.34, 0], voice: "click",
  }));
  const [mouseX, mouseZ] = layout.mouse, padTop = tall ? 0 : 0.06, cord = models.makeCord(), cordEnd = new Vector3(tall ? 3.6 : 3.75, 0.05, -2.6), plug = new Vector3(), reachOut = new Vector3();
  const mouse = addItem(models.makeMouse(), { shape: new Box(new Vec3(0.36, 0.18, 0.55)), mass: 0.35, position: [mouseX, 0.11 + padTop, mouseZ], turn: [0, 0.14, 0], voice: "click", offset: new Vec3(0, 0.08, 0) });
  scene.add(cord);
  function plugIn() {
    plug.set(0, 0.06, -0.58).applyQuaternion(mouse.object.quaternion).add(mouse.object.position);
    reachOut.set(0, 0, -0.75).applyQuaternion(mouse.object.quaternion).add(plug);
    reachOut.y = Math.max(0.05, reachOut.y - 0.2);
    const sag = plug.clone().lerp(cordEnd, 0.6);
    sag.x += 0.35;
    sag.y = Math.max(0.05, sag.y * 0.45);
    cord.userData.stretch([plug.clone(), reachOut.clone(), sag, cordEnd]);
  }
  if (!tall) {
    add(new Group(), 0, 5.62, -3.3).add(models.mesh(models.box(5.4, 0.16, 1.25, 0.05), models.paint("#a8683a", 0.5)), ...[-2.1, 2.1].map((x) => models.mesh(models.box(0.12, 0.5, 0.8, 0.04), models.paint("#8f5426", 0.5), { at: [x, -0.3, -0.2], outline: 0.014 })));
    solid(5.4, 0.16, 1.25, 0, 5.62, -3.3);
    [["Half Nap", "#d9581f", "#ffe1b0"], ["Meow of Duty", "#3d5230", "#e8f0c8"], ["The Purrs", "#1f8a5a", "#c9ffd8"], ["Cat Strike", "#23407c", "#ffcf4a"], ["Tomb Napper", "#7c5a1f", "#ffeab8"], ["Need for Feed", "#a3182f", "#ffffff"]].forEach(([title, back, ink], i) => addItem(models.makeGameBox(title, back, ink), {
      shape: new Box(new Vec3(0.17, 0.56, 0.45)), mass: 0.4, position: [-2.1 + i * 0.4, 6.27, -3.3], voice: "thud",
    }));
    addItem(models.makeTrophy(), { shape: new Box(new Vec3(0.31, 0.51, 0.25)), mass: 0.8, position: [1.55, 6.23, -3.25], turn: [0, -0.2, 0], voice: "clink" });
  }
  const crisps = [], crispShape = models.crispGeometry(), crispPaint = models.paint("#ffb03a", 0.85);

  const yarn = addItem(models.makeYarn(), { shape: new Sphere(0.4), mass: 0.28, position: [layout.yarn[0], 0.42, layout.yarn[1]], kind: YARN, hits: STATIC | ITEM | CD, voice: "boing" });
  yarn.carry = (on) => {
    yarn.body.type = on ? Body.KINEMATIC : Body.DYNAMIC;
    yarn.body.collisionResponse = !on;
    yarn.body.velocity.setZero();
    yarn.body.wakeUp();
  };
  yarn.follow = (point, delta) => {
    const { position } = yarn.body, pull = 1 - Math.exp(-22 * delta);
    position.set(lerp(position.x, point.x, pull), lerp(position.y, point.y, pull), lerp(position.z, point.z, pull));
  };

  const { CASE } = models, cases = sites.map((site, i) => {
    const model = models.makeCase(site, covers[i], discs[i]), [x, z] = layout.cases[i];
    const item = addItem(model.root, { shape: new Box(new Vec3(CASE.w / 2, CASE.h / 2, CASE.d / 2)), mass: 0.45, position: [x, CASE.h / 2 + 0.01, z], turn: [0, [0.13, -0.09, 0.07, -0.14][i], 0], kind: CD, hits: STATIC | ITEM | CD | YARN, voice: "click" });
    // The case lifts away on hover, so an invisible stand-in keeps catching the pointer.
    const stand = models.mesh(models.box(CASE.w, CASE.h, CASE.d), models.paint("#fff"), { outline: 0 });
    stand.visible = false;
    Object.assign(stand.userData, { action: "case", site, item });
    scene.add(stand);
    pickables.push(stand);
    Object.assign(item, model, { site, stand, lift: 0, thrown: false });
    item.body.addEventListener("collide", ({ body }) => { if (body === towerBody && item.thrown) launch(site); });
    return item;
  });
  for (const item of items) pickables.push(item.object);

  // Cat
  const cat = makeCat(), sillTop = new Vector3(layout.sill, wy + 0.23 * wscale, -3.98 + 0.95 * wscale), catBody = new Body({ mass: 0, type: Body.KINEMATIC, material: grippy, collisionFilterGroup: CAT, collisionFilterMask: ITEM });
  catBody.addShape(new Sphere(0.62));
  world.addBody(catBody);
  add(cat.root);
  cat.root.scale.setScalar(tall ? 0.86 : 0.98);
  let bubbleTime = 0;
  const say = (text) => { bubble.textContent = text; bubbleTime = 1.3; };
  const brain = makeBrain({
    cat, toy: yarn, home: sillTop, area: { x: deskHalf - 1.2, near: tall ? 0.7 : 0.55, far: deskFront - 0.7 }, keyboard: { x: kx, z: kz, w: 2.9, d: 1.15 }, body: catBody, say,
    walkOnKeys(position) {
      let best, distance = Infinity;
      for (const key of board.keys) {
        const gap = Math.hypot(key.cap.position.x + kx - position.x, key.cap.position.z + kz - position.z) + Math.random() * 0.5;
        if (gap < distance) { distance = gap; best = key; }
      }
      pressKey(best);
      pawPresses++;
    },
    onCrash: () => crash(),
  });
  let pawPresses = 0, affection = 0, petted = 0, purrTime = 0, remark = 0;

  // Petting builds up while you rub or click. Enough of it and he goes to "help" with the computer.
  function stroke(amount) {
    if (launching || brain.mode !== "home" || screen.crashing) return;
    affection += amount;
    petted = 0.7;
    const stage = Math.floor(affection / 2);
    if (stage > remark) {
      remark = stage;
      if (stage === 1) say("Purrr...");
      if (stage === 2) { say("Prrrrrrr"); screen.say("Warning: do not over-pet the cat."); }
    }
    if (affection > 7) { affection = remark = petted = 0; brain.mischief(); }
  }
  function heart() {
    if (calm) return;
    const element = document.createElement("i");
    element.className = "heart";
    element.textContent = "\u2665";
    document.body.append(element);
    place(element, lifted.copy(brain.position).add(target.set((Math.random() - 0.5) * 1.4, 2.1, 0.5)));
    element.addEventListener("animationend", () => element.remove());
  }
  function crash() {
    if (launching) return;
    if (screen.material.uniforms.power.value < 0.5) reactions.monitorPower();
    sound.crash();
    screen.degauss();
    screen.crash(pawPresses, (stage) => {
      if (stage === "off") { powered = false; sound.click(); }
      if (stage === "post") { powered = true; fanSpeed = 40; sound.beep(980); sound.spin(); }
      if (stage === "done") { sound.chime(); pawPresses = 0; }
    });
  }

  // Keyboard
  const SHIFTED = Object.fromEntries("`~1!2@3#4$5%6^7&8*9(0)-_=+[{]}\\|;:'\",<.>/?".match(/../g).map(([a, b]) => [a, b]));
  const PLAIN = { Backquote: "`", Minus: "-", Equal: "=", BracketLeft: "[", BracketRight: "]", Backslash: "\\", Semicolon: ";", Quote: "'", Comma: ",", Period: ".", Slash: "/", Space: " ", NumpadDivide: "/", NumpadMultiply: "*", NumpadSubtract: "-", NumpadAdd: "+", NumpadDecimal: "." };
  let capsLock = false;
  function pressKey(key, shift = false) {
    key.down = 1;
    sound.key();
    if (screen.crashing) return;
    const { code } = key, letter = /^Key(.)$/.exec(code)?.[1], digit = /(?:Digit|Numpad)(\d)$/.exec(code)?.[1];
    if (letter) screen.type(shift !== capsLock ? letter : letter.toLowerCase());
    else if (digit ?? PLAIN[code]) { const plain = digit ?? PLAIN[code]; screen.type(shift && !code.startsWith("Numpad") ? SHIFTED[plain] ?? plain : plain); }
    else if (code === "Backspace" || code === "Delete") screen.erase();
    else if (code === "CapsLock") { capsLock = !capsLock; board.lamps[1].material.emissiveIntensity = capsLock ? 2.2 : 0.15; }
    else if (code === "Enter" || code === "NumpadEnter") run(screen.enter());
    else if (code === "Escape") screen.degauss();
    else if (/^F\d/.test(code)) { sound.beep(300 + Number(code.slice(1)) * 70); screen.degauss(); }
  }
  function run(line) {
    if (!line) return;
    const site = screen.find(line);
    if (site) return launch(site);
    if (line === "help") screen.say("dir, meow, tidy, day, night, or a site name");
    else if (line === "dir") screen.say(sites.map((entry) => entry.id).join("   "));
    else if (line === "meow") { pet(); screen.say("meow."); }
    else if (line === "tidy") tidy();
    else if (line === "day" || line === "night" || line === "sunset") { setSky(["sunset", "night", "day"].indexOf(line)); screen.say(`It is ${line} now.`); }
    else { sound.beep(220); screen.say(`"${line}" not found. Try help.`); }
  }

  // Things that react to a click
  const LIGHT = [["#fff1e2", "#7d6a9a", 0.95, "#fff0dc", 2.3], ["#8fa2ff", "#2c2a55", 0.62, "#aebcff", 1.15], ["#ffffff", "#a99a8a", 1.15, "#fffaf0", 2.7]];
  let skyIndex = 0;
  function setSky(index) {
    skyIndex = index;
    pane.sky.material.map = skyMaps[index];
    const [above, below, soft, direct, strength] = LIGHT[index];
    sky.color.set(above);
    sky.groundColor.set(below);
    sky.intensity = soft;
    sun.color.set(direct);
    sun.intensity = strength;
    scene.environmentIntensity = [0.42, 0.24, 0.5][index];
  }
  const swing = spring((value) => (picture.root.rotation.z = value), 60, 2.6), towerShake = spring((value) => (tower.root.rotation.z = value * 0.05), 420, 14), plantShake = spring((value) => (pane.plant.rotation.z = value), 130, 4);
  const speakerShake = speakers.map((speaker) => spring((value) => { speaker.root.scale.setScalar(1 + value * 0.06); speaker.cones.forEach((cone) => (cone.position.z = 0.49 + value * 0.07)); }, 300, 13));
  const curtainShake = pane.curtains.map((curtain) => spring((value) => (curtain.rotation.y = value), 60, 3));
  const floppyShake = spring((value) => (tower.floppy.position.z = 1.9 - Math.max(0, value) * 0.05), 300, 16);
  let trayOpen = 0, trayTarget = 0, fanSpeed = 9, powered = true, stopTune = null, lavaSpeed = 1;

  const pet = () => { cat.squish(); cat.talk("meow"); say("Meow!"); heart(); stroke(1); };
  const hop = (item, power = 5) => { item.body.wakeUp(); item.body.velocity.y += power; item.body.angularVelocity.set((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 9); };

  function spillCrisps() {
    sound.crunch();
    for (let i = 0; i < 4; i++) {
      let crisp = crisps.length >= 16 ? crisps.shift() : null;
      if (!crisp) {
        crisp = addItem(models.mesh(crispShape, crispPaint, { outline: 0.012 }), { shape: new Box(new Vec3(0.16, 0.04, 0.16)), mass: 0.05, position: [0, -40, 0], voice: "click" });
        crisp.object.userData.action = "crisp";
        crisp.crisp = true;
        pickables.push(crisp.object);
      }
      crisps.push(crisp);
      const { position } = chips.body;
      crisp.body.wakeUp();
      crisp.body.position.set(position.x + 0.9, position.y + 0.35, position.z + (Math.random() - 0.5) * 0.6);
      crisp.body.velocity.set(1.5 + Math.random() * 3, 3.5 + Math.random() * 3, (Math.random() - 0.3) * 4);
      crisp.body.angularVelocity.set(Math.random() * 12, Math.random() * 12, Math.random() * 12);
      crisp.lost = 0;
    }
  }

  const reactions = {
    cat: pet,
    yarn: ({ item }) => { if (brain.holding) { cat.talk("grumble"); say("Mine."); } else { hop(item, 8); brain.grab(); brain.release(); } },
    key: (data) => pressKey(keyByCode[data.code]),
    keyboard: () => sound.thud(1),
    screen: () => { screen.degauss(); sound.degauss(); },
    monitorPower: () => { const on = screen.toggle(); monitor.led.material.emissiveIntensity = on ? 2 : 0; glow.intensity = on ? 5 : 0; sound.click(); if (on) { screen.degauss(); sound.degauss(); } },
    monitorButton: ({ index }) => { screen.lines = [0, 1, 2.4, 4][index]; sound.beep(500 + index * 120); screen.degauss(); },
    note: () => { note = (note + 1) % NOTES.length; monitor.write(NOTES[note]); sound.paper(); },
    tower: () => { towerShake.speed = 9; sound.thud(3); },
    sideWindow: () => { fanSpeed = 46; sound.spin(); },
    towerPower: () => { powered = !powered; sound.beep(powered ? 880 : 330); },
    tray: () => { trayTarget = trayTarget ? 0 : 1; sound.tray(); },
    knob: (data, object) => { object.rotation.z -= 0.7; fanSpeed = 26; sound.click(); },
    floppyDrive: () => { floppyShake.speed = 30; sound.click(); sound.beep(180); },
    speaker: () => {
      if (stopTune) { stopTune(); stopTune = null; sound.click(); }
      else stopTune = sound.playTune(() => speakerShake.forEach((shake) => (shake.speed = 7)));
      speakers.forEach(({ led }) => (led.material.emissiveIntensity = stopTune ? 2.2 : 0.2));
    },
    lava: () => { const hue = Math.random(); lava.wax.color.setHSL(hue, 0.9, 0.62); lava.wax.emissive.setHSL(hue, 0.9, 0.5); lavaSpeed = 6; sound.boing(); },
    sky: () => { setSky((skyIndex + 1) % 3); sound.chime(); },
    sill: () => sound.thud(1),
    curtain: ({ side }) => { curtainShake[side < 0 ? 0 : 1].speed = 6; sound.paper(); },
    plant: () => { plantShake.speed = 4; sound.paper(); },
    poster: () => {
      const loose = swing.target === 0;
      swing.target = loose ? -0.42 : 0;
      picture.corner.visible = !loose;
      swing.speed = loose ? -1.5 : 3;
      sound.paper();
    },
    chips: ({ item }) => { hop(item, 2.4); spillCrisps(); },
    crisp: ({ item }) => { sound.crunch(); item.body.position.set(0, -40, 0); },
    can: ({ item, kind }) => { hop(item, 6); kind === "volt" ? sound.fizz() : sound.clink(3); },
    floppy: ({ item }) => { hop(item, 5); sound.click(); },
    gameBox: ({ item }) => hop(item, 4),
    trophy: ({ item }) => { hop(item, 4); sound.chime(); },
    mouse: () => { sound.click(); setTimeout(sound.click, 90); screen.degauss(); },
    pad: () => sound.thud(0.6),
    case: ({ site }) => launch(site),
    // Bang on the desk and everything on it jumps.
    desk: (data, object, point) => {
      sound.thud(4);
      for (const item of items) {
        const gap = item.body.position.distanceTo(new Vec3(point.x, point.y, point.z));
        if (gap < 4 && !(item === yarn && brain.holding)) { item.body.wakeUp(); item.body.velocity.y += (4 - gap) * 1.3; item.body.angularVelocity.x += (Math.random() - 0.5) * 3; }
      }
    },
    wall: () => sound.thud(2),
  };

  // Pointer: a quick press is a click, anything else grabs and throws.
  const pointer = new Vector2(0, 0.1), ray = new Raycaster(), hoverPlane = new Plane(new Vector3(0, 1, 0), -1.25), backPlane = new Plane(new Vector3(0, 0, 1), 0.2), aim = new Vector3(0, 2, 8), spot = new Vector3();
  let press = null, drag = null, hovered = null, focused = null, pointerInside = false, steer = { x: 0, y: 0 };
  function aimAt(event) {
    const { left, top: up, width, height } = view.getBoundingClientRect();
    pointer.set(((event.clientX - left) / width) * 2 - 1, 1 - ((event.clientY - up) / height) * 2);
    steer = { x: pointer.x, y: pointer.y };
    ray.setFromCamera(pointer, camera);
  }
  function pick() {
    for (const hit of ray.intersectObjects(pickables, true)) {
      let object = hit.object;
      if (object.material?.visible === false) continue;
      while (object && !object.userData.action) object = object.parent;
      if (object) return { object, data: { ...object.userData, item: hit.object.userData.item ?? object.userData.item }, point: hit.point };
    }
  }
  // Over the desk, things float just above the surface. Higher up, they slide along an upright plane.
  function reachPoint() {
    if (ray.ray.intersectPlane(hoverPlane, spot) && spot.z > -0.2) return spot;
    ray.ray.intersectPlane(backPlane, spot);
    return spot;
  }
  function beginDrag() {
    const { item } = press.hit.data;
    drag = item;
    press = null;
    if (item === yarn) brain.grab();
    item.body.type = Body.DYNAMIC;
    item.body.wakeUp();
    item.thrown = false;
    html.classList.add("grabbing");
    sound.boing();
  }
  function endDrag() {
    if (!drag) return;
    const { velocity } = drag.body, speed = velocity.length();
    if (speed > 21) velocity.scale(21 / speed, velocity);
    if (speed > 4) drag.body.angularVelocity.set(velocity.z * 0.5, (Math.random() - 0.5) * 5, -velocity.x * 0.5);
    if (drag === yarn) brain.release();
    if (drag.site) {
      drag.thrown = true;
      const near = Math.hypot(drag.body.position.x - tx, drag.body.position.z - (tz + 2.2));
      if (near < 2.1) launch(drag.site);
    }
    drag = null;
    html.classList.remove("grabbing");
  }

  view.addEventListener("pointerdown", (event) => {
    if (event.button) return;
    sound.unlock();
    if (launching) return hurry();
    aimAt(event);
    const hit = pick();
    if (!hit) return;
    view.setPointerCapture(event.pointerId);
    press = { hit, x: event.clientX, y: event.clientY, time: performance.now() };
    if (hit.data.action === "key") { keyByCode[hit.data.code].held = true; screen.hurry(); pressKey(keyByCode[hit.data.code]); press.done = true; }
  });
  view.addEventListener("pointermove", (event) => {
    pointerInside = event.pointerType === "mouse";
    aimAt(event);
    if (press?.hit.data.action === "cat") {
      const rubbed = Math.hypot(event.clientX - press.x, event.clientY - press.y);
      if (rubbed > 4 && pick()?.data.action === "cat") { press.done = true; press.x = event.clientX; press.y = event.clientY; stroke(rubbed / 130); }
      return;
    }
    if (press?.hit.data.item && Math.hypot(event.clientX - press.x, event.clientY - press.y) > 6) beginDrag();
  });
  const release = () => {
    for (const key of board.keys) key.held = false;
    if (drag) endDrag();
    else if (press && !press.done) reactions[press.hit.data.action]?.(press.hit.data, press.hit.object, press.hit.point);
    press = null;
  };
  view.addEventListener("pointerup", release);
  view.addEventListener("pointercancel", () => { press = null; endDrag(); });
  view.addEventListener("pointerleave", () => (pointerInside = false));

  addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || launching) return;
    const key = keyByCode[event.code], typing = document.activeElement === document.body;
    if (!key || event.code === "Tab" || (!typing && /Enter|Space/.test(event.code))) return;
    sound.unlock();
    if (typing && /Space|Arrow|Slash|Quote|Backspace/.test(event.code)) event.preventDefault();
    key.held = true;
    screen.hurry();
    pressKey(key, event.shiftKey);
  });
  addEventListener("keyup", (event) => { if (keyByCode[event.code]) keyByCode[event.code].held = false; });
  addEventListener("blur", () => board.keys.forEach((key) => (key.held = false)));

  // Taskbar. The site buttons are the same links the simple page uses.
  document.querySelectorAll("#sites a").forEach((link, i) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      sound.unlock();
      launch(sites[i]);
    });
    const show = () => (focused = cases[i]), hide = () => (focused = focused === cases[i] ? null : focused);
    link.addEventListener("pointerenter", show);
    link.addEventListener("focus", show);
    link.addEventListener("pointerleave", hide);
    link.addEventListener("blur", hide);
  });
  function tidy() {
    brain.reset();
    for (const item of items) {
      if (item.crisp) { item.body.position.set(0, -40, 0); continue; }
      item.body.velocity.setZero();
      item.body.angularVelocity.setZero();
      item.body.position.copy(item.home.position);
      item.body.position.y += 0.5;
      item.body.quaternion.copy(item.home.quaternion);
      item.body.wakeUp();
      item.lost = 0;
      item.thrown = false;
    }
    if (swing.target) reactions.poster();
    if (screen.material.uniforms.power.value < 0.5) reactions.monitorPower();
    powered = true;
    trayTarget = 0;
    screen.say("All tidy. For now.");
    sound.chime();
  }
  document.querySelector("#tidy").addEventListener("click", (event) => { sound.unlock(); tidy(); event.currentTarget.blur(); });
  const mute = document.querySelector("#mute"), showMute = () => { mute.setAttribute("aria-pressed", sound.muted); mute.textContent = sound.muted ? "Sound off" : "Sound on"; };
  mute.addEventListener("click", (event) => { sound.unlock(); sound.setMuted(!sound.muted); showMute(); event.currentTarget.blur(); });
  showMute();
  const clockFace = document.querySelector("#clock"), tick = () => (clockFace.textContent = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
  tick();
  setInterval(tick, 10000);

  // Launching a site: the disc goes in, the screen loads, then a button opens the page.
  let launching = null;
  addEventListener("pageshow", (event) => { if (event.persisted) location.reload(); });
  const showPoint = (from) => new Vector3(tall ? -0.6 : lerp(from.x, tx, 0.45), tall ? 3.4 : 3.1, tall ? 4.2 : 3.2);

  async function launch(site) {
    if (launching) return hurry();
    const item = cases.find((entry) => entry.site === site), { object, disc, lid, body } = item;
    // Reduced motion skips straight to the button.
    launching = { site, item, zoom: 0, stage: "loading", rush: calm ? 1000 : 1 };
    endDrag();
    press = null;
    screen.abort();
    item.busy = true;
    body.type = Body.KINEMATIC;
    body.velocity.setZero();
    body.angularVelocity.setZero();
    if (body.position.y > 0.3) { body.position.copy(item.home.position); body.quaternion.copy(item.home.quaternion); }
    html.classList.add("launching");
    screen.say(`Loading ${site.name}...`);
    if (screen.material.uniforms.power.value < 0.5) reactions.monitorPower();
    powered = true;
    fanSpeed = 40;

    // Hold the case up and open it while the drive opens.
    const from = object.position.clone(), turned = object.quaternion.clone(), show = showPoint(from), facing = faceCamera(show, 0.62), slid = disc.position.x;
    trayTarget = 1;
    sound.tray();
    await tween(0.42, (t) => { object.position.lerpVectors(from, show, t); object.quaternion.slerpQuaternions(turned, facing, t); disc.position.x = lerp(slid, 0.06, t); });
    sound.click();
    await tween(0.34, (t) => (lid.rotation.z = t * 2.3));

    // Fly the disc to the tray while the case goes back down.
    scene.attach(disc);
    const discFrom = disc.position.clone(), spinFrom = disc.quaternion.clone(), flat = tower.root.quaternion.clone(), landing = tower.root.localToWorld(new Vector3(0, 3.74, 1.92 + 1.75 - 0.93));
    tween(0.7, (t) => { object.position.lerpVectors(show, body.position, t); object.quaternion.slerpQuaternions(facing, body.quaternion, t); lid.rotation.z = 2.3 * (1 - Math.min(1, t * 1.6)); });
    await tween(0.72, (t) => arc(disc, discFrom, landing, spinFrom, flat, t));
    tower.tray.attach(disc);
    sound.click();
    trayTarget = 0;
    sound.tray();
    await tween(0.42, () => {});
    sound.spin();

    // Loading screen
    screen.degauss();
    screen.splash(site, 0);
    tween(1.1, (t) => (launching.zoom = t));
    await tween(2.5, (t) => {
      screen.splash(site, Math.min(1, t * 1.02));
      tower.discLed.material.emissiveIntensity = Math.random() > 0.4 ? 2.5 : 0.2;
    }, (t) => t < 0.35 ? t * 1.3 : t < 0.6 ? 0.455 + (t - 0.35) * 0.5 : 0.58 + (t - 0.6) * 1.05);
    tower.discLed.material.emissiveIntensity = 2.5;
    launching.zoom = 1;
    launching.stage = "ready";
    launching.rush = calm ? 1000 : 1;
    screen.splash(site, 1, true);
    sound.chime();
    play.textContent = site.play;
    play.href = site.url;
    choices.style.setProperty("--accent", site.light);
    html.classList.add("playable");
    play.focus({ preventScroll: true });
  }

  // Clicking while it loads speeds things up instead of making people wait.
  function hurry() { if (launching?.stage === "loading") launching.rush = Math.max(launching.rush, 7); }

  const arcPoint = new Vector3(), twirl = new Quaternion(), upward = new Vector3(0, 1, 0);
  function arc(disc, from, to, turnFrom, turnTo, t) {
    arcPoint.lerpVectors(from, to, t);
    arcPoint.y += Math.sin(t * Math.PI) * 0.9;
    disc.position.copy(arcPoint);
    disc.quaternion.slerpQuaternions(turnFrom, turnTo, Math.min(1, t * 1.25)).multiply(twirl.setFromAxisAngle(upward, t * Math.PI * 4));
  }

  async function ejectDisc() {
    if (launching?.stage !== "ready") return;
    launching.stage = "ejecting";
    const { site, item } = launching, { object, disc, lid, body } = item;
    html.classList.remove("playable");
    screen.splash(null);
    screen.say(`Ejected ${site.name}.`);
    screen.degauss();
    trayTarget = 1;
    sound.tray();
    const show = showPoint(object.position), facing = faceCamera(show, 0.62), down = object.position.clone(), turned = object.quaternion.clone();
    tween(0.8, (t) => (launching.zoom = 1 - t));
    await tween(0.75, (t) => { object.position.lerpVectors(down, show, t); object.quaternion.slerpQuaternions(turned, facing, t); lid.rotation.z = Math.max(0, t * 2 - 1) * 2.3; });
    tower.discLed.material.emissiveIntensity = 0;
    scene.attach(disc);
    const from = disc.position.clone(), turnFrom = disc.quaternion.clone(), home = object.localToWorld(new Vector3(0.06, 0.012, 0));
    await tween(0.62, (t) => arc(disc, from, home, turnFrom, facing, t));
    object.attach(disc);
    disc.position.set(0.06, 0.012, 0);
    disc.quaternion.identity();
    sound.click();
    trayTarget = 0;
    sound.tray();
    await tween(0.5, (t) => { lid.rotation.z = 2.3 * (1 - Math.min(1, t * 1.6)); object.position.lerpVectors(show, body.position, t); object.quaternion.slerpQuaternions(facing, body.quaternion, t); });
    item.busy = false;
    item.lift = 0;
    body.type = Body.DYNAMIC;
    body.wakeUp();
    launching = null;
    html.classList.remove("launching");
  }
  eject.addEventListener("click", ejectDisc);
  addEventListener("keydown", (event) => { if (event.key === "Escape") ejectDisc(); });

  // Camera
  const base = new Vector3(), look = new Vector3(...layout.look), eye = new Vector3(), focus = new Vector3(), sway = { x: 0, y: 0 };
  function faceCamera(position, lean = 1) {
    const toward = base.clone().sub(position).normalize();
    const pitch = Math.asin(clamp(toward.z, -1, 1)) * lean + (1 - lean) * 0.9;
    return new Quaternion().setFromEuler(new Euler(Math.min(1.25, pitch), 0, -toward.x * 0.35));
  }
  let ratio = Math.min(devicePixelRatio, 2);
  function resize() {
    if (isTall() !== tall) return location.reload();
    const { clientWidth: width, clientHeight: height } = view;
    // A hidden or collapsed window has no size, which would poison every angle with NaN.
    if (!width || !height) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Back away until the whole desk fits both ways.
    const vertical = Math.tan(MathUtils.degToRad(camera.fov / 2)), reach = Math.max(layout.half / (vertical * camera.aspect), (tall ? 7.5 : 5.15) / vertical);
    base.set(0, Math.sin(layout.pitch) * reach, Math.cos(layout.pitch) * reach).add(look);
    camera.updateProjectionMatrix();
    camera.position.copy(base);
    camera.lookAt(look);
    const half = Math.atan(vertical * camera.aspect);
    for (const { side, body } of edges) {
      const inward = new Vector3(-side * Math.cos(half), 0, -Math.sin(half)).applyQuaternion(camera.quaternion);
      body.position.copy(base);
      body.quaternion.copy(new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), inward));
      body.aabbNeedsUpdate = true;
    }
  }
  resize();
  new ResizeObserver(resize).observe(view);

  let previous = 0;
  const target = new Vector3(), lifted = new Vector3(), liftedTurn = new Quaternion(), project = new Vector3();
  const place = (element, point) => {
    project.copy(point).project(camera);
    const width = view.clientWidth, half = element.offsetWidth / 2 + 8;
    element.style.translate = `${clamp((project.x * 0.5 + 0.5) * width, half, width - half)}px ${Math.max(element.offsetHeight + 8, (0.5 - project.y * 0.5) * view.clientHeight)}px`;
  };
  let ready = false, time = 0, slow = 0, frames = 0;
  setTimeout(() => (ready = true), 900);

  function frame(now) {
    const delta = clamp((now - previous) / 1000, 0.001, 0.05);
    previous = now;
    time += delta;

    // Drop quality once if the device cannot keep up.
    if (frames < 150 && ++frames > 30) { slow += delta; if (frames === 150 && slow / 120 > 0.03) { ratio = 1; sun.shadow.mapSize.set(1024, 1024); sun.shadow.map?.dispose(); sun.shadow.map = null; resize(); } }

    for (const entry of tweens) {
      entry.time += delta * (launching?.rush ?? 1);
      const t = Math.min(1, entry.time / entry.seconds);
      entry.step(entry.ease(t));
      if (t === 1) { tweens.delete(entry); entry.done(); }
    }
    for (const s of springs) {
      s.speed += ((s.target - s.value) * s.stiffness - s.speed * s.friction) * delta;
      s.value += s.speed * delta;
      s.apply(s.value);
    }

    // Camera drifts with the pointer for depth, and dives into the monitor on launch.
    sway.x = damp(sway.x, calm ? 0 : steer.x, 3, delta);
    sway.y = damp(sway.y, calm ? 0 : steer.y, 3, delta);
    eye.copy(base);
    eye.x += sway.x * 1.1;
    eye.y += sway.y * 0.5;
    focus.copy(look);
    if (launching?.zoom) {
      const t = launching.zoom, close = 1.62 / Math.tan(MathUtils.degToRad(camera.fov / 2)) / Math.min(1, camera.aspect * 0.76);
      eye.lerp(lifted.set(mx, 2.98, mz + 0.5 + close), t);
      focus.lerp(lifted.set(mx, 2.98, mz), t);
    }
    camera.position.copy(eye);
    camera.lookAt(focus);

    // Dragging pulls the body toward the pointer, so letting go throws it.
    ray.setFromCamera(pointer, camera);
    if (drag) {
      const to = reachPoint(), { body } = drag;
      body.wakeUp();
      body.velocity.set((clamp(to.x, -deskHalf + 0.4, deskHalf - 0.4) - body.position.x) * 13, (clamp(to.y, 0.3, 9) - body.position.y) * 13, (clamp(to.z, -1, deskFront + 1) - body.position.z) * 13);
      body.angularVelocity.scale(0.86, body.angularVelocity);
    }
    world.step(1 / 120, delta, 7);

    for (const item of items) {
      const { object, body } = item;
      if (item.busy) continue;
      // Anything that falls off the desk drops back in from above.
      if (body.position.y < -7 && !item.crisp) {
        item.lost += delta;
        if (item.lost > 0.6) {
          item.lost = 0;
          body.velocity.setZero();
          body.angularVelocity.set(1, 1, 0);
          body.position.set(item.home.position.x, 7, Math.max(item.home.position.z, 0.9));
          item.thrown = false;
        }
      }
      object.position.copy(body.position);
      object.quaternion.copy(body.quaternion);
    }

    // Hover: the case under the pointer lifts up and turns to face you.
    let hit = null;
    if (!drag && !launching && (pointerInside || press)) hit = pick();
    hovered = hit?.data.action === "case" ? hit.data.item : null;
    const chosen = hovered ?? (launching || drag ? null : focused);
    for (const item of cases) {
      item.stand.position.copy(item.body.position);
      item.stand.quaternion.copy(item.body.quaternion);
      if (item.busy) continue;
      item.disc.position.x = 0.06 + item.lift * 0.8;
      item.lift = damp(item.lift, item === chosen && item.body.position.y < 1.6 ? 1 : 0, 11, delta);
      if (item.lift < 0.002) { item.lift = 0; continue; }
      const { position } = item.object;
      lifted.copy(position).add(target.set(-position.x * 0.06, 1.35, 0.55));
      liftedTurn.copy(faceCamera(lifted, 0.9));
      position.lerp(lifted, item.lift);
      item.object.quaternion.slerp(liftedTurn, item.lift);
    }
    html.classList.toggle("grab", Boolean(hit?.data.item));
    html.classList.toggle("point", Boolean(hit && !hit.data.item && !/^(wall|sill|desk|pad)$/.test(hit.data.action)));
    const titled = chosen;
    tip.classList.toggle("on", Boolean(titled));
    if (titled) {
      if (tip.dataset.site !== titled.site.id) { tip.dataset.site = titled.site.id; tip.querySelector("b").textContent = titled.site.name; tip.querySelector("span").textContent = titled.site.text; tip.style.setProperty("--accent", titled.site.light); }
      place(tip, lifted.copy(titled.object.position).add(target.set(0, 1.15, 0.2)));
    }

    if (launching?.stage === "ready") {
      project.set(mx, 2.1, mz + 0.5).project(camera);
      choices.style.translate = `${(project.x * 0.5 + 0.5) * view.clientWidth}px ${(0.5 - project.y * 0.5) * view.clientHeight}px`;
    }

    // Machines
    trayOpen = damp(trayOpen, trayTarget, 9, delta);
    tower.tray.position.z = 1.92 + trayOpen * 1.75;
    fanSpeed = damp(fanSpeed, powered ? 9 : 0, 1.1, delta);
    tower.fan.rotation.z -= fanSpeed * delta;
    const lit = powered ? 1 : 0;
    tower.lights[0].material.emissiveIntensity = lit * 2;
    tower.lights[1].material.emissiveIntensity = lit * (Math.sin(time * 9) * Math.sin(time * 3.1) > 0.1 ? 2.4 : 0.15);
    tower.inside.material.color.setScalar(damp(tower.inside.material.color.r, lit ? 1 : 0.16, 6, delta));
    neon.intensity = damp(neon.intensity, lit * 9, 6, delta);
    if (lava) {
      lavaSpeed = damp(lavaSpeed, 1, 0.7, delta);
      lava.flow = (lava.flow ?? 0) + delta * lavaSpeed;
      lava.blobs.forEach((blob, i) => {
        const phase = lava.flow * (0.28 + i * 0.05) + i * 1.9, height = 0.5 - 0.5 * Math.cos(phase);
        blob.position.set(Math.sin(phase * 1.7 + i) * 0.07, 0.86 + height * 0.92, Math.cos(phase * 1.3) * 0.05);
        blob.scale.set(1 - height * 0.25, 1 + Math.abs(Math.sin(phase)) * 0.4, 1 - height * 0.25);
      });
    }
    for (const key of board.keys) {
      key.down = key.held ? 1 : Math.max(0, key.down - delta * 7);
      key.cap.position.y = key.rest - Math.min(1, key.down * 1.6) * 0.085;
    }
    {
      const { x, y, z } = mouse.body.position;
      if (Math.abs(x - mouse.lastX) + Math.abs(z - mouse.lastZ) > 0.002) { screen.moveCursor(760 + (x - mouseX) * 420, 560 + (z - mouseZ) * 420); }
      if (Math.abs(x - mouse.lastX) + Math.abs(y - mouse.lastY) + Math.abs(z - mouse.lastZ) !== 0) plugIn();
      mouse.lastX = x;
      mouse.lastY = y;
      mouse.lastZ = z;
    }
    screen.update(delta, time);

    petted = Math.max(0, petted - delta);
    if (!petted) { affection = Math.max(0, affection - delta * 0.6); remark = Math.min(remark, Math.floor(affection / 2)); }
    cat.goal.happy = petted ? 1 : 0;
    purrTime -= delta;
    if (petted && affection > 1 && purrTime < 0) { purrTime = 0.46; sound.purr(); heart(); }

    // The cat watches the yarn when it matters, and your pointer otherwise.
    brain.update(delta);
    if (!brain.holding && (cat.goal.excited || brain.mode === "chase")) target.copy(yarn.body.position);
    else if (cat.goal.speed > 1) target.copy(brain.position).add(aim.set(Math.sin(cat.root.rotation.y) * 5, 1, Math.cos(cat.root.rotation.y) * 5));
    else ray.ray.at(eye.distanceTo(cat.root.position) * 0.62, target);
    cat.update(delta, time, target, calm);
    bubbleTime -= delta;
    bubble.classList.toggle("on", bubbleTime > 0);
    if (bubbleTime > 0) place(bubble, lifted.copy(brain.position).add(target.set(0.2, 2.55, 0.3)));

    renderer.render(scene, camera);
  }
  renderer.compile(scene, camera);
  renderer.setAnimationLoop(frame);
  view.addEventListener("webglcontextlost", () => { renderer.setAnimationLoop(null); html.classList.remove("three"); });
  html.classList.add("ready");
  if (DEBUG) Object.assign(window, { desk: { items, cases, cat, brain, yarn, camera, scene, screen, board, tower, renderer, launch, screenPoint: (object) => { const p = object.getWorldPosition(new Vector3()).project(camera); return [(p.x * 0.5 + 0.5) * view.clientWidth, (0.5 - p.y * 0.5) * view.clientHeight]; }, get launching() { return launching; }, get frames() { return time; } } });
}

// Without working 3D, the page falls back to the plain version that is already in the HTML.
if (html.classList.contains("three")) start().catch((error) => { console.error(error); html.classList.remove("three"); });
