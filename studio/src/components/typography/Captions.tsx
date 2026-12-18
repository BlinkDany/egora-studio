/**
 * Captions — subtítulos por palabra para formato vertical (reels/TikTok).
 * Reutilizable: recibe palabras con tiempos en frames. Las agrupa en bloques cortos (máx. `maxWords`)
 * y resalta la palabra activa. Los tiempos pueden venir de una transcripción local (whisper.cpp vía
 * @remotion/captions) o, en previsualización, de `estimateWords()` sobre el guion.
 */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { brand, fontFamily } from "../../theme";

export type TimedWord = { text: string; from: number; to: number };

/** Reparte el texto de cada frase de forma uniforme en su ventana (solo previsualización). */
export const estimateWords = (
  lines: readonly { text: string; from: number; to: number }[],
): TimedWord[] =>
  lines.flatMap(({ text, from, to }) => {
    const words = text.split(/\s+/).filter(Boolean);
    const weights = words.map((w) => w.length + 2);
    const total = weights.reduce((a, b) => a + b, 0);
    let t = from;
    return words.map((w, i) => {
      const d = ((to - from) * weights[i]) / total;
      const word = { text: w, from: Math.round(t), to: Math.round(t + d) };
      t += d;
      return word;
    });
  });

/** Bloques de hasta `maxWords` palabras que cortan también en puntuación fuerte. */
const chunk = (words: TimedWord[], maxWords: number): TimedWord[][] => {
  const out: TimedWord[][] = [];
  let cur: TimedWord[] = [];
  words.forEach((w, i) => {
    cur.push(w);
    const next = words[i + 1];
    const gap = next ? next.from - w.to > 8 : true;
    // No cortar dejando al final una palabra de 1–2 letras («a», «de», «y»): pasa al bloque siguiente.
    const weakEnd = cur.length >= maxWords && next && w.text.length <= 2 && !/[.!?…:,]$/.test(w.text);
    if (weakEnd) {
      cur.pop();
      out.push(cur);
      cur = [w];
      return;
    }
    if (cur.length >= maxWords || /[.!?…:]$/.test(w.text) || gap) {
      out.push(cur);
      cur = [];
    }
  });
  return out;
};

export type CaptionsProps = {
  words: TimedWord[];
  /** Centro vertical del bloque (px). Por defecto, por encima de la interfaz de Reels/TikTok. */
  y?: number;
  maxWords?: number;
  fontSize?: number;
  color?: string;
  accent?: string;
  /** Fondo de la pastilla y color del texto de la palabra activa. */
  pill?: string;
  onAccent?: string;
  /** «pill»: pastillas por palabra. «karaoke»: mayúsculas grandes; lo dicho en color, lo que viene atenuado y la
   *  palabra activa sobre `accent` (admite un degradado CSS). */
  variant?: "pill" | "karaoke";
};

export const Captions: React.FC<CaptionsProps> = ({
  words,
  y = 1420,
  maxWords = 4,
  fontSize = 62,
  color = brand.carbon,
  accent = brand.lavanda,
  pill = "rgba(255,255,255,0.9)",
  onAccent = brand.blanco,
  variant = "pill",
}) => {
  const frame = useCurrentFrame();
  const blocks = chunk(words, maxWords);
  const block = blocks.find(
    (b) => frame >= b[0].from - 2 && frame <= b[b.length - 1].to + 6,
  );
  if (!block) return null;
  if (variant === "karaoke") {
    return (
      <div
        style={{
          position: "absolute",
          left: 70,
          right: 130,
          top: y,
          transform: "translateY(-50%)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "0.1em 0.26em",
          fontFamily: fontFamily.display,
          fontWeight: 800,
          fontSize,
          lineHeight: 1.12,
          textTransform: "uppercase",
          textAlign: "center",
        }}
      >
        {block.map((w, i) => {
          const until = block[i + 1] ? block[i + 1].from : w.to + 2;
          const active = frame >= w.from && frame < until;
          const said = frame >= until;
          const k = interpolate(frame, [w.from - 1, w.from + 3], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <span
              key={i}
              style={{
                color: active ? onAccent : color,
                opacity: active || said ? 1 : 0.32,
                background: active ? accent : "transparent",
                borderRadius: 12,
                padding: "0 0.14em",
                transform: `scale(${active ? 1 + 0.08 * (1 - Math.abs(1 - 2 * k)) : 1})`,
                textShadow: active ? "none" : "0 4px 18px rgba(0,0,0,0.45)",
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    );
  }
  const pop = interpolate(
    frame,
    [block[0].from - 2, block[0].from + 4],
    [0.92, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 150,
        top: y,
        transform: `translateY(-50%) scale(${pop})`,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0.08em 0.28em",
        fontFamily: fontFamily.display,
        fontWeight: 700,
        fontSize,
        lineHeight: 1.15,
        letterSpacing: "-0.01em",
        textAlign: "center",
      }}
    >
      {block.map((w, i) => {
        const active = frame >= w.from && frame < w.to + 2;
        return (
          <span
            key={i}
            style={{
              color: active ? onAccent : color,
              background: active ? accent : pill,
              borderRadius: 14,
              padding: "0.02em 0.18em",
              boxShadow: "0 6px 18px rgba(17,18,22,0.10)",
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};
