import { ShaderMaterial } from "three";
import { canvas, texture, FONT, sites } from "./art.js";

const WIDTH = 1024, HEIGHT = 768;
const BIO = ["Mods, tools and odd little games, for", "people who can’t leave a game the way", "they found it."];

const CRT = {
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `
    uniform sampler2D map; uniform float time, wobble, power, lines; varying vec2 vUv;
    void main(){
      vec2 p = vUv * 2.0 - 1.0;
      p *= 1.05 + 0.035 * dot(p.yx, p.yx);
      p.x += wobble * 0.07 * sin(p.y * 9.0 + time * 31.0);
      p.y += wobble * 0.04 * sin(p.x * 7.0 - time * 23.0);
      vec2 uv = p * 0.5 + 0.5;
      float split = 0.0011 + wobble * 0.014;
      vec3 color = vec3(texture2D(map, uv + vec2(split, 0.0)).r, texture2D(map, uv).g, texture2D(map, uv - vec2(split, 0.0)).b);
      color = mix(color, color.gbr, wobble * 0.7);
      color *= 1.0 + 0.09 * lines * sin(uv.y * 880.0);
      color *= 1.0 + 0.10 * smoothstep(0.14, 0.0, abs(fract(uv.y + time * 0.11) - 0.5));
      color *= 0.985 + 0.015 * sin(time * 47.0);
      color *= 1.0 - 0.42 * pow(max(abs(p.x), abs(p.y)), 5.0);
      if (abs(p.x) > 1.0 || abs(p.y) > 1.0) color = vec3(0.004);
      float shine = smoothstep(0.25, 0.0, abs(vUv.x * 0.8 + vUv.y - 1.32)) * 0.05;
      color = mix(vec3(0.006, 0.008, 0.012), color, power) + shine;
      gl_FragColor = vec4(color, 1.0);
      #include <colorspace_fragment>
    }`,
};

export function makeScreen(logos) {
  const surface = canvas(WIDTH, HEIGHT), c = surface.getContext("2d"), map = texture(surface);
  const material = new ShaderMaterial({ ...CRT, uniforms: { map: { value: map }, time: { value: 0 }, wobble: { value: 0 }, power: { value: 1 }, lines: { value: 1 } } });
  const cursor = { x: 760, y: 560 };
  let typed = "", reply = "Throw things. The cat likes the yarn.", splash = null, dirty = true, blink = false;

  function desktop() {
    const back = c.createRadialGradient(WIDTH / 2, 330, 40, WIDTH / 2, 380, 720);
    back.addColorStop(0, "#2f6fe6");
    back.addColorStop(0.55, "#1543ad");
    back.addColorStop(1, "#071b58");
    c.fillStyle = back;
    c.fillRect(0, 0, WIDTH, HEIGHT);
    c.textAlign = "left";
    c.textBaseline = "alphabetic";
    c.shadowColor = "#9cc4ff";
    c.shadowBlur = 34;
    c.fillStyle = "#fff";
    c.font = `800 172px ${FONT}`;
    c.fillText("SDKMods", 82, 222);
    c.shadowBlur = 10;
    c.font = `600 45px ${FONT}`;
    BIO.forEach((line, i) => c.fillText(line, 90, 312 + i * 60));
    c.shadowBlur = 0;
    c.fillStyle = "#04103acc";
    c.beginPath();
    c.roundRect(72, 490, WIDTH - 144, 194, 14);
    c.fill();
    c.strokeStyle = "#7fb0ff";
    c.lineWidth = 4;
    c.stroke();
    c.font = `600 35px ${FONT}`;
    c.fillStyle = "#cfe0ff";
    c.fillText(reply, 100, 556);
    c.fillStyle = "#8dffa0";
    const prompt = `C:\\> ${typed}`;
    c.fillText(prompt, 100, 632);
    if (blink) c.fillRect(108 + c.measureText(prompt).width, 603, 19, 34);
    c.save();
    c.translate(cursor.x, cursor.y);
    c.fillStyle = "#fff";
    c.strokeStyle = "#0a0d14";
    c.lineWidth = 4;
    c.beginPath();
    [[0, 0], [0, 44], [11, 35], [19, 54], [28, 50], [20, 31], [34, 30]].forEach(([x, y]) => c.lineTo(x, y));
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();
  }

  function loading() {
    const { site, progress } = splash, logo = logos[site.id];
    const back = c.createRadialGradient(WIDTH / 2, 300, 20, WIDTH / 2, 340, 640);
    back.addColorStop(0, site.light);
    back.addColorStop(0.45, site.dark);
    back.addColorStop(1, "#000");
    c.fillStyle = back;
    c.fillRect(0, 0, WIDTH, HEIGHT);
    const pop = 1 - (1 - Math.min(1, progress * 4)) ** 3, size = 390 * pop;
    c.save();
    c.shadowColor = site.light;
    c.shadowBlur = 60;
    c.drawImage(logo, WIDTH / 2 - size / 2, 250 - size / 2, size, size);
    c.restore();
    c.textAlign = "center";
    c.textBaseline = "alphabetic";
    c.fillStyle = "#fff";
    c.font = `800 88px ${FONT}`;
    c.fillText(site.title, WIDTH / 2, 542);
    c.strokeStyle = "#fff";
    c.lineWidth = 5;
    c.strokeRect(192, 584, 640, 48);
    const blocks = 24, width = 624 / blocks;
    c.fillStyle = site.light;
    for (let i = 0; i < Math.floor(progress * blocks); i++) c.fillRect(200 + i * width, 592, width - 5, 32);
    c.fillStyle = "#e6ebf5";
    c.font = `600 34px ${FONT}`;
    c.fillText(progress >= 1 ? `Opening ${site.name}` : `${site.loading[Math.min(site.loading.length - 1, Math.floor(progress * site.loading.length))]}...`, WIDTH / 2, 690);
  }

  return {
    material,
    cursor,
    set lines(value) { material.uniforms.lines.value = value; },
    say(text) { reply = text; dirty = true; },
    type(character) { if (typed.length < 26) typed += character; dirty = true; },
    erase() { typed = typed.slice(0, -1); dirty = true; },
    enter() { const line = typed.trim().toLowerCase(); typed = ""; dirty = true; return line; },
    find: (line) => sites.find((site) => line === site.id || line === site.name || line === site.title.toLowerCase()),
    moveCursor(x, y) { cursor.x = Math.min(990, Math.max(0, x)); cursor.y = Math.min(730, Math.max(0, y)); dirty = true; },
    splash(site, progress) { splash = site && { site, progress }; dirty = true; },
    degauss() { material.uniforms.wobble.value = 1; },
    toggle() { const { power } = material.uniforms; power.value = power.value > 0.5 ? 0 : 1; return power.value; },
    update(delta, time) {
      const { uniforms } = material, lit = time % 1 < 0.55;
      uniforms.time.value = time % 1000;
      uniforms.wobble.value *= Math.exp(-delta * 3.6);
      if (lit !== blink) { blink = lit; dirty = true; }
      if (!dirty) return;
      dirty = false;
      splash ? loading() : desktop();
      map.needsUpdate = true;
    },
  };
}
