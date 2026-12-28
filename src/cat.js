import { CapsuleGeometry, ConeGeometry, CylinderGeometry, Group, MathUtils, MeshBasicMaterial, SphereGeometry, TorusGeometry, Vector3 } from "three";
import { canvas, texture } from "./art.js";
import { mesh, paint } from "./models.js";
import * as sound from "./sound.js";

const ORANGE = [246, 148, 56], STRIPE = [202, 94, 22], CREAM = [255, 241, 220];
const { lerp, clamp, damp } = MathUtils;

// Paints a sphere by asking for a colour at each direction, so markings never show a seam.
function furTexture(pick) {
  const width = 512, height = 256;
  return texture(canvas(width, height, (c) => {
    const image = c.createImageData(width, height);
    for (let y = 0, i = 0; y < height; y++) {
      const theta = ((y + 0.5) / height) * Math.PI;
      for (let x = 0; x < width; x++, i += 4) {
        const phi = ((x + 0.5) / width) * Math.PI * 2;
        const color = pick(-Math.cos(phi) * Math.sin(theta), Math.cos(theta), Math.sin(phi) * Math.sin(theta));
        const grain = (Math.sin(x * 12.9 + y * 78.2) * 43758.5) % 1 * 7;
        image.data.set([color[0] + grain, color[1] + grain, color[2] + grain, 255], i);
      }
    }
    c.putImageData(image, 0, 0);
  }));
}

const bodyFur = () => furTexture((x, y, z) => {
  if (-0.8 * y + 0.6 * z > 0.7 + 0.05 * Math.sin(x * 14)) return CREAM;
  const band = Math.sin(z * 11 + Math.sin(x * 5) * 0.5);
  return y > -0.35 && band > 0.62 + (0.35 - Math.min(0.35, y + 0.35)) ? STRIPE : ORANGE;
});

const headFur = () => furTexture((x, y, z) => {
  if (z > 0 && (x / 0.52) ** 2 + ((y + 0.42) / 0.4) ** 2 < 1) return CREAM;
  if (z > -0.3 && y > 0.42 && [0, 0.24, -0.24].some((at) => Math.abs(x - at * (1.3 - y * 0.3)) < 0.055 * (1.7 - y))) return STRIPE;
  if (Math.abs(x) > 0.72 && z > -0.2 && z < 0.62 && Math.abs(Math.sin(y * 11 + 0.6)) > 0.86 && y < 0.3 && y > -0.5) return STRIPE;
  return ORANGE;
});

const eyeIris = () => texture(canvas(256, 256, (c) => {
  const fill = c.createLinearGradient(0, 40, 0, 220);
  fill.addColorStop(0, "#1f8a35");
  fill.addColorStop(0.45, "#53d04c");
  fill.addColorStop(1, "#b8ff7a");
  c.fillStyle = fill;
  c.fillRect(0, 0, 256, 256);
}));

export function makeCat() {
  const orange = paint("#f69438", 0.85), stripe = paint("#ca5e16", 0.85), cream = paint("#fff1dc", 0.85), pink = paint("#f28f95", 0.6), ink = paint("#17181d", 0.25);
  const ball = (x, y, z, material, outline = 0.022) => mesh(new SphereGeometry(1, 40, 28).scale(x, y, z), material, { outline });
  const at = (object, x, y, z) => (object.position.set(x, y, z), object);

  const root = new Group(), rig = new Group(), torso = new Group(), head = new Group();
  root.add(rig);
  rig.add(torso, head);
  torso.add(ball(0.68, 0.64, 0.9, paint(null, 0.9, { map: bodyFur() })));

  // Head
  head.add(ball(0.68, 0.57, 0.58, paint(null, 0.9, { map: headFur() })));
  for (const side of [-1, 1]) {
    head.add(at(ball(0.2, 0.15, 0.15, cream, 0), side * 0.12, -0.2, 0.49));
    const ear = at(new Group(), side * 0.4, 0.4, -0.02);
    ear.add(at(mesh(new ConeGeometry(0.27, 0.52, 28).scale(1, 1, 0.55), orange, { outline: 0.022 }), 0, 0.2, 0));
    ear.add(at(mesh(new ConeGeometry(0.17, 0.36, 24).scale(1, 1, 0.4), pink, { outline: 0 }), 0, 0.17, 0.09));
    ear.name = `ear${side}`;
    head.add(ear);
    for (let i = 0; i < 3; i++) {
      const whisker = at(mesh(new CylinderGeometry(0.007, 0.003, 0.55, 5).translate(0, 0.27, 0), ink, { outline: 0, cast: false }), side * 0.27, -0.17 - i * 0.045, 0.52);
      whisker.rotation.set(0.35, 0, -side * (1.35 + i * 0.17));
      head.add(whisker);
    }
    for (let i = 0; i < 2; i++) {
      const tuft = at(mesh(new ConeGeometry(0.09, 0.26, 12), orange, { outline: 0.02 }), side * 0.63, -0.1 - i * 0.13, 0.05);
      tuft.rotation.z = -side * (1.75 + i * 0.3);
      head.add(tuft);
    }
  }
  head.add(at(ball(0.16, 0.1, 0.12, cream, 0), 0, -0.34, 0.41));
  head.add(at(ball(0.065, 0.045, 0.045, pink, 0.012), 0, -0.1, 0.62));
  const smile = new Group();
  for (const side of [-1, 1]) smile.add(at(mesh(new TorusGeometry(0.075, 0.011, 8, 20, Math.PI), ink, { outline: 0, cast: false }), side * 0.075, -0.2, 0.625));
  smile.children.forEach((arc) => (arc.rotation.z = Math.PI));
  const mouth = at(ball(0.13, 0.14, 0.09, paint("#7a1f2b", 0.6), 0.014), 0, -0.29, 0.53);
  mouth.add(at(ball(0.08, 0.05, 0.05, pink, 0), 0, -0.07, 0.05));
  head.add(smile, mouth);

  const irisMap = eyeIris(), eyes = [-1, 1].map((side) => {
    const eye = at(new Group(), side * 0.255, 0.07, 0.485);
    eye.rotation.set(-0.08, side * 0.34, 0);
    eye.scale.z = 0.62;
    eye.add(at(ball(0.218, 0.24, 0.17, ink, 0), 0, 0, -0.028));
    eye.add(ball(0.195, 0.215, 0.18, paint(null, 0.45, { map: irisMap, envMapIntensity: 0.3 }), 0.03));
    const pupil = at(ball(0.1, 0.135, 0.05, ink, 0), 0, 0, 0.152), lid = mesh(new SphereGeometry(0.222, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), orange, { outline: 0 });
    pupil.add(at(mesh(new SphereGeometry(0.042, 12, 10), new MeshBasicMaterial({ color: "#fff" }), { outline: 0, cast: false }), -0.035, 0.05, 0.05));
    eye.add(pupil, lid);
    head.add(eye);
    return { eye, pupil, lid, side };
  });

  // Legs pivot at the hip. The first two are the front pair.
  const legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([side, front]) => {
    const pivot = new Group();
    pivot.add(at(mesh(new CapsuleGeometry(0.17, 0.32, 6, 18), orange, { outline: 0.022 }), 0, -0.2, 0));
    pivot.add(at(ball(0.2, 0.14, 0.26, cream), 0, -0.46, 0.06));
    for (const toe of [-0.07, 0.07]) pivot.add(at(mesh(new CapsuleGeometry(0.009, 0.08, 3, 6), ink, { outline: 0, cast: false }), toe, -0.45, 0.315));
    const haunch = front < 0 ? at(ball(0.3, 0.38, 0.42, orange), 0, -0.02, 0) : null;
    if (haunch) pivot.add(haunch);
    rig.add(pivot);
    return { pivot, side, front, haunch };
  });

  const tail = new Group(), links = [];
  let parent = tail;
  for (let i = 0; i < 9; i++) {
    const link = new Group();
    link.position.y = i ? 0.17 : 0;
    link.add(at(mesh(new CapsuleGeometry(0.115 - i * 0.003, 0.15, 6, 16), i > 7 ? cream : i % 2 ? stripe : orange, { outline: 0.022 }), 0, 0.08, 0));
    parent.add(link);
    links.push(link);
    parent = link;
  }
  rig.add(tail);

  const mouthPoint = at(new Group(), 0, -0.56, 0.74);
  head.add(mouthPoint);
  root.traverse((object) => (object.userData.action = "cat"));

  const pose = { sit: 1, phase: 0, speed: 0, excited: 0, angry: 0, happy: 0, yaw: 0, pitch: 0, blink: 0, nextBlink: 2, talk: 0, squish: 0, reach: 0 };
  const goal = { sit: 1, speed: 0, excited: 0, angry: 0, happy: 0 };
  const looking = new Vector3();

  return {
    root, goal, mouthPoint, pose,
    talk(kind = "meow") { pose.talk = kind === "grumble" ? 0.75 : 0.6; sound[kind](); },
    squish() { pose.squish = 1; },
    // target is a world position for the cat to look at.
    update(delta, time, target, calm) {
      for (const name of ["sit", "excited", "angry", "happy"]) pose[name] = damp(pose[name], goal[name], 9, delta);
      pose.speed = damp(pose.speed, goal.speed, 12, delta);
      pose.phase += delta * (4 + pose.speed * 3.1) * (pose.speed > 0.1 ? 1 : 0);
      pose.talk = Math.max(0, pose.talk - delta);
      pose.squish = Math.max(0, pose.squish - delta * 2.4);
      const { sit, excited, angry } = pose, stride = clamp(pose.speed / 5, 0, 1), alive = calm ? 0 : 1;
      const breathe = Math.sin(time * 2.1) * 0.012 * alive, wiggle = Math.sin(time * 17) * 0.07 * excited * (1 - stride) * alive;
      const bounce = Math.abs(Math.sin(pose.phase)) * 0.13 * stride;

      rig.position.y = bounce;
      rig.rotation.z = wiggle * 0.5;
      const squash = Math.sin(pose.squish * Math.PI * 3) * pose.squish * 0.12;
      rig.scale.set(1 + squash, 1 - squash, 1 + squash);

      torso.position.set(wiggle * 0.6, lerp(0.76, 0.82, sit) + breathe, lerp(0, -0.12, sit));
      torso.rotation.x = lerp(Math.sin(pose.phase * 2) * 0.05 * stride, -0.92, sit);
      torso.scale.set(1 + breathe + sit * 0.09, 1 + breathe, 1 - sit * 0.06);
      head.position.set(0, lerp(1.24, 1.72, sit) + breathe * 1.6 + Math.sin(pose.phase * 2) * 0.03 * stride, lerp(0.86, 0.36, sit));

      legs.forEach(({ pivot, side, front, haunch }, i) => {
        const swing = Math.sin(pose.phase + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.85 * stride;
        if (front > 0) {
          pivot.position.set(side * lerp(0.31, 0.25, sit), 0.6, lerp(0.5, 0.42, sit));
          pivot.rotation.x = swing;
        } else {
          pivot.position.set(side * lerp(0.33, 0.5, sit), lerp(0.6, 0.36, sit), lerp(-0.46, -0.12, sit));
          pivot.rotation.x = lerp(swing, -1.25, sit);
          pivot.rotation.y = lerp(0, side * 0.42, sit);
          haunch.scale.setScalar(lerp(0.72, 1, sit));
        }
      });

      const flick = (excited * 7 + angry * 9 + 1.7) * alive;
      tail.position.set(0, lerp(0.92, 0.24, sit), lerp(-0.78, -0.72, sit));
      tail.rotation.set(lerp(-0.7, -1.45, sit), 0, lerp(0, -0.95, sit));
      links.forEach((link, i) => {
        link.rotation.z = Math.sin(time * flick - i * 0.55) * (0.09 + excited * 0.1 + angry * 0.12) * alive - sit * (i > 1 ? 0.13 : 0);
        link.rotation.x = lerp(0.12 + excited * 0.03, i > 3 ? 0.3 : 0.08, sit);
      });

      // Head and eyes follow the target. The eyes lead, the head catches up.
      looking.copy(target);
      rig.worldToLocal(looking).sub(head.position);
      const yaw = Math.atan2(looking.x, looking.z), pitch = Math.atan2(-looking.y, Math.hypot(looking.x, looking.z));
      pose.yaw = damp(pose.yaw, clamp(yaw, -0.95, 0.95) * 0.8, 6, delta);
      pose.pitch = damp(pose.pitch, clamp(pitch, -0.5, 0.75) * 0.7, 6, delta);
      head.rotation.set(pose.pitch - pose.happy * 0.16, pose.yaw, wiggle * 0.6 + Math.sin(time * 0.9) * 0.025 * alive + Math.sin(time * 5.5) * 0.13 * pose.happy * alive);

      if (time > pose.nextBlink) { pose.blink = 1; pose.nextBlink = time + 2 + Math.random() * 4; }
      pose.blink = Math.max(0, pose.blink - delta * 6);
      const closed = Math.sin(pose.blink * Math.PI), happy = angry < 0.3 ? Math.max(pose.happy, pose.squish > 0 ? 1 : 0) : 0;
      for (const { eye, pupil, lid, side } of eyes) {
        const dx = clamp((yaw - pose.yaw) * 0.11, -0.065, 0.065) - side * 0.02, dy = clamp((pose.pitch - pitch) * 0.1, -0.055, 0.055);
        pupil.position.set(dx, dy, 0.152 - (Math.abs(dx) + Math.abs(dy)) * 0.22);
        pupil.scale.setScalar(1 + excited * 0.28 - angry * 0.32);
        eye.scale.x = eye.scale.y = 1 + excited * 0.09;
        lid.rotation.x = lerp(-0.98 + angry * 1.08, 1.42, Math.max(closed, happy * 0.9));
        lid.rotation.z = side * angry * 0.42;
      }
      for (const side of [-1, 1]) {
        const ear = head.getObjectByName(`ear${side}`), twitch = Math.max(0, Math.sin(time * 0.8 + side) - 0.985) * 14 * alive;
        ear.rotation.z = -side * (0.33 + angry * 0.75 + twitch);
        ear.rotation.x = -0.1 - angry * 0.55 + excited * 0.12;
      }
      const open = pose.talk > 0 ? Math.sin(Math.min(1, pose.talk / 0.5) * Math.PI) : 0;
      mouth.visible = open > 0.05;
      mouth.scale.set(1, Math.max(0.1, open), 1);
      smile.visible = !mouth.visible;
      smile.scale.y = 1 - angry * 1.7;
      smile.position.y = -angry * 0.37;
    },
  };
}
