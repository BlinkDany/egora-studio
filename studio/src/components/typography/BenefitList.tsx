/**
 * BenefitList — lista breve con marcador isométrico lavanda y filete que se traza.
 * Pensada para 1–3 elementos cortos; si hay más carga, reducir contenido, no acelerar.
 */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { alpha, brand, duration, ease, stagger as staggerTokens, typeScale } from "../../theme";

export type BenefitListProps = {
  items: readonly string[];
  start?: number;
  itemStagger?: number;
  color?: string;
  style?: React.CSSProperties;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Rombo isométrico (proporción ±30°). */
const IsoMarker: React.FC<{ p: number }> = ({ p }) => (
  <svg width={26} height={30} viewBox="0 0 26 30" style={{ flexShrink: 0, opacity: p, scale: `${0.5 + 0.5 * p}` }}>
    <polygon points="13,0 26,7.5 26,22.5 13,30 0,22.5 0,7.5" fill="none" stroke={brand.lavanda} strokeWidth={2.5} />
    <polygon points="13,8 19,11.5 19,18.5 13,22 7,18.5 7,11.5" fill={brand.lavanda} />
  </svg>
);

export const BenefitList: React.FC<BenefitListProps> = ({
  items,
  start = 0,
  itemStagger = staggerTokens.loose * 2,
  color = brand.blanco,
  style,
}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", ...style }}>
      {items.map((item, i) => {
        const s = start + i * itemStagger;
        const p = interpolate(frame, [s, s + duration.base], [0, 1], { ...clamp, easing: ease.enter });
        const rule = interpolate(frame, [s + 4, s + 4 + duration.long], [0, 1], { ...clamp, easing: ease.inOut });
        return (
          <div key={i} style={{ position: "relative", display: "flex", alignItems: "center", gap: 28, paddingBlock: 26 }}>
            <IsoMarker p={p} />
            <div style={{ ...typeScale.body, fontWeight: 600, color, opacity: p, translate: `${(1 - p) * -24}px 0` }}>{item}</div>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: 1.5,
                background: `linear-gradient(90deg, ${alpha(brand.plata, 0.35)}, transparent)`,
                scale: `${rule} 1`,
                transformOrigin: "left center",
              }}
            />
          </div>
        );
      })}
    </div>
  );
};
