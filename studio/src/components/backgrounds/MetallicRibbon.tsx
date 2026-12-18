/**
 * MetallicRibbon — cinta metálica curva con reflejo especular en movimiento.
 * Inspirada en las cintas de la imagen conceptual 3D (referencia de dirección
 * artística). Construida con la paleta oficial (ver theme/colors.ts → metal).
 */
import React, { useId } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { metal, type MetalFinish } from "../../theme";

export type RibbonShape = "sweepTop" | "sweepBottom" | "diagonal";

/** Curvas pensadas para lienzo vertical 1080×1920 (se escalan al lienzo real). */
const SHAPES: Record<RibbonShape, { edgeA: string; edgeB: string }> = {
  // Banda que entra por la izquierda alta y sale por la derecha.
  sweepTop: {
    edgeA: "M -200 620 C 180 380, 520 300, 1280 120",
    edgeB: "M 1280 300 C 560 440, 240 560, -200 860",
  },
  sweepBottom: {
    edgeA: "M -200 1640 C 300 1500, 700 1560, 1280 1280",
    edgeB: "M 1280 1480 C 760 1720, 360 1680, -200 1860",
  },
  diagonal: {
    edgeA: "M -200 1500 C 200 1200, 700 700, 1280 380",
    edgeB: "M 1280 560 C 760 860, 300 1360, -200 1720",
  },
};

export type MetallicRibbonProps = {
  shape?: RibbonShape;
  finish?: MetalFinish;
  /** Revelado de la cinta (0–1), barrido a lo largo de su eje. */
  reveal?: number;
  opacity?: number;
  /** Velocidad del reflejo: recorridos completos por escena. */
  sheenCycles?: number;
  /** Desenfoque (profundidad de campo) en px. */
  blur?: number;
};

export const MetallicRibbon: React.FC<MetallicRibbonProps> = ({
  shape = "sweepTop",
  finish = "lavender",
  reveal = 1,
  opacity = 0.9,
  sheenCycles = 1,
  blur = 0,
}) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const { edgeA, edgeB } = SHAPES[shape];
  // Cierra la banda uniendo ambos bordes.
  const d = `${edgeA} L ${edgeB.slice(2)} Z`;
  const sheenPos = interpolate(frame, [0, durationInFrames], [-0.4, -0.4 + 1.8 * sheenCycles]);
  const stops = metal[finish];

  return (
    <AbsoluteFill style={{ opacity, filter: blur ? `blur(${blur}px)` : undefined, pointerEvents: "none" }}>
      <svg width={width} height={height} viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="0.35">
            {stops.map((s, i) => (
              <stop key={i} offset={s.offset} stopColor={s.color} />
            ))}
          </linearGradient>
          <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0.2" gradientTransform={`translate(${sheenPos} 0)`}>
            <stop offset="0.35" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.5" />
            <stop offset="0.65" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}-reveal`} x1="0" y1="0" x2="1" y2="0">
            <stop offset={Math.max(0, reveal * 1.2 - 0.2)} stopColor="#fff" />
            <stop offset={Math.min(1, reveal * 1.2)} stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={`${id}-mask`}>
            <rect x="-200" y="0" width="1480" height="1920" fill={`url(#${id}-reveal)`} />
          </mask>
        </defs>
        <g mask={reveal < 1 ? `url(#${id}-mask)` : undefined}>
          <path d={d} fill={`url(#${id}-metal)`} />
          <path d={d} fill={`url(#${id}-sheen)`} style={{ mixBlendMode: "screen" }} />
          {/* Arista iluminada */}
          <path d={edgeA} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
