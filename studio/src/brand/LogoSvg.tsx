/**
 * LogoSvg — dibuja el logotipo oficial a partir de logo-data.ts (trazados del kit v1).
 *
 * Con los valores por defecto el resultado es idéntico al SVG oficial.
 * Los parámetros de animación (piezas, trazo, descriptor, brillo) solo alteran
 * estados INTERMEDIOS; en su valor final no modifican el logotipo.
 * Prohibido: estirar, rotar, recolorear fuera de las variantes del kit, sombras,
 * cambiar el espaciado de letras.
 */
import { getLength } from "@remotion/paths";
import React, { useId, useMemo } from "react";
import {
  DESCRIPTOR_GLYPHS,
  LOGO_LAYOUTS,
  LOGO_VARIANTS,
  SYMBOL_GRADIENTS,
  SYMBOL_PIECES,
  WORDMARK,
  type LogoLayout,
  type LogoVariant,
} from "./logo-data";

export type PieceState = { opacity: number; dx: number; dy: number };

export type LogoAnimationState = {
  /** Estado de cada pieza del isotipo (4). Desplazamiento en unidades del isotipo. */
  pieces?: readonly PieceState[];
  /** Progreso de dibujo de cada subtrazado del wordmark (7), 0–1. */
  wordmark?: readonly number[];
  /** Revelado del descriptor, 0–1. */
  descriptor?: number;
  /** Posición del brillo especular sobre el isotipo, 0–1 (undefined = sin brillo). */
  sheen?: number;
};

export type LogoSvgProps = LogoAnimationState & {
  layout?: LogoLayout;
  variant?: LogoVariant;
  /** Ancho en px. La altura se deriva del viewBox oficial (sin deformar). */
  width: number;
  style?: React.CSSProperties;
};

const DONE_PIECE: PieceState = { opacity: 1, dx: 0, dy: 0 };

const translateX = (transform: string) => Number(transform.match(/translate\(([-\d.]+)/)?.[1] ?? 0);

export const LogoSvg: React.FC<LogoSvgProps> = ({
  layout = "horizontal",
  variant = "oscuro",
  width,
  style,
  pieces,
  wordmark,
  descriptor = 1,
  sheen,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const L = LOGO_LAYOUTS[layout];
  const V = LOGO_VARIANTS[variant];
  const [, , vbW, vbH] = L.viewBox;
  const height = (width * vbH) / vbW;
  const gid = (id: string) => `egora-${uid}-${id}`;

  const lengths = useMemo(() => WORDMARK.subpaths.map((d) => getLength(d)), []);

  const symbolFill = (gradient: string) => (V.symbol === "gradient" ? `url(#${gid(gradient)})` : V.symbol);

  return (
    <svg
      width={width}
      height={height}
      viewBox={L.viewBox.join(" ")}
      style={{ overflow: "visible", ...style }}
      aria-label="EGORA Technologies"
    >
      <defs>
        {SYMBOL_GRADIENTS.map((g) => (
          <linearGradient key={g.id} id={gid(g.id)} x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2}>
            {g.stops.map((s, i) => (
              <stop key={i} offset={s.offset} stopColor={s.color} />
            ))}
          </linearGradient>
        ))}
        {sheen !== undefined ? (
          <>
            <clipPath id={gid("symbol-clip")}>
              {SYMBOL_PIECES.map((p, i) => (
                <path key={i} d={p.d} />
              ))}
            </clipPath>
            <linearGradient id={gid("sheen")} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.55" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </>
        ) : null}
        {"descriptor" in L ? (
          <clipPath id={gid("descriptor-clip")}>
            <rect
              x={translateX(L.descriptor) - 10}
              y={0}
              width={Math.max(0, (vbW - translateX(L.descriptor) + 10) * descriptor)}
              height={vbH}
            />
          </clipPath>
        ) : null}
      </defs>

      {/* Isotipo */}
      <g transform={L.symbol}>
        {SYMBOL_PIECES.map((p, i) => {
          const s = pieces?.[i] ?? DONE_PIECE;
          return (
            <path
              key={i}
              d={p.d}
              fill={symbolFill(p.gradient)}
              opacity={s.opacity}
              transform={s.dx || s.dy ? `translate(${s.dx} ${s.dy})` : undefined}
            />
          );
        })}
        {sheen !== undefined ? (
          <g clipPath={`url(#${gid("symbol-clip")})`} style={{ mixBlendMode: "screen" }}>
            <rect
              x={-160 + sheen * 480}
              y={-40}
              width={140}
              height={340}
              fill={`url(#${gid("sheen")})`}
              transform="skewX(-30)"
            />
          </g>
        ) : null}
      </g>

      {/* Wordmark */}
      {"wordmark" in L ? (
        <g
          transform={L.wordmark}
          fill="none"
          stroke={V.wordmark}
          strokeWidth={WORDMARK.strokeWidth}
          strokeLinejoin={WORDMARK.strokeLinejoin}
        >
          {WORDMARK.subpaths.map((d, i) => {
            const p = wordmark?.[i] ?? 1;
            if (p >= 1) return <path key={i} d={d} />;
            if (p <= 0) return null;
            return <path key={i} d={d} strokeDasharray={lengths[i]} strokeDashoffset={lengths[i] * (1 - p)} />;
          })}
        </g>
      ) : null}

      {/* Descriptor */}
      {"descriptor" in L && descriptor > 0 ? (
        <g
          clipPath={descriptor < 1 ? `url(#${gid("descriptor-clip")})` : undefined}
          opacity={Math.min(1, descriptor * 1.4)}
        >
          <g fill={V.descriptor} transform={L.descriptor}>
            {DESCRIPTOR_GLYPHS.map((g, i) => (
              <path key={i} d={g.d} transform={g.transform} />
            ))}
          </g>
        </g>
      ) : null}
    </svg>
  );
};
