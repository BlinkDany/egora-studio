#!/usr/bin/env node
/**
 * make-sfx — biblioteca de efectos de sonido PROPIA de EGORA Studio (síntesis determinista, sin muestras de
 * terceros). WAV 48 kHz, 16 bits, estéreo (ligera apertura). Licencia: propia (EGORA Technologies).
 * Salida: public/audio/sfx/<nombre>.wav. Uso: npm run sfx
 * Cada efecto es corto, sin cola larga, pensado para mezclar 6–10 dB por debajo de la voz.
 */
import { mkdirSync, writeFileSync } from "node:fs";

const SR = 48000;
const outDir = "public/audio/sfx";
mkdirSync(outDir, { recursive: true });

let seed = 20261212;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;

const wav = (L, R) => {
  const n = L.length;
  const data = Buffer.alloc(n * 4);
  for (let i = 0; i < n; i++) {
    data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i])) * 32767), i * 4);
    data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i])) * 32767), i * 4 + 2);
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
  return Buffer.concat([h, data]);
};

/** Genera `seconds` de audio mono con un oscilador con estado. */
const render = (seconds, fn) => {
  const n = Math.round(seconds * SR);
  const out = new Float32Array(n);
  const st = {};
  for (let i = 0; i < n; i++) out[i] = fn(i / SR, st, i);
  return out;
};

/** Filtro paso bajo de un polo (estado interno). */
const lp = (st, key, x, cutoff) => {
  const a = Math.exp((-2 * Math.PI * cutoff) / SR);
  st[key] = (1 - a) * x + a * (st[key] ?? 0);
  return st[key];
};
const hp = (st, key, x, cutoff) => x - lp(st, key, x, cutoff);
const osc = (st, key, f, shape = Math.sin) => {
  st[key] = (st[key] ?? 0) + (2 * Math.PI * f) / SR;
  return shape(st[key]);
};
const env = (t, a, d) => (t < a ? t / a : Math.exp(-(t - a) / d));

/** Normaliza a un pico, aplica micro-fundidos y abre en estéreo con un retardo leve. */
const finish = (mono, peak = 0.89, width = 0.0006) => {
  let m = 0;
  for (const s of mono) m = Math.max(m, Math.abs(s));
  const g = m > 0 ? peak / m : 1;
  const fade = Math.round(0.004 * SR);
  const L = new Float32Array(mono.length);
  const R = new Float32Array(mono.length);
  const d = Math.round(width * SR);
  for (let i = 0; i < mono.length; i++) {
    const f = Math.min(1, i / fade, (mono.length - 1 - i) / fade);
    L[i] = mono[i] * g * f;
    R[i] = (i >= d ? mono[i - d] : 0) * g * f;
  }
  return [L, R];
};

const sfx = {
  // Aparición: burbuja con barrido ascendente corto.
  pop: render(0.18, (t, st) => osc(st, "o", 380 + 900 * (1 - Math.exp(-t * 40))) * env(t, 0.002, 0.045)),
  // Golpe de énfasis: grave con transitorio (impacto de rótulo).
  impacto: render(0.45, (t, st) => {
    const body = osc(st, "o", 55 + 90 * Math.exp(-t * 30)) * env(t, 0.001, 0.14);
    const click = lp(st, "n", rand(), 2500) * env(t, 0.0005, 0.012);
    return body * 0.9 + click * 0.6;
  }),
  // Transición: ruido filtrado con barrido (whoosh).
  whoosh: render(0.55, (t, st) => {
    const c = 300 + 3500 * Math.sin(Math.PI * Math.min(1, t / 0.55)) ** 2;
    return hp(st, "h", lp(st, "l", rand(), c), 150) * Math.sin(Math.PI * Math.min(1, t / 0.55)) ** 1.5;
  }),
  // Desplazamiento corto (bandeja): whoosh breve y más agudo.
  swish: render(0.3, (t, st) => hp(st, "h", lp(st, "l", rand(), 1200 + 6000 * (t / 0.3)), 600) * Math.sin((Math.PI * t) / 0.3) ** 2),
  // Choque contra la puerta: golpe sordo de madera.
  golpe: render(0.3, (t, st) => {
    const knock = osc(st, "o", 140 * Math.exp(-t * 6)) * env(t, 0.001, 0.05);
    return knock + lp(st, "n", rand(), 900) * env(t, 0.0005, 0.02) * 0.8;
  }),
  // Rebote cómico suave (resorte).
  rebote: render(0.42, (t, st) => osc(st, "o", 260 + 120 * Math.sin(t * 2 * Math.PI * 14) * Math.exp(-t * 5)) * env(t, 0.003, 0.14) * 0.8),
  // Papel: comanda que se arranca o se mueve.
  papel: render(0.28, (t, st) => {
    const grain = rand() * (rand() > 0.6 ? 1 : 0.2);
    return hp(st, "h", lp(st, "l", grain, 5000), 900) * env(t, 0.004, 0.08);
  }),
  // Campana de mesón: parciales inarmónicos con decaimiento.
  campana: render(1.3, (t, st) => {
    const parts = [
      [1320, 1, 0.55],
      [2640 * 1.0, 0.35, 0.35],
      [3570, 0.25, 0.22],
      [5130, 0.12, 0.12],
    ];
    let s = 0;
    parts.forEach(([f, a, d], k) => (s += osc(st, "p" + k, f) * a * env(t, 0.001, d)));
    return s;
  }),
  // Plato que se apoya: clink cerámico.
  plato: render(0.5, (t, st) => {
    let s = 0;
    [[2200, 1, 0.09], [3350, 0.6, 0.06], [5100, 0.3, 0.04]].forEach(([f, a, d], k) => (s += osc(st, "p" + k, f) * a * env(t, 0.0008, d)));
    return s + lp(st, "n", rand(), 3000) * env(t, 0.0005, 0.01) * 0.4;
  }),
  // Etiqueta o interfaz: clic seco.
  clic: render(0.06, (t, st) => (osc(st, "o", 1800) * 0.6 + hp(st, "h", rand(), 2000) * 0.5) * env(t, 0.0004, 0.008)),
  // Revelado de concepto: chime de dos notas (lavanda sonora).
  chime: render(0.9, (t, st) => {
    const n1 = osc(st, "a", 1046.5) * env(t, 0.002, 0.25);
    const n2 = t > 0.09 ? osc(st, "b", 1568) * env(t - 0.09, 0.002, 0.35) : 0;
    return (n1 + n2 * 0.9) * 0.7;
  }),
  // Datos enviándose: tic digital.
  tic: render(0.09, (t, st) => osc(st, "o", 2600 - 800 * (t / 0.09), (x) => Math.sign(Math.sin(x)) * 0.5) * env(t, 0.001, 0.02)),
  // Moneda: tintineo metálico con dos golpes.
  moneda: render(0.7, (t, st) => {
    let s = 0;
    for (const at of [0, 0.16]) {
      if (t < at) continue;
      const u = t - at;
      [[3900, 1], [5850, 0.5], [7300, 0.3]].forEach(([f, a], k) => (s += osc(st, `p${at}${k}`, f) * a * env(u, 0.0005, 0.12) * (at ? 0.6 : 1)));
    }
    return s;
  }),
  // Firma de EGORA: acorde suave ascendente (sin melodía reconocible).
  firma: render(1.6, (t, st) => {
    let s = 0;
    [[523.25, 0], [659.25, 0.07], [783.99, 0.14], [1046.5, 0.21]].forEach(([f, at], k) => {
      if (t >= at) s += (osc(st, "s" + k, f) + 0.25 * osc(st, "h" + k, f * 2)) * env(t - at, 0.01, 0.5);
    });
    return lp(st, "l", s, 4000) * 0.5;
  }),
};

for (const [name, mono] of Object.entries(sfx)) {
  const [L, R] = finish(mono);
  writeFileSync(`${outDir}/${name}.wav`, wav(L, R));
}
console.log(`✔ ${Object.keys(sfx).length} SFX en ${outDir}: ${Object.keys(sfx).join(", ")}`);
