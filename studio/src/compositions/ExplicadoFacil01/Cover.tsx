/**
 * Portada de Explicado fácil 01 (1080×1920). Todo lo importante cabe en el recorte 1:1 (y 420–1500) y en el
 * de cuadrícula 3:4 (y 240–1680) de Instagram. Reutiliza la paleta y las ilustraciones de la pieza.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { PaletteProvider, seriesPalettes, usePalette } from "../../theme";
import { Background } from ".";
import { Bowl } from "./HookScene";
import { Chip } from "./illustrations";

const CoverBody: React.FC = () => {
  const p = usePalette();
  return (
    <AbsoluteFill>
      <Background />
      <div
        style={{
          position: "absolute",
          top: 470,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
        }}
      >
        <span
          style={{
            fontFamily: "Sora",
            fontWeight: 800,
            fontSize: 38,
            letterSpacing: "0.14em",
            background: p.chip,
            color: p.onChip,
            borderRadius: 999,
            padding: "10px 32px",
          }}
        >
          EXPLICADO FÁCIL
        </span>
        <div
          style={{
            fontFamily: "Sora",
            fontWeight: 800,
            fontSize: 148,
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
            color: p.text,
            textAlign: "center",
          }}
        >
          ¿Qué es
          <br />
          una <span style={{ color: p.accentText }}>API</span>?
        </div>
      </div>
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute" }}
      >
        <Bowl x={540} y={1150} s={1.25} steam={12} />
        <Chip
          x={540}
          y={1370}
          text="API = el mesero"
          fill={p.accent}
          color={p.onAccent}
          size={44}
        />
      </svg>
    </AbsoluteFill>
  );
};

export const ExplicadoFacil01Portada: React.FC = () => (
  <PaletteProvider palette={seriesPalettes.explicadoFacil.MC}>
    <CoverBody />
  </PaletteProvider>
);
