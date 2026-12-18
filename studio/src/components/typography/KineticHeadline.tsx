/**
 * KineticHeadline — titular revelado línea a línea tras una máscara.
 * Cada línea sube desde debajo de su propia máscara (revelado editorial).
 * Opcionalmente sale al final con el movimiento inverso.
 */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { brand, duration, ease, stagger as staggerTokens, typeScale, type TypeRole } from "../../theme";

export type KineticHeadlineProps = {
  /** Una entrada por línea (el salto de línea es intencional, no automático). */
  lines: readonly string[];
  role?: TypeRole;
  color?: string;
  /** Índices de línea que se pintan en color de acento. */
  accentLines?: readonly number[];
  accentColor?: string;
  align?: "left" | "center";
  /** Frame de inicio relativo a la secuencia. */
  start?: number;
  /** Frame en que empieza la salida (undefined = sin salida). */
  exitAt?: number;
  lineStagger?: number;
  style?: React.CSSProperties;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const KineticHeadline: React.FC<KineticHeadlineProps> = ({
  lines,
  role = "h1",
  color = brand.blanco,
  accentLines = [],
  accentColor = brand.lavanda,
  align = "left",
  start = 0,
  exitAt,
  lineStagger = staggerTokens.base,
  style,
}) => {
  const frame = useCurrentFrame();
  const type = typeScale[role];

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: align === "center" ? "center" : "flex-start", ...style }}>
      {lines.map((line, i) => {
        const inStart = start + i * lineStagger;
        const enter = interpolate(frame, [inStart, inStart + duration.base], [0, 1], { ...clamp, easing: ease.enter });
        const exit =
          exitAt === undefined
            ? 0
            : interpolate(frame, [exitAt + i * staggerTokens.tight, exitAt + i * staggerTokens.tight + duration.short], [0, 1], {
                ...clamp,
                easing: ease.exit,
              });
        const y = (1 - enter) * 105 - exit * 105;
        return (
          // Máscara por línea; padding vertical para no recortar ascendentes/descendentes.
          <div key={i} style={{ overflow: "hidden", paddingBlock: "0.06em", marginBlock: "-0.06em" }}>
            <div
              style={{
                ...type,
                color: accentLines.includes(i) ? accentColor : color,
                textAlign: align,
                translate: `0 ${y}%`,
                opacity: Math.min(1, enter * 1.6) * (1 - exit),
                whiteSpace: "nowrap",
              }}
            >
              {line}
            </div>
          </div>
        );
      })}
    </div>
  );
};
