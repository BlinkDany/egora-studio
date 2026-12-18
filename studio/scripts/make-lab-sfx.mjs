#!/usr/bin/env node
/**
 * make-lab-sfx — sintetiza efectos de sonido de PRUEBA (WAV 48 kHz mono, 16 bits) para validar la
 * cadena de audio sin depender de bibliotecas externas. Deterministas (ruido con semilla fija).
 * Salida: public/assets/lab/audio/{pop,whoosh,boing}.wav. Solo laboratorio: no usar en piezas.
 */
import { mkdirSync, writeFileSync } from "node:fs";

const SR = 48000;
const outDir = "public/assets/lab/audio";
mkdirSync(outDir, { recursive: true });

let seed = 1234567;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;

const wav = (samples) => {
  const data = Buffer.alloc(samples.length * 2);
  samples.forEach((s, i) => data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, s)) * 32767), i * 2));
  const h = Buffer.alloc(44);
  h.write("RIFF", 0);
  h.writeUInt32LE(36 + data.length, 4);
  h.write("WAVEfmt ", 8);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(SR, 24);
  h.writeUInt32LE(SR * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write("data", 36);
  h.writeUInt32LE(data.length, 40);
  return Buffer.concat([h, data]);
};

const synth = (seconds, fn) => Array.from({ length: Math.round(seconds * SR) }, (_, i) => fn(i / SR, seconds));

// pop: barrido senoidal descendente con caída rápida.
let ph = 0;
const pop = synth(0.25, (t) => {
  const f = 900 * Math.exp(-t * 18) + 180;
  ph += (2 * Math.PI * f) / SR;
  return Math.sin(ph) * Math.exp(-t * 22) * 0.9;
});

// whoosh: ruido filtrado (paso bajo de 1 polo con corte variable) con envolvente en campana.
let lp = 0;
const whoosh = synth(0.5, (t, d) => {
  const env = Math.sin(Math.PI * (t / d)) ** 2;
  const cut = 0.02 + 0.25 * env;
  lp += cut * (rand() - lp);
  return lp * env * 2.2;
});

// boing: resorte (vibrato rápido que se amortigua).
let ph2 = 0;
const boing = synth(0.45, (t) => {
  const f = 220 + 140 * Math.sin(2 * Math.PI * 14 * t) * Math.exp(-t * 6);
  ph2 += (2 * Math.PI * f) / SR;
  return (Math.sin(ph2) + 0.3 * Math.sin(2 * ph2)) * Math.exp(-t * 7) * 0.7;
});

for (const [name, s] of Object.entries({ pop, whoosh, boing })) {
  writeFileSync(`${outDir}/${name}.wav`, wav(s));
  console.log(`✔ ${outDir}/${name}.wav (${(s.length / SR).toFixed(2)} s)`);
}
