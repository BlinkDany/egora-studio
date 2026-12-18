/**
 * EXPLORACIÓN (no reutilizable todavía): tres tratamientos visuales para el piloto
 * «Inventario_FINAL_final_v3_ahorasí.xlsx». Cada forma se dibuja una vez y el «look»
 * decide cómo se materializa: volumen y luz (diorama), papel recortado (papel) o
 * contorno grueso y sombra dura (pop).
 */
import React from "react";
import { brand, creative, mix, alpha } from "../../../theme";

export type Look = "diorama" | "papel" | "pop";
export type ShapeFn = (p: { fill: string; stroke?: string; strokeWidth?: number }) => React.ReactNode;

/** Color de línea / detalle según el look. */
export const ink = (look: Look, base: string = brand.carbon) =>
  look === "pop"
    ? { color: brand.carbon, width: 8 }
    : look === "papel"
      ? { color: mix(base, brand.carbon, 0.65), width: 6 }
      : { color: mix(base, brand.carbon, 0.55), width: 7 };

export const LookDefs: React.FC = () => (
  <defs>
    {/* diorama: brillo superior y sombra cálida suave */}
    <linearGradient id="sheen" x1="0" y1="0" x2="0.7" y2="1">
      <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.6} />
      <stop offset="0.4" stopColor="#FFFFFF" stopOpacity={0.08} />
      <stop offset="1" stopColor={brand.carbon} stopOpacity={0.14} />
    </linearGradient>
    <filter id="softShadow" x="-40%" y="-40%" width="180%" height="190%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="18" />
      <feOffset dx="10" dy="30" result="o" />
      <feFlood floodColor={mix(creative.durazno, brand.carbon, 0.7)} floodOpacity={0.32} />
      <feComposite in2="o" operator="in" />
      <feMerge>
        <feMergeNode />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <radialGradient id="lamp">
      <stop offset="0" stopColor={creative.crema} stopOpacity={0.95} />
      <stop offset="0.5" stopColor={creative.crema} stopOpacity={0.35} />
      <stop offset="1" stopColor={creative.crema} stopOpacity={0} />
    </radialGradient>
    <filter id="dof" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="9" />
    </filter>
    <radialGradient id="keyLight" cx="0.3" cy="0.15" r="0.9">
      <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.55} />
      <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.45" r="0.75">
      <stop offset="0.6" stopColor={brand.carbon} stopOpacity={0} />
      <stop offset="1" stopColor={brand.carbon} stopOpacity={0.28} />
    </radialGradient>

    {/* papel: bordes irregulares + sombra corta, y textura de fibra */}
    <filter id="paper" x="-15%" y="-15%" width="135%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={7} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={11} xChannelSelector="R" yChannelSelector="G" result="d" />
      <feGaussianBlur in="d" stdDeviation="7" />
      <feOffset dx="8" dy="16" result="o" />
      <feFlood floodColor={brand.carbon} floodOpacity={0.32} />
      <feComposite in2="o" operator="in" />
      <feMerge>
        <feMergeNode />
        <feMergeNode in="d" />
      </feMerge>
    </filter>
    <filter id="fiber" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={3} seed={3} />
      <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0.22 0" />
    </filter>

    {/* pop: trama de puntos */}
    <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse">
      <circle cx="15" cy="15" r="5" fill={alpha(brand.lavanda, 0.3)} />
    </pattern>
  </defs>
);

/** Materializa una forma según el look. `depth` = grosor de extrusión (diorama). */
export const Body: React.FC<{ look: Look; color: string; shape: ShapeFn; depth?: number }> = ({
  look,
  color,
  shape,
  depth = 16,
}) => {
  if (look === "diorama") {
    return (
      <g filter="url(#softShadow)">
        <g transform={`translate(0 ${depth})`}>{shape({ fill: mix(color, brand.carbon, 0.32) })}</g>
        {shape({ fill: color })}
        {shape({ fill: "url(#sheen)" })}
      </g>
    );
  }
  if (look === "papel") return <g filter="url(#paper)">{shape({ fill: color, stroke: alpha("#FFFFFF", 0.85), strokeWidth: 6 })}</g>;
  return (
    <g>
      <g transform="translate(14 14)">{shape({ fill: brand.carbon })}</g>
      {shape({ fill: color, stroke: brand.carbon, strokeWidth: 8 })}
    </g>
  );
};

/** Fondo de la ferretería en cada look. `counterY` = canto superior del mostrador. */
export const Stage: React.FC<{ look: Look; counterY: number; burst?: boolean }> = ({ look, counterY, burst }) => {
  const wood = mix(creative.durazno, brand.carbon, 0.18);
  if (look === "diorama") {
    return (
      <g>
        <rect width={1080} height={1920} fill={mix(mix(creative.crema, creative.durazno, 0.45), brand.carbon, 0.22)} />
        <circle cx={600} cy={counterY - 380} r={760} fill="url(#lamp)" />
        {/* estantería al fondo, desenfocada (profundidad de campo) */}
        <g filter="url(#dof)" opacity={0.8}>
          {[420, 700, 980].map((y, i) => (
            <g key={y}>
              <rect x={-20} y={y} width={1120} height={26} fill={mix(wood, brand.carbon, 0.25)} />
              {Array.from({ length: 7 }).map((_, j) => {
                const c = [creative.salvia, creative.lavandaSuave, creative.durazno, brand.plata][(i + j) % 4];
                const h = 90 + ((i * 3 + j * 5) % 4) * 30;
                return <Body key={j} look="diorama" color={c} depth={10} shape={(p) => <rect x={20 + j * 160} y={y - h} width={120} height={h} rx={14} {...p} />} />;
              })}
            </g>
          ))}
        </g>
        <rect width={1080} height={1920} fill="url(#keyLight)" />
        {/* mostrador en perspectiva */}
        <polygon points={`0,${counterY + 30} 1080,${counterY - 30} 1080,${counterY + 130} 0,${counterY + 170}`} fill={mix(wood, "#FFFFFF", 0.18)} />
        <polygon points={`0,${counterY + 170} 1080,${counterY + 130} 1080,1920 0,1920`} fill={mix(wood, brand.carbon, 0.3)} />
        {[0.25, 0.55, 0.8].map((t) => (
          <line key={t} x1={0} y1={counterY + 30 + 140 * t} x2={1080} y2={counterY - 30 + 160 * t} stroke={alpha(brand.carbon, 0.06)} strokeWidth={3} />
        ))}
        <rect width={1080} height={1920} fill="url(#vignette)" />
      </g>
    );
  }
  if (look === "papel") {
    const strip = (y: number, h: number, c: string, tilt: number) => (
      <Body look="papel" color={c} shape={(p) => <rect x={-60} y={y} width={1200} height={h} transform={`rotate(${tilt} 540 ${y})`} {...p} />} />
    );
    return (
      <g>
        <rect width={1080} height={1920} fill={creative.crema} />
        <Body look="papel" color={creative.lavandaSuave} shape={(p) => <circle cx={820} cy={360} r={260} {...p} />} />
        {strip(560, 70, mix(creative.salvia, creative.crema, 0.3), -1.5)}
        {strip(860, 70, creative.lavandaSuave, 1)}
        {/* cajas de papel en los estantes */}
        {[0, 1, 2, 3, 4, 5].map((j) => (
          <Body
            key={j}
            look="papel"
            color={[creative.durazno, creative.salvia, brand.plata][j % 3]}
            shape={(p) => <rect x={60 + j * 165} y={(j % 2 ? 860 : 560) - 110} width={120} height={110} rx={6} transform={`rotate(${(j % 3) - 1} ${120 + j * 165} 500)`} {...p} />}
          />
        ))}
        {strip(counterY, 1920 - counterY + 60, creative.durazno, -1)}
        {strip(counterY + 70, 26, mix(creative.durazno, brand.carbon, 0.2), -1)}
      </g>
    );
  }
  // pop
  return (
    <g>
      <rect x={-200} y={-200} width={1480} height={2320} fill={creative.lavandaSuave} />
      <rect x={-200} y={-200} width={1480} height={2320} fill="url(#dots)" />
      {burst &&
        Array.from({ length: 18 }).map((_, i) => {
          const a = (i / 18) * Math.PI * 2;
          const b = a + Math.PI / 30;
          const cx = 640;
          const cy = counterY - 420;
          return (
            <polygon key={i} points={`${cx},${cy} ${cx + Math.cos(a) * 1800},${cy + Math.sin(a) * 1800} ${cx + Math.cos(b) * 1800},${cy + Math.sin(b) * 1800}`} fill={alpha("#FFFFFF", 0.55)} />
          );
        })}
      <Body look="pop" color={creative.durazno} shape={(p) => <rect x={-120} y={counterY} width={1320} height={1920} {...p} />} />
      <rect x={-120} y={counterY + 60} width={1320} height={14} fill={alpha(brand.carbon, 0.15)} />
    </g>
  );
};

/** Textura final por look (sobre todo). */
export const Finish: React.FC<{ look: Look }> = ({ look }) =>
  look === "papel" ? (
    <g>
      <Body look="papel" color={mix(creative.crema, creative.durazno, 0.15)} shape={(p) => <path fillRule="evenodd" d="M -20 -20 H 1100 V 1940 H -20 Z M 44 140 Q 44 110 74 110 H 1006 Q 1036 110 1036 140 V 1780 Q 1036 1810 1006 1810 H 74 Q 44 1810 44 1780 Z" {...p} />} />
      <rect width={1080} height={1920} filter="url(#fiber)" style={{ mixBlendMode: "multiply" }} />
    </g>
  ) : null;
