#!/usr/bin/env node
/**
 * voice — narración con proveedores intercambiables. Las composiciones SOLO leen el manifiesto que esto
 * produce, así que cambiar de proveedor (Kokoro → Azure → grabación propia) no toca el código audiovisual.
 *
 * Uso (desde studio/):
 *   npm run voice -- <Pieza> [--provider kokoro] [--voice em_alex] [--speed 1.1] [--out-name narracion]
 *
 * Entrada:  src/compositions/<Pieza>/narracion.guion.json  { lines: [{ id, text, pausa?, pronunciacion? }] }
 * Salida:   public/voice/<Pieza>/<out-name>.wav   (líneas concatenadas con sus pausas)
 *           public/voice/<Pieza>/<out-name>.json  manifiesto: proveedor, voz, licencia, duración y, por línea,
 *           inicio/fin reales (s) y palabras con tiempos (reparto por sílabas dentro del tramo con voz real).
 *
 * Proveedores:
 *   kokoro   Kokoro-82M local (tools/voice/providers/kokoro.py en tools/voice/.venv). Preparación: tools/voice/README.md
 *   gemini   Gemini TTS (gemini-3.8-flash-tts, API Interactions, nivel gratuito). Clave GEMINI_API_KEY en
 *            tools/voice/.env(.txt). Estilo de interpretación aprobado en EF01 (muestra 04, voz Achird).
 *   azure    NO implementado: requiere autorización y cuenta (ver docs/estrategia/audio-y-voz.md).
 *   archivo  Grabación propia: NO implementado aún (requiere alineación local por palabra).
 */
import { execFileSync } from "node:child_process";
import { clave } from "./nube/claves.mjs";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const piece = args[0];
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
if (!piece) {
  console.error(
    "Uso: npm run voice -- <Pieza> [--provider kokoro] [--voice em_alex] [--speed 1.1]",
  );
  process.exit(1);
}
const provider = opt("provider", "kokoro");
const voice = opt("voice", "em_alex");
const speed = Number(opt("speed", "1.1"));
const outName = opt("out-name", "narracion");

const guion = JSON.parse(
  readFileSync(`src/compositions/${piece}/narracion.guion.json`, "utf8"),
);
const outDir = `public/voice/${piece}`;
const cache = path.resolve(
  `tools/voice/.cache/lineas/${piece}-${voice}-${speed}`,
);
mkdirSync(outDir, { recursive: true });

// ---------------------------------------------------------------- síntesis por línea (proveedor)
const LICENSES = {
  kokoro: {
    license: "propio",
    author: "EGORA Studio — voz sintética local",
    source:
      "Kokoro-82M v1.0 (pesos Apache-2.0) vía kokoro-onnx 0.6.1 (MIT); fonemas espeak-ng es-419",
    aiTool: "Kokoro-82M",
    notes: "Voz generada con IA: etiquetar en la plataforma y en el copy.",
  },
  gemini: {
    license: "generada (Gemini API, Términos adicionales de la API de Gemini)",
    author: "Voz sintética de Google Gemini TTS, generada por EGORA Studio",
    source:
      "gemini-3.8-flash-tts vía API Interactions (nivel gratuito); voz precompilada, sin clonación",
    aiTool: "Gemini TTS",
    notes:
      "Google no reclama la propiedad del audio generado; uso comercial permitido según los términos. En el nivel gratuito Google puede usar las entradas y salidas para mejorar sus productos (no enviar datos sensibles). Voz generada con IA: etiquetar en la plataforma y en el copy.",
  },
};
/** Estilo aprobado (muestra 04). El texto se envía literal; la interpretación va en speech_metadata. */
const ESTILO_GEMINI =
  "warm, soft and friendly; curious and conversational, like a young Latin American content creator telling a friend something cool; neutral Latin American Spanish accent";
const geminiLinea = async (text, file) => {
  for (let intento = 0; intento < 6; intento++) {
    const r = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/interactions",
      {
        method: "POST",
        headers: {
          "x-goog-api-key": clave("GEMINI_API_KEY"),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: opt("model", "gemini-3.8-flash-tts"),
          input: [
            {
              type: "user_input",
              content: [
                {
                  type: "text",
                  text,
                  annotations: [
                    { type: "speech_metadata", style: ESTILO_GEMINI },
                  ],
                },
              ],
            },
          ],
          response_format: { type: "audio" },
          generation_config: { speech_config: [{ voice }] },
        }),
      },
    );
    if (r.status === 429 || r.status >= 500) {
      console.log(`  … ${r.status}, reintento en 30 s`);
      await new Promise((ok) => setTimeout(ok, 30000));
      continue;
    }
    if (!r.ok)
      throw new Error(`Gemini ${r.status}: ${(await r.text()).slice(0, 300)}`);
    const j = await r.json();
    const audio = (j.steps ?? [])
      .flatMap((st) => st.content ?? [])
      .find((c) => c.type === "audio" && c.data);
    if (!audio) throw new Error("Gemini: respuesta sin audio");
    const buf = Buffer.from(audio.data, "base64");
    if (buf.subarray(0, 4).toString() !== "RIFF")
      throw new Error("Gemini: se esperaba WAV");
    writeFileSync(file, buf);
    return;
  }
  throw new Error(
    "Gemini: límite de peticiones del nivel gratuito; reintentar más tarde",
  );
};
if (provider === "kokoro") {
  const py =
    process.platform === "win32"
      ? "tools/voice/.venv/Scripts/python.exe"
      : "tools/voice/.venv/bin/python";
  if (!existsSync(py))
    throw new Error("Falta el entorno de Kokoro: ver tools/voice/README.md");
  const spec = path.join(cache, "spec.json");
  mkdirSync(cache, { recursive: true });
  writeFileSync(
    spec,
    JSON.stringify({
      lines: guion.lines,
      voice,
      speed,
      lang: guion.lang ?? "es-419",
      out: cache,
    }),
  );
  execFileSync(py, ["tools/voice/providers/kokoro.py", spec], {
    stdio: "inherit",
    env: { ...process.env, PYTHONIOENCODING: "utf-8" },
  });
} else if (provider === "gemini") {
  mkdirSync(cache, { recursive: true });
  for (const line of guion.lines) {
    const file = path.join(cache, `${line.id}.wav`);
    if (existsSync(file) && !args.includes("--fresh")) continue;
    console.log(`  gemini/${voice}: ${line.id}`);
    await geminiLinea(line.text, file);
  }
} else {
  console.error(
    `Proveedor «${provider}» no disponible todavía (requiere autorización o implementación).`,
  );
  process.exit(2);
}

// ---------------------------------------------------------------- utilidades WAV (PCM 16 bits mono)
const readWav = (file) => {
  const b = readFileSync(file);
  let p = 12;
  let sr = 24000;
  let data = null;
  while (p < b.length) {
    const id = b.toString("ascii", p, p + 4);
    const size = b.readUInt32LE(p + 4);
    if (id === "fmt ") sr = b.readUInt32LE(p + 12);
    if (id === "data") data = b.subarray(p + 8, p + 8 + size);
    p += 8 + size + (size % 2);
  }
  const s = new Float32Array(data.length / 2);
  for (let i = 0; i < s.length; i++) s[i] = data.readInt16LE(i * 2) / 32768;
  return { sr, s };
};
const writeWav = (file, sr, s) => {
  const data = Buffer.alloc(s.length * 2);
  s.forEach((v, i) =>
    data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32767), i * 2),
  );
  const h = Buffer.alloc(44);
  h.write("RIFF", 0);
  h.writeUInt32LE(36 + data.length, 4);
  h.write("WAVEfmt ", 8);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(sr, 24);
  h.writeUInt32LE(sr * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write("data", 36);
  h.writeUInt32LE(data.length, 40);
  writeFileSync(file, Buffer.concat([h, data]));
};

/** Tramo con voz (umbral de energía en ventanas de 10 ms). */
const speechSpan = (s, sr) => {
  const w = Math.round(sr * 0.01);
  const rms = [];
  for (let i = 0; i + w <= s.length; i += w) {
    let e = 0;
    for (let j = 0; j < w; j++) e += s[i + j] ** 2;
    rms.push(Math.sqrt(e / w));
  }
  const thr = Math.max(...rms) * 0.06;
  const a = rms.findIndex((r) => r > thr);
  const b = rms.length - 1 - [...rms].reverse().findIndex((r) => r > thr);
  return [Math.max(0, a) * w, Math.min(s.length, (b + 1) * w)];
};

/** Pausas reales (≥ 0,2 s por debajo del 5 % del nivel máximo) dentro de una línea, en segundos. */
const silences = (s, sr) => {
  const w = Math.round(sr * 0.01);
  const rms = [];
  for (let i = 0; i + w <= s.length; i += w) {
    let e = 0;
    for (let j = 0; j < w; j++) e += s[i + j] ** 2;
    rms.push(Math.sqrt(e / w));
  }
  const thr = Math.max(...rms) * 0.05;
  const out = [];
  for (let i = 0; i < rms.length; i++) {
    let j = i;
    while (j < rms.length && rms[j] < thr) j++;
    if (j - i >= 20) out.push([i / 100, j / 100]);
    if (j > i) i = j;
  }
  return out;
};

/** Peso aproximado de una palabra = número de núcleos vocálicos (sílabas) + pausa por puntuación. */
const syllables = (w) =>
  Math.max(
    1,
    (w.toLowerCase().match(/[aeiouáéíóúü]+/g) ?? []).length +
      (provider === "kokoro" && /^api/i.test(w) ? 2 : 0),
  );
const punctPause = (w) =>
  /[.!?…]$/.test(w) ? 1.2 : /[,;:]$/.test(w) ? 0.7 : 0;

// ---------------------------------------------------------------- ensamblado + manifiesto
const lines = [];
const chunks = [];
let t = Number(guion.inicio ?? 0.15);
let sr = 24000;
chunks.push(new Float32Array(Math.round(t * sr)));
for (const line of guion.lines) {
  const w = readWav(path.join(cache, `${line.id}.wav`));
  sr = w.sr;
  const [a, b] = speechSpan(w.s, sr);
  const seg = w.s.subarray(a, b);
  const start = t;
  const end = t + seg.length / sr;
  const words = line.text.split(/\s+/).filter(Boolean);
  // Cada signo de puntuación se ancla a la pausa real más cercana; dentro de cada frase, reparto por sílabas.
  const gaps = silences(seg, sr);
  const est = words.map((x) => syllables(x) + punctPause(x));
  const estTotal = est.reduce((x, y) => x + y, 0);
  const timed = [];
  const flush = (phrase, from, to) => {
    const sum = phrase.reduce((x, y) => x + syllables(y), 0);
    let c = from;
    for (const x of phrase) {
      const d = ((to - from) * syllables(x)) / sum;
      timed.push({
        text: x,
        start: +(start + c).toFixed(3),
        end: +(start + c + d).toFixed(3),
      });
      c += d;
    }
  };
  let phrase = [];
  let from = 0;
  let acc = 0;
  words.forEach((x, i) => {
    phrase.push(x);
    acc += est[i];
    if (!punctPause(x) || i === words.length - 1) return;
    const guess = ((end - start) * acc) / estTotal;
    const gap = gaps
      .filter(([a, b]) => a > from && Math.abs((a + b) / 2 - guess) < 0.6)
      .sort(
        (p, q) =>
          Math.abs((p[0] + p[1]) / 2 - guess) -
          Math.abs((q[0] + q[1]) / 2 - guess),
      )[0];
    if (!gap) return; // sin pausa audible: la frase continúa
    flush(phrase, from, gap[0]);
    phrase = [];
    from = gap[1];
  });
  flush(phrase, from, end - start);
  lines.push({
    id: line.id,
    text: line.text,
    start: +start.toFixed(3),
    end: +end.toFixed(3),
    words: timed,
  });
  chunks.push(seg);
  const pause = Number(line.pausa ?? 0.35);
  chunks.push(new Float32Array(Math.round(pause * sr)));
  t = end + pause;
}
const totalLen = chunks.reduce((x, y) => x + y.length, 0);
const all = new Float32Array(totalLen);
let o = 0;
for (const ch of chunks) {
  all.set(ch, o);
  o += ch.length;
}
// Normalización de pico a −1 dBFS (la sonoridad final se controla en la mezcla y en verify).
let peak = 0;
for (const v of all) peak = Math.max(peak, Math.abs(v));
const g = peak > 0 ? 0.89 / peak : 1;
for (let i = 0; i < all.length; i++) all[i] *= g;

writeWav(`${outDir}/${outName}.wav`, sr, all);
const manifest = {
  piece,
  provider,
  voice,
  speed,
  lang: guion.lang ?? "es-419",
  audio: `voice/${piece}/${outName}.wav`,
  duration: +(all.length / sr).toFixed(3),
  wordTiming:
    "frases ancladas a las pausas reales de la voz; palabras estimadas por sílabas dentro de cada frase",
  license: LICENSES[provider],
  lines,
};
writeFileSync(
  `${outDir}/${outName}.json`,
  JSON.stringify(manifest, null, 2) + "\n",
);
console.log(
  `✔ ${outDir}/${outName}.wav (${manifest.duration} s, ${lines.length} líneas) + manifiesto`,
);
