export const prefs = {
  master: 65,
  music: 35,
  effects: 75,
  announce: true,
  shake: true,
  reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
  contrast: false,
};
try {
  Object.assign(prefs, JSON.parse(localStorage.getItem("boom1") || "{}"));
} catch {}
export function save() {
  try {
    localStorage.setItem("boom1", JSON.stringify(prefs));
  } catch {}
  mix();
  document.body.classList.toggle("still", prefs.reduced);
  document.body.classList.toggle("contrast", prefs.contrast);
}
let ctx: AudioContext | undefined,
  beat = 0;
let musicBus: GainNode, sfxBus: GainNode;
function mix() {
  if (!ctx || !musicBus) return;
  musicBus.gain.setTargetAtTime(
    (prefs.music * prefs.master) / 10000,
    ctx.currentTime,
    0.015,
  );
  sfxBus.gain.setTargetAtTime(
    (prefs.effects * prefs.master) / 10000,
    ctx.currentTime,
    0.015,
  );
}
export function unlock() {
  if (!window.AudioContext) return;
  try {
    if (!ctx) {
      ctx = new AudioContext();
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -10;
      limiter.knee.value = 6;
      limiter.ratio.value = 12;
      limiter.attack.value = 0.002;
      limiter.release.value = 0.15;
      limiter.connect(ctx.destination);
      musicBus = ctx.createGain();
      sfxBus = ctx.createGain();
      for (const bus of [musicBus, sfxBus]) {
        bus.gain.value = 0;
        bus.connect(limiter);
      }
      mix();
    }
    if (ctx.state !== "running") void ctx.resume().catch(() => {});
  } catch {
    /* Retry on the next user gesture if construction was blocked. */
  }
}
function tone(
  hz: number,
  len: number,
  amp: number,
  type: OscillatorType = "sine",
  delay = 0,
  end = hz,
  music = false,
) {
  if (!ctx || ctx.state !== "running" || document.hidden) return;
  const t = ctx.currentTime + delay,
    g = ctx.createGain(),
    o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(hz, t);
  o.frequency.exponentialRampToValueAtTime(end, t + len);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(amp, t + 0.009);
  g.gain.exponentialRampToValueAtTime(0.00001, t + len);
  o.connect(g).connect(music ? musicBus : sfxBus);
  o.start(t);
  o.stop(t + len);
}
export function blast(big = false) {
  tone(180, big ? 0.72 : 0.38, 0.78, "sine", 0, 33);
  texture(big ? 0.65 : 0.34, 750, 0.7);
  tone(86, 0.42, 0.3, "triangle", 0.06, 38);
}
function texture(len: number, hz: number, volume: number, delay = 0) {
  if (!ctx || ctx.state !== "running" || document.hidden) return;
  const n = Math.floor(ctx.sampleRate * len),
    buf = ctx.createBuffer(1, n, ctx.sampleRate),
    d = buf.getChannelData(0);
  let v = 0;
  for (let i = 0; i < n; i++)
    d[i] = (v = v * 0.75 + Math.random() * 0.5 - 0.25) * (1 - i / n) ** 4;
  const s = ctx.createBufferSource(),
    g = ctx.createGain();
  s.buffer = buf;
  g.gain.value = volume;
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = hz;
  s.connect(filter).connect(g).connect(sfxBus);
  s.start(ctx.currentTime + delay);
}
const cues = {
  tap: [610],
  select: [520, 780],
  draw: [880, 1320],
  X: [390, 780],
  O: [294, 440],
  warn: [810],
  score: [330, 495, 660, 990],
  combo: [392, 494, 587, 784, 988, 1174],
  win: [330, 440, 554, 660, 880, 1108, 1320],
  loss: [392, 370, 294, 196],
  phase: [165, 330, 495, 660],
  deny: [680, 340, 170],
  call: [220, 330, 440],
};
export function sound(k: keyof typeof cues | number) {
  const a =
    typeof k === "number"
      ? ([
          [175, 87],
          [523, 784, 1046],
          [440, 330, 660],
          [1100, 1450, 1900],
          [330, 440, 660],
          [123, 72],
          [587, 392],
          [294, 370, 440, 587],
          [880, 660, 880],
          [392, 784],
          [440, 880, 440, 880],
          [147, 110, 73],
        ][k] ?? cues.select)
      : cues[k];
  // Signature sweeps and textures underneath the pitched motif.
  switch (k) {
    case 0:
      tone(1750, 0.19, 0.16, "triangle", 0, 80);
      texture(0.19, 2400, 0.6);
      break;
    case 1:
      tone(180, 0.46, 0.21, "sine", 0, 733);
      tone(1040, 0.6, 0.1, "sine", 0.1, 1050);
      break;
    case 2:
      tone(740, 0.28, 0.16, "sine", 0, 220);
      tone(220, 0.28, 0.16, "sine", 0.08, 740);
      break;
    case 3:
      texture(0.52, 6200, 1.3);
      for (let n = 0; n < 5; n++)
        tone(1650 + n * 230, 0.26, 0.07, "sine", n * 0.045);
      break;
    case 4:
      tone(72, 0.44, 0.33, "triangle", 0, 330);
      texture(0.38, 1900, 0.56);
      break;
    case 5:
      for (let n = 0; n < 4; n++) {
        texture(0.24, 380 + n * 100, 0.9, n * 0.07);
        tone(95, 0.25, 0.24, "triangle", n * 0.07, 44);
      }
      break;
    case 6:
      for (const f of [105, 109]) tone(f, 0.38, 0.16, "triangle", 0, f * 6);
      break;
    case 7:
      for (let i = 0; i < 4; i++)
        tone(300 + i * 90, 0.17, 0.13, "triangle", 0.08 * i, 200);
      break;
    case 8:
      tone(333, 0.68, 0.15, "sine", 0, 740);
      tone(337, 0.68, 0.13, "sine", 0, 730);
      break;
    case 9:
      texture(0.22, 3300, 0.8);
      tone(1210, 0.4, 0.12, "sine", 0.13);
      break;
    case 10:
      for (const d of [0, 0.16]) {
        tone(350, 0.23, 0.41, "sine", d, 59);
        texture(0.13, 1700, 0.7, d);
      }
      break;
    case 11:
      tone(85, 0.8, 0.25, "sawtooth", 0, 35);
      texture(0.85, 1500, 1, 0.09);
      break;
    case "deny":
      texture(0.28, 3700, 0.85);
      tone(520, 0.26, 0.3, "triangle", 0, 52);
      break;
    case "warn":
      tone(140, 0.1, 0.25, "sine", 0, 75);
      tone(1010, 0.08, 0.08, "sine", 0.105);
      break;
    case "combo":
    case "score":
    case "phase":
    case "win":
    case "loss": {
      const finale = k === "win" || k === "loss";
      tone(
        k === "loss" ? 196 : 110,
        finale ? 1.2 : 0.66,
        0.35,
        "triangle",
        0,
        k === "loss" ? 49 : 110,
      );
      texture(0.58, 2600, 0.56);
      if (k === "phase") tone(95, 0.7, 0.27, "sine", 0, 660);
      if (finale || k === "combo")
        a.forEach((f, i) => tone(f / 2, 0.66, 0.17, "sine", 0.09 + i * 0.106));
      break;
    }
    case "X":
    case "O":
      tone(k === "X" ? 215 : 160, 0.14, 0.28, "sine", 0, 55);
      break;
    case "draw":
    case "select":
      texture(0.16, 2600, 0.52);
      break;
  }
  a.forEach((f, i) =>
    tone(
      f,
      a.length > 2 ? 0.38 : 0.17,
      0.21,
      "triangle",
      i * (k === "win" ? 0.115 : 0.06),
      f * 1.04,
    ),
  );
}
export function music(get: () => number) {
  function tick() {
    const p = get();
    if (p >= 0 && ctx?.state === "running" && !document.hidden && prefs.music) {
      const n = beat++ % 64,
        root = [110, 87.31, 130.81, 98][Math.floor(n / 16)];
      if (n % 4 === 0) tone(135, 0.23, 0.55, "sine", 0, 43, true);
      if (n % 4 === 2 || n % 8 === 0)
        tone(root / 2, 0.32, 0.45, "triangle", 0, root / 2, true);
      if (n % 4 === 1 || (p > 0 && n % 4 === 3))
        tone(
          root * [2, 3, 4, 3, 4.5, 4, 3, 2][Math.floor(n / 2) % 8],
          0.33,
          0.16,
          "sine",
          0,
          undefined,
          true,
        );
      if (p === 2 && n % 2 === 0)
        tone(4900, 0.045, 0.04, "triangle", 0, 1500, true);
    }
    setTimeout(tick, [155, 135, 112][p] || 200);
  }
  tick();
}
