#!/usr/bin/env node
/**
 * make-music — música de fondo PROPIA de EGORA Studio (síntesis determinista, sin muestras ni loops de
 * terceros). Licencia: propia (EGORA Technologies). WAV 48 kHz, 16 bits, estéreo.
 *
 * Uso: npm run music -- [nombre] [--seconds 34] [--bpm 100] [--end 29.8]
 * Salida: public/audio/music/<nombre>.wav  (por defecto «curioso-100»)
 *
 * Diseño para narración: electrónica ligera y curiosa (Fa mayor, Fmaj7–Dm7–B♭maj7–C), pluck y pad con paso
 * bajo (dejan libre la franja 1–4 kHz de la voz), bajo y bombo suaves, hi-hat discreto. Introducción de 2
 * compases sin batería y final en acorde de tónica que se apaga en los últimos 2,4 s.
 */
import { mkdirSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const opt = (n, d) => {
  const i = args.indexOf(`--${n}`);
  return i >= 0 ? args[i + 1] : d;
};
const name = args[0] && !args[0].startsWith("--") ? args[0] : "curioso-100";
const SECONDS = Number(opt("seconds", "34"));
/** --end <s>: ajusta el tempo (≈ --bpm) para que el acorde final caiga exactamente en ese instante (p. ej. la firma). */
const END = opt("end", null);
const BPM = END
  ? (240 * Math.round(Number(END) / (240 / Number(opt("bpm", "100"))))) /
    Number(END)
  : Number(opt("bpm", "100"));
const SR = 48000;
const BEAT = 60 / BPM;
const BAR = BEAT * 4;
const N = Math.round(SECONDS * SR);
const L = new Float32Array(N);
const R = new Float32Array(N);

let seed = 20261213;
const rand = () =>
  ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);

/** Suma un evento mono con paneo (−1…1) generado muestra a muestra. */
const add = (start, dur, pan, fn) => {
  const s0 = Math.round(start * SR);
  const n = Math.min(Math.round(dur * SR), N - s0);
  const gl = Math.cos(((pan + 1) * Math.PI) / 4);
  const gr = Math.sin(((pan + 1) * Math.PI) / 4);
  const st = {};
  for (let i = 0; i < n; i++) {
    const v = fn(i / SR, st);
    L[s0 + i] += v * gl;
    R[s0 + i] += v * gr;
  }
};
const lp = (st, k, x, fc) => {
  const a = Math.exp((-2 * Math.PI * fc) / SR);
  st[k] = (1 - a) * x + a * (st[k] ?? 0);
  return st[k];
};

// Progresión (un compás por acorde): notas del pad (oct. 4), arpegio (oct. 5) y raíz del bajo.
const CHORDS = [
  { pad: [53, 57, 60, 64], arp: [65, 69, 72, 76, 72, 69, 65, 72], bass: 41 }, // Fmaj7
  { pad: [50, 53, 57, 60], arp: [62, 65, 69, 72, 69, 65, 62, 69], bass: 38 }, // Dm7
  { pad: [50, 53, 57, 58], arp: [58, 62, 65, 69, 65, 62, 58, 65], bass: 34 }, // B♭maj7
  { pad: [48, 52, 55, 60], arp: [60, 64, 67, 72, 67, 64, 60, 67], bass: 36 }, // C
];
const bars = END
  ? Math.round(Number(END) / BAR)
  : Math.floor((SECONDS - BAR) / BAR); // luego, acorde final
const INTRO = 2;

for (let b = 0; b < bars; b++) {
  const t0 = b * BAR;
  const ch = CHORDS[b % 4];
  const drums = b >= INTRO;
  // Pad: senos ligeramente desafinados L/R, ataque lento.
  for (const m of ch.pad) {
    for (const [pan, det] of [
      [-0.6, 0.9985],
      [0.6, 1.0015],
    ]) {
      const f = hz(m) * det;
      add(t0, BAR + 0.5, pan, (t) => {
        const e =
          Math.min(1, t / 0.45) *
          Math.min(1, Math.max(0, (BAR + 0.5 - t) / 0.5));
        return (
          0.028 *
          e *
          (Math.sin(2 * Math.PI * f * t) + 0.18 * Math.sin(4 * Math.PI * f * t))
        );
      });
    }
  }
  // Arpegio en corcheas: pluck suave con paso bajo; alterna paneo.
  ch.arp.forEach((m, i) => {
    const f = hz(m);
    const vel = i % 2 === 0 ? 1 : 0.72;
    add(t0 + i * (BEAT / 2), 0.7, i % 2 ? 0.35 : -0.35, (t, st) => {
      const raw =
        Math.sin(2 * Math.PI * f * t) +
        0.35 * Math.sin(4 * Math.PI * f * t) +
        0.12 * Math.sin(6 * Math.PI * f * t);
      return (
        0.15 *
        vel *
        Math.exp(-t / 0.2) *
        Math.min(1, t / 0.004) *
        lp(st, "a", raw, 3200)
      );
    });
  });
  // Bajo: raíz en el 1 y en el «y» del 2 (síncopa amable).
  if (b >= 1) {
    for (const at of [0, BEAT * 1.5, BEAT * 2.5]) {
      const f = hz(ch.bass + 12);
      add(t0 + at, 0.55, 0, (t) => {
        const e = Math.min(1, t / 0.006) * Math.exp(-t / 0.32);
        return (
          0.15 *
          e *
          (Math.sin(2 * Math.PI * f * t) + 0.25 * Math.sin(4 * Math.PI * f * t))
        );
      });
    }
  }
  if (drums) {
    // Bombo suave en 1 y 3.
    for (const at of [0, BEAT * 2]) {
      add(t0 + at, 0.3, 0, (t, st) => {
        st.ph =
          (st.ph ?? 0) + (2 * Math.PI * (45 + 75 * Math.exp(-t / 0.03))) / SR;
        return 0.24 * Math.exp(-t / 0.12) * Math.sin(st.ph);
      });
    }
    // Hi-hat en contratiempos (ruido con paso alto).
    for (let k = 0; k < 4; k++) {
      add(t0 + k * BEAT + BEAT / 2, 0.08, 0.25, (t, st) => {
        const x = rand();
        return 0.05 * Math.exp(-t / 0.022) * (x - lp(st, "h", x, 7000));
      });
    }
    // Shaker muy leve en semicorcheas 2 y 4 de cada tiempo (textura).
    for (let k = 0; k < 8; k++) {
      add(t0 + k * (BEAT / 2) + BEAT / 4, 0.05, -0.3, (t, st) => {
        const x = rand();
        return 0.014 * Math.exp(-t / 0.015) * (x - lp(st, "s", x, 9000));
      });
    }
  }
}
// Acorde final de tónica (Fmaj9 abierto) que se apaga.
const tEnd = bars * BAR;
for (const [m, pan] of [
  [41, 0],
  [53, -0.4],
  [57, 0.4],
  [60, -0.2],
  [64, 0.2],
  [67, 0],
]) {
  const f = hz(m);
  add(tEnd, SECONDS - tEnd, pan, (t) => {
    const e = Math.min(1, t / 0.01) * Math.exp(-t / 0.9);
    return (
      0.06 *
      e *
      (Math.sin(2 * Math.PI * f * t) + 0.2 * Math.sin(4 * Math.PI * f * t))
    );
  });
}

// Normalización de pico a −3 dBFS (la sonoridad final se fija en la mezcla).
let peak = 0;
for (let i = 0; i < N; i++)
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const g = peak > 0 ? 0.708 / peak : 1;
const data = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
  data.writeInt16LE(
    Math.round(Math.max(-1, Math.min(1, L[i] * g)) * 32767),
    i * 4,
  );
  data.writeInt16LE(
    Math.round(Math.max(-1, Math.min(1, R[i] * g)) * 32767),
    i * 4 + 2,
  );
}
const h = Buffer.alloc(44);
h.write("RIFF", 0);
h.writeUInt32LE(36 + data.length, 4);
h.write("WAVEfmt ", 8);
h.writeUInt32LE(16, 16);
h.writeUInt16LE(1, 20);
h.writeUInt16LE(2, 22);
h.writeUInt32LE(SR, 24);
h.writeUInt32LE(SR * 4, 28);
h.writeUInt16LE(4, 32);
h.writeUInt16LE(16, 34);
h.write("data", 36);
h.writeUInt32LE(data.length, 40);
mkdirSync("public/audio/music", { recursive: true });
writeFileSync(`public/audio/music/${name}.wav`, Buffer.concat([h, data]));
console.log(
  `✔ public/audio/music/${name}.wav (${SECONDS} s, ${BPM.toFixed(1)} BPM, ${bars} compases + final)`,
);
