/**
 * IsoBlock — prisma isométrico con caras metálicas (sin Three.js).
 * Lenguaje geométrico derivado del isotipo (aristas a ±30°), no una copia del logo.
 * Se dibuja dentro de un <svg> padre.
 */
import React from "react";
import { brand, metal, mix, type MetalFinish } from "../../theme";

const TAN30 = Math.tan(Math.PI / 6);

export type IsoBlockProps = {
  /** Centro de la base (px). */
  x: number;
  y: number;
  /** Semiancho de la base (px). */
  w: number;
  /** Altura de extrusión (px). */
  h: number;
  /** Acabado de la cara superior. */
  finish?: MetalFinish;
  /** Id único para los degradados (necesario si hay varios <svg>). */
  gradientPrefix: string;
  opacity?: number;
  /** Intensidad del canto iluminado (0–1). */
  edgeGlow?: number;
};

/** Definiciones de degradado compartidas por todos los bloques de un <svg>. */
export const IsoBlockDefs: React.FC<{ prefix: string }> = ({ prefix }) => (
  <defs>
    {(Object.keys(metal) as MetalFinish[]).map((f) => (
      <linearGradient key={f} id={`${prefix}-top-${f}`} x1="0" y1="0" x2="1" y2="1">
        {metal[f].map((s, i) => (
          <stop key={i} offset={s.offset} stopColor={s.color} />
        ))}
      </linearGradient>
    ))}
    <linearGradient id={`${prefix}-left`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={mix(brand.carbon, brand.lavanda, 0.28)} />
      <stop offset="1" stopColor={mix(brand.carbon, "#000000", 0.35)} />
    </linearGradient>
    <linearGradient id={`${prefix}-right`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={mix(brand.carbon, brand.plata, 0.22)} />
      <stop offset="1" stopColor={brand.carbon} />
    </linearGradient>
  </defs>
);

export const IsoBlock: React.FC<IsoBlockProps> = ({ x, y, w, h, finish = "silver", gradientPrefix, opacity = 1, edgeGlow = 0.5 }) => {
  if (h <= 0.5 || opacity <= 0) return null;
  const t = w * TAN30;
  const top = `${x},${y - h - t} ${x + w},${y - h} ${x},${y - h + t} ${x - w},${y - h}`;
  const left = `${x - w},${y - h} ${x},${y - h + t} ${x},${y + t} ${x - w},${y}`;
  const right = `${x},${y - h + t} ${x + w},${y - h} ${x + w},${y} ${x},${y + t}`;
  return (
    <g opacity={opacity}>
      <polygon points={left} fill={`url(#${gradientPrefix}-left)`} />
      <polygon points={right} fill={`url(#${gradientPrefix}-right)`} />
      <polygon points={top} fill={`url(#${gradientPrefix}-top-${finish})`} />
      {/* Cantos iluminados */}
      <polyline
        points={`${x - w},${y - h} ${x},${y - h + t} ${x + w},${y - h}`}
        fill="none"
        stroke={brand.blanco}
        strokeOpacity={0.55 * edgeGlow}
        strokeWidth={1.5}
      />
      <line x1={x} y1={y - h + t} x2={x} y2={y + t} stroke={brand.lavanda} strokeOpacity={0.5 * edgeGlow} strokeWidth={1.5} />
    </g>
  );
};
