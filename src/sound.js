// Every sound is synthesized, so there are no audio files to load.
let ctx, out, noiseBuffer;
export let muted = false;
try { muted = localStorage.muted === "1"; } catch {}

export function setMuted(value) {
  muted = value;
  try { localStorage.muted = value ? "1" : "0"; } catch {}
  if (out) out.gain.value = value ? 0 : 0.35;
}

// Browsers only allow audio after a gesture, so this is called from pointer and key handlers.
export function unlock() {
  if (!ctx) {
    ctx = new AudioContext();
    out = ctx.createGain();
    out.gain.value = muted ? 0 : 0.35;
    out.connect(ctx.destination);
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") ctx.resume();
}

function envelope(volume, attack, length, at) {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  gain.connect(out);
  return gain;
}

function tone(type, from, to, length, volume = 0.3, delay = 0) {
  if (!ctx || muted) return;
  const at = ctx.currentTime + delay, osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(from, at);
  osc.frequency.exponentialRampToValueAtTime(to, at + length);
  osc.connect(envelope(volume, 0.005, length, at));
  osc.start(at);
  osc.stop(at + length);
}

function noise(filter, from, to, length, volume = 0.3, delay = 0, q = 1) {
  if (!ctx || muted) return;
  const at = ctx.currentTime + delay, source = ctx.createBufferSource(), biquad = ctx.createBiquadFilter();
  source.buffer = noiseBuffer;
  source.loop = true;
  biquad.type = filter;
  biquad.Q.value = q;
  biquad.frequency.setValueAtTime(from, at);
  biquad.frequency.exponentialRampToValueAtTime(to, at + length);
  source.connect(biquad).connect(envelope(volume, 0.004, length, at));
  source.start(at, Math.random() * 0.5);
  source.stop(at + length);
}

function voice(notes, length, volume) {
  if (!ctx || muted) return;
  const at = ctx.currentTime, osc = ctx.createOscillator(), vowel = ctx.createBiquadFilter();
  osc.type = "sawtooth";
  vowel.type = "bandpass";
  vowel.Q.value = 2.5;
  notes.forEach(([time, pitch, formant], i) => {
    const method = i ? "exponentialRampToValueAtTime" : "setValueAtTime";
    osc.frequency[method](pitch, at + time * length);
    vowel.frequency[method](formant, at + time * length);
  });
  osc.connect(vowel).connect(envelope(volume, 0.06, length, at));
  osc.start(at);
  osc.stop(at + length);
}

export const key = () => { noise("bandpass", 2600, 1500, 0.035, 0.5, 0, 2); tone("square", 190, 110, 0.03, 0.08); };
export const click = () => noise("bandpass", 3600, 2400, 0.025, 0.5, 0, 3);
export const thud = (force = 1) => { tone("sine", 150, 60, 0.12, Math.min(0.5, 0.12 * force)); noise("lowpass", 900, 200, 0.08, Math.min(0.4, 0.1 * force)); };
export const clink = (force = 1) => { tone("triangle", 2100, 1500, 0.12, Math.min(0.25, 0.06 * force)); tone("sine", 3300, 2900, 0.08, Math.min(0.15, 0.04 * force)); };
export const crunch = () => { for (let i = 0; i < 5; i++) noise("highpass", 2500, 4500, 0.05, 0.35, i * 0.045); };
export const fizz = () => noise("highpass", 7000, 3000, 0.9, 0.25);
export const beep = (pitch = 880) => tone("square", pitch, pitch, 0.09, 0.09);
export const degauss = () => { tone("sawtooth", 62, 50, 0.9, 0.3); noise("lowpass", 300, 80, 0.7, 0.3); };
export const tray = () => { noise("bandpass", 500, 800, 0.45, 0.25, 0, 4); tone("sawtooth", 90, 120, 0.45, 0.06); };
export const spin = () => { noise("bandpass", 300, 2400, 1.8, 0.2, 0, 3); for (let i = 0; i < 7; i++) noise("bandpass", 1400, 900, 0.03, 0.4, 0.5 + i * 0.17 + Math.random() * 0.08, 5); };
export const paper = () => noise("bandpass", 3000, 5200, 0.16, 0.3, 0, 0.8);
export const boing = () => tone("sine", 240, 560, 0.16, 0.2);
export const chime = () => [523, 659, 784, 1047].forEach((pitch, i) => tone("triangle", pitch, pitch, 0.5, 0.16, i * 0.09));
export const meow = () => voice([[0, 520, 700], [0.25, 820, 1700], [0.6, 700, 1200], [1, 430, 600]], 0.55, 0.8);
export const purr = () => { for (let i = 0; i < 11; i++) noise("lowpass", 240, 120, 0.034, 0.75, i * 0.042); };
export const crash = () => { tone("square", 196, 196, 0.5, 0.12); tone("square", 277, 277, 0.5, 0.12); noise("lowpass", 1200, 100, 0.3, 0.4); };
export const chirp = () => voice([[0, 600, 1200], [0.5, 950, 2000], [1, 1150, 2200]], 0.2, 0.6);
export const grumble = () => voice([[0, 300, 600], [0.4, 380, 1000], [1, 190, 450]], 0.65, 0.9);

// A short chiptune loop for the desk speakers. Returns a stop function.
export function playTune(onBeat) {
  const lead = [0, 7, 12, 7, 3, 10, 15, 10, -2, 5, 10, 5, 2, 9, 14, 9], bass = [0, 0, 3, 3, -2, -2, 2, 2];
  let step = 0;
  const timer = setInterval(() => {
    const pitch = 330 * 2 ** (lead[step % 16] / 12);
    tone("square", pitch, pitch, 0.12, 0.06);
    if (step % 2 === 0) {
      const low = 82.5 * 2 ** (bass[(step >> 1) % 8] / 12);
      tone("triangle", low, low, 0.2, 0.22);
      noise(step % 4 ? "highpass" : "lowpass", step % 4 ? 6000 : 200, step % 4 ? 5000 : 60, 0.07, 0.25);
      onBeat();
    }
    step++;
  }, 140);
  return () => clearInterval(timer);
}
