import { MathUtils, Vector3 } from "three";

const { clamp, damp, lerp } = MathUtils, RUN = 7.2, REACH = 1.05;

// Decides what the cat does: watch from the window, chase the yarn, carry it home, sulk when it is taken.
export function makeBrain({ cat, toy, home, area, keyboard, body, say, walkOnKeys, onCrash }) {
  const position = home.clone(), landing = new Vector3(clamp(home.x, -area.x, area.x), 0, area.near + 0.3), goal = new Vector3(), mouth = new Vector3(), last = position.clone();
  let mode = "home", heading = 0, leap = null, holding = false, sulk = 0, waiting = 0, stuck = 0, playing = false, wanted = false, keyTimer = 0, pounce = 0, step = 0, rest = 0, pace = 1;

  const jump = (to, height, seconds, then) => { leap = { from: position.clone(), to: to.clone(), height, seconds, time: 0, then }; };
  const turnTo = (angle, delta, rate = 12) => {
    const gap = MathUtils.euclideanModulo(angle - heading + Math.PI, Math.PI * 2) - Math.PI;
    heading += gap * (1 - Math.exp(-rate * delta));
  };
  const goDown = () => { cat.talk("chirp"); jump(landing, 0.9, 0.55, () => { mode = "chase"; stuck = 0; }); };

  function runTo(x, z, delta, near = 0.12) {
    goal.set(clamp(x, -area.x, area.x), 0, clamp(z, area.near, area.far));
    const dx = goal.x - position.x, dz = goal.z - position.z, gap = Math.hypot(dx, dz);
    if (gap < near) { cat.goal.speed = 0; return true; }
    const move = Math.min(gap, RUN * pace * delta * Math.min(1, 0.35 + gap));
    position.x += (dx / gap) * move;
    position.z += (dz / gap) * move;
    turnTo(Math.atan2(dx, dz), delta);
    cat.goal.speed = RUN * pace * Math.min(1, 0.35 + gap);
    return false;
  }

  function pickUp() {
    holding = true;
    wanted = false;
    toy.carry(true);
    cat.talk("chirp");
    say(["Got it!", "Mine!", "Yoink!"][Math.floor(Math.random() * 3)]);
    mode = "carry";
  }

  return {
    get holding() { return holding; },
    get mode() { return leap ? "leap" : mode; },
    position,
    // The visitor picked up the yarn.
    grab() {
      playing = true;
      wanted = true;
      waiting = 0;
      if (holding) {
        holding = false;
        toy.carry(false);
        sulk = 1.7;
        cat.talk("grumble");
        say(["Hey!!", "Rude.", "Give it back!"][Math.floor(Math.random() * 3)]);
        if (mode === "carry") mode = "chase";
      } else {
        cat.talk("chirp");
        say("!");
      }
    },
    release() { playing = false; waiting = 0; stuck = 0; },
    // Too much petting: off to help with the computer.
    mischief() {
      if (mode !== "home" || leap) return false;
      step = rest = 0;
      say("Time to work.");
      cat.talk("chirp");
      jump(landing, 0.9, 0.55, () => { mode = "mischief"; });
      return true;
    },
    // Back to the window with nothing to do, for tidying up.
    reset() {
      if (holding) toy.carry(false);
      holding = wanted = playing = false;
      sulk = 0;
      if (mode !== "home" || leap) { leap = null; mode = "return"; }
    },
    update(delta) {
      const yarn = toy.body.position, { goal: mood } = cat;
      sulk = Math.max(0, sulk - delta);
      waiting += delta;
      mood.angry = sulk > 0.25 ? 1 : 0;
      mood.excited = wanted && !sulk ? 1 : 0;

      if (leap) {
        leap.time += delta;
        const t = Math.min(1, leap.time / leap.seconds);
        position.lerpVectors(leap.from, leap.to, t);
        position.y = lerp(leap.from.y, leap.to.y, t) + Math.sin(t * Math.PI) * leap.height;
        mood.sit = 0;
        mood.speed = 3;
        if (Math.hypot(leap.to.x - leap.from.x, leap.to.z - leap.from.z) > 0.2) turnTo(Math.atan2(leap.to.x - leap.from.x, leap.to.z - leap.from.z), delta, 16);
        if (t === 1) { const { then } = leap; leap = null; then(); }
      } else if (mode === "home") {
        position.copy(home);
        turnTo(0, delta, 8);
        mood.speed = 0;
        mood.sit = wanted && !sulk ? 0.45 : 1;
        // Watch for a moment, then join in.
        if (wanted && !sulk && waiting > (playing ? 1.5 : 0.25)) goDown();
      } else if (mode === "mischief") {
        // Trot to the end of the keyboard, stroll across it and back, then sit on it.
        mood.sit = 0;
        const stops = [[keyboard.x + 2.7, 1], [keyboard.x - 2.1, 0.36], [keyboard.x + 0.1, 0.36]];
        if (step < stops.length) {
          const [x, speed] = stops[step];
          pace = speed;
          if (runTo(x, keyboard.z, delta) && ++step === 1) say("asdfghjkl;");
          pace = 1;
          if (step === stops.length) { onCrash(); say("Oops."); }
        } else {
          rest += delta;
          mood.speed = 0;
          mood.sit = 1;
          turnTo(0, delta, 7);
          if (rest > 3.4) { say("I fixed it."); mode = wanted ? "chase" : holding ? "carry" : "return"; }
        }
      } else if (mode === "chase") {
        mood.sit = 0;
        if (!wanted) mode = "return";
        else if (sulk) { mood.speed = 0; mood.sit = 0.8; turnTo(Math.atan2(yarn.x - position.x, yarn.z - position.z), delta); }
        else if (yarn.y < -0.6) { mood.speed = 0; mood.sit = 1; }
        else {
          const gap = Math.hypot(yarn.x - position.x, yarn.z - position.z);
          const there = runTo(yarn.x, yarn.z, delta, playing ? 0.9 : 0.75);
          if (there) turnTo(Math.atan2(yarn.x - position.x, yarn.z - position.z), delta);
          if (playing) {
            pounce -= delta;
            if (there && pounce < 0) { pounce = 0.7 + Math.random() * 0.7; jump(position, 0.75, 0.42, () => {}); }
          } else {
            stuck = there ? stuck + delta : 0;
            if ((gap < REACH && yarn.y < 1.3) || stuck > 0.9) pickUp();
          }
        }
      } else {
        // carry or return: run to the wall, then hop up to the sill
        mood.sit = 0;
        if (runTo(landing.x, landing.z, delta)) jump(home, 1.1, 0.6, () => { mode = "home"; waiting = 0; });
      }

      if (!leap && mode !== "home") {
        const over = Math.abs(position.x - keyboard.x) < keyboard.w && Math.abs(position.z - keyboard.z) < keyboard.d;
        position.y = damp(position.y, over ? 0.42 : 0, 16, delta);
        keyTimer -= delta;
        if (over && mood.speed && keyTimer < 0) { keyTimer = 0.11; walkOnKeys(position); }
      }
      cat.root.position.copy(position);
      cat.root.rotation.y = heading;

      // An invisible bumper that shoves cans and floppies aside.
      const active = mode !== "home" && position.y < 1.2;
      body.velocity.set((position.x - last.x) / delta, 0, (position.z - last.z) / delta);
      body.position.set(position.x, active ? position.y + 0.6 : -50, position.z);
      last.copy(position);

      if (holding) {
        cat.mouthPoint.getWorldPosition(mouth);
        toy.follow(mouth, delta);
      }
    },
  };
}
