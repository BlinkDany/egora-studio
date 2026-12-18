/**
 * Gancho — tipografía cinética sincronizada palabra a palabra con la voz.
 * «Si alguna vez pediste comida en un restaurante, ya sabes cómo funciona una API.»
 * Anticipación (las palabras caen desde arriba con un leve sobreimpulso), reacción (el bowl humea,
 * la campana suena) y remate (sello «API» con sacudida de cámara).
 */
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { mix, usePalette } from "../../theme";

export type HookWord = { text: string; at: number };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Una palabra que entra con resorte cuando la voz la dice. */
const KWord: React.FC<{
  w: HookWord;
  size: number;
  color?: string;
  weight?: number;
}> = ({ w, size, color, weight = 700 }) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - w.at + 2,
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.6 },
  });
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: "Sora",
        fontWeight: weight,
        fontSize: size,
        color: color ?? p.text,
        letterSpacing: "-0.02em",
        transform: `translateY(${(1 - s) * -60}px) scale(${0.6 + 0.4 * s})`,
        opacity: Math.min(1, s * 2.5),
        marginRight: "0.24em",
      }}
    >
      {w.text}
    </span>
  );
};

/** Bowl de encebollado (ilustración propia). */
export const Bowl: React.FC<{
  x: number;
  y: number;
  s: number;
  steam: number;
}> = ({ x, y, s, steam }) => {
  const p = usePalette();
  return (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      stroke={p.line}
      strokeWidth={6}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {[-30, 0, 30].map((dx, k) => {
        const ph = (steam + k * 9) % 36;
        return (
          <path
            key={k}
            d={`M${dx} ${-70 - ph} q 12 -16 0 -32 q -12 -16 0 -32`}
            fill="none"
            strokeWidth={5}
            opacity={0.6 * (1 - ph / 36)}
          />
        );
      })}
      <ellipse cx={0} cy={-20} rx={110} ry={30} fill={p.warm} />
      <path d="M-110 -20 a110 90 0 0 0 220 0" fill={p.surface} />
      <ellipse cx={-30} cy={-24} rx={22} ry={8} fill={p.cool} strokeWidth={4} />
      <ellipse
        cx={34}
        cy={-18}
        rx={18}
        ry={7}
        fill={p.surface}
        strokeWidth={4}
      />
      <path d="M-40 70 h80" />
    </g>
  );
};

export const HookScene: React.FC<{ words: HookWord[]; dur: number }> = ({
  words,
  dur,
}) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = (needle: string) =>
    words.find((w) => w.text.toLowerCase().includes(needle))?.at ?? 0;
  const tYa = at("ya");
  const tApi = at("api");
  const tComida = at("comida");
  const tResto = at("restaurante");

  // Primera frase sube y se atenúa cuando empieza «ya sabes…» (jerarquía: lo nuevo manda).
  const lift = spring({
    frame: frame - tYa + 3,
    fps,
    config: { damping: 16, stiffness: 140 },
  });
  const bowl = spring({
    frame: frame - tComida,
    fps,
    config: { damping: 10, stiffness: 200, mass: 0.7 },
  });
  const stamp = spring({
    frame: frame - tApi + 1,
    fps,
    config: { damping: 9, stiffness: 260, mass: 0.6 },
  });
  const shake =
    frame >= tApi + 2 && frame < tApi + 9
      ? Math.sin(frame * 2.7) * (tApi + 9 - frame) * 1.6
      : 0;
  // Salida: todo se aparta hacia arriba para dejar paso al restaurante (el bowl se queda: transición).
  const out = interpolate(frame, [dur - 10, dur], [0, 1], {
    ...clamp,
    easing: (t) => t * t,
  });

  const first = words.slice(
    0,
    words.findIndex((w) => w.text.toLowerCase().startsWith("ya")),
  );
  const second = words.slice(first.length, words.length - 1);
  const bell = interpolate(
    frame,
    [tResto, tResto + 6, tResto + 20],
    [0, 1, 0],
    clamp,
  );

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${shake}px, ${-out * 120}px)`,
        opacity: 1 - out,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 420,
          left: 90,
          right: 150,
          transform: `translateY(${-lift * 70}px) scale(${1 - lift * 0.18})`,
          transformOrigin: "50% 0%",
          opacity: 1 - lift * 0.55,
          textAlign: "center",
          lineHeight: 1.12,
        }}
      >
        {[first.slice(0, 3), first.slice(3, 5), first.slice(5)].map(
          (row, r) => (
            <div key={r} style={{ whiteSpace: "nowrap" }}>
              {row.map((w, i) => (
                <KWord
                  key={i}
                  w={w}
                  size={r === 1 ? 104 : 76}
                  color={/comida/i.test(w.text) ? p.accentText : p.text}
                  weight={r === 1 ? 800 : 700}
                />
              ))}
            </div>
          ),
        )}
      </div>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute" }}
      >
        <g opacity={Math.min(1, bowl * 2) * (1 - lift * 0.4)}>
          <Bowl
            x={540}
            y={930 - (1 - bowl) * 80}
            s={1.15 * bowl}
            steam={frame}
          />
        </g>
        <g
          transform={`translate(820 790) rotate(${Math.sin(frame * 1.3) * 16 * bell})`}
          opacity={interpolate(
            frame,
            [tResto - 4, tResto, tYa + 6, tYa + 14],
            [0, 1, 1, 0],
            clamp,
          )}
        >
          <path
            d="M-36 0 a36 36 0 0 1 72 0 z"
            fill={p.accent}
            stroke={p.line}
            strokeWidth={6}
          />
          <line
            x1={-46}
            y1={2}
            x2={46}
            y2={2}
            stroke={p.rule}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <circle cx={0} cy={-44} r={8} fill={p.rule} />
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          top: 1060,
          left: 40,
          right: 110,
          whiteSpace: "nowrap",
          textAlign: "center",
          lineHeight: 1.1,
        }}
      >
        {second.map((w, i) => (
          <KWord key={i} w={w} size={54} />
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          top: 1160,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${stamp * (1 + 0.06 * Math.sin(Math.max(0, frame - tApi) / 3) * Math.exp(-Math.max(0, frame - tApi) / 10))}) rotate(${(1 - stamp) * -14 - 3}deg)`,
          opacity: Math.min(1, stamp * 3),
        }}
      >
        <div
          style={{
            fontFamily: "Sora",
            fontWeight: 800,
            fontSize: 190,
            lineHeight: 1,
            color: p.onAccent,
            background: p.accent,
            border: `10px solid ${p.dark ? p.rule : p.line}`,
            borderRadius: 48,
            padding: "10px 56px 22px",
            boxShadow: `14px 14px 0 ${p.dark ? "rgba(0,0,0,0.5)" : p.line}`,
          }}
        >
          API
        </div>
      </div>
      {/* destellos de impacto alrededor del sello */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute" }}
      >
        {[0, 1, 2, 3, 4, 5].map((k) => {
          const a = (k / 6) * Math.PI * 2 + 0.4;
          const q = interpolate(frame, [tApi, tApi + 10], [0, 1], clamp);
          const r1 = 240 + q * 60;
          const r2 = r1 + 50 * (1 - q);
          return (
            <line
              key={k}
              x1={540 + Math.cos(a) * r1}
              y1={1255 + Math.sin(a) * r1 * 0.6}
              x2={540 + Math.cos(a) * r2}
              y2={1255 + Math.sin(a) * r2 * 0.6}
              stroke={mix(p.accent, p.text, 0.2)}
              strokeWidth={10}
              strokeLinecap="round"
              opacity={q > 0 && q < 1 ? 1 : 0}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
