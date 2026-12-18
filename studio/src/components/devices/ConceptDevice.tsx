/**
 * ConceptDevice — dispositivo CONCEPTUAL (navegador · teléfono · panel) en perspectiva 3D,
 * con marco metálico y vidrio. El contenido es estructura abstracta: sin textos ni datos,
 * para que nunca se confunda con un trabajo real de cliente.
 *
 * `morph` es continuo: 0 = navegador, 1 = teléfono, 2 = panel de gestión.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { alpha, brand, derived, metalCss, mix } from "../../theme";

export type ConceptDeviceProps = {
  morph: number;
  /** Aparición (0–1): opacidad y elevación. */
  enter?: number;
  /** Inclinación base en grados. */
  tilt?: { x: number; y: number };
  style?: React.CSSProperties;
};

const SIZES = {
  w: [640, 300, 680],
  h: [420, 580, 440],
  r: [22, 46, 22],
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ink = alpha(brand.plata, 0.22);
const inkSoft = alpha(brand.plata, 0.1);
const accent = alpha(brand.lavanda, 0.85);

const Block: React.FC<{ s: React.CSSProperties }> = ({ s }) => <div style={{ position: "absolute", borderRadius: 8, background: ink, ...s }} />;

const BrowserUI: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 44, background: inkSoft }} />
    {[0, 1, 2].map((i) => (
      <div key={i} style={{ position: "absolute", top: 16, left: 18 + i * 20, width: 11, height: 11, borderRadius: 6, background: ink }} />
    ))}
    <Block s={{ top: 12, left: 100, right: 120, height: 20, borderRadius: 10 }} />
    <Block s={{ top: 76, left: 36, width: "46%", height: 26, background: alpha(brand.blanco, 0.5) }} />
    <Block s={{ top: 116, left: 36, width: "34%", height: 14 }} />
    <Block s={{ top: 146, left: 36, width: 120, height: 34, borderRadius: 17, background: accent }} />
    <Block s={{ top: 70, right: 36, width: "34%", height: 128, background: `linear-gradient(135deg, ${alpha(brand.lavanda, 0.5)}, ${inkSoft})` }} />
    {[0, 1, 2].map((i) => (
      <Block key={i} s={{ top: 230, left: `${6 + i * 31}%`, width: "26%", height: 150, background: inkSoft }} />
    ))}
  </>
);

const PhoneUI: React.FC = () => (
  <>
    <Block s={{ top: 14, left: "38%", width: "24%", height: 14, borderRadius: 7, background: derived.carbonDeep }} />
    <Block s={{ top: 58, left: 22, width: "55%", height: 22, background: alpha(brand.blanco, 0.5) }} />
    <Block s={{ top: 96, left: 22, right: 22, height: 120, borderRadius: 16, background: `linear-gradient(135deg, ${alpha(brand.lavanda, 0.55)}, ${inkSoft})` }} />
    {[0, 1, 2, 3].map((i) => (
      <React.Fragment key={i}>
        <Block s={{ top: 236 + i * 62, left: 22, width: 42, height: 42, borderRadius: 12, background: i === 0 ? accent : ink }} />
        <Block s={{ top: 242 + i * 62, left: 78, width: "50%", height: 12 }} />
        <Block s={{ top: 262 + i * 62, left: 78, width: "32%", height: 10, background: inkSoft }} />
      </React.Fragment>
    ))}
    <Block s={{ bottom: 0, left: 0, right: 0, height: 58, borderRadius: 0, background: inkSoft }} />
  </>
);

const DashboardUI: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 120, background: inkSoft }} />
    {[0, 1, 2, 3, 4].map((i) => (
      <Block key={i} s={{ top: 30 + i * 40, left: 22, width: 76, height: 14, background: i === 1 ? accent : ink }} />
    ))}
    {[0, 1, 2].map((i) => (
      <Block key={i} s={{ top: 30, left: 146 + i * 172, width: 154, height: 86, borderRadius: 12, background: inkSoft }} />
    ))}
    {[0, 1, 2].map((i) => (
      <Block key={i} s={{ top: 52, left: 164 + i * 172, width: 70, height: 26, background: i === 0 ? accent : alpha(brand.blanco, 0.45) }} />
    ))}
    <div style={{ position: "absolute", top: 138, left: 146, right: 26, bottom: 26, borderRadius: 12, background: inkSoft }}>
      {[0.45, 0.62, 0.5, 0.78, 0.66, 0.9, 0.72, 0.84].map((h, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            bottom: 22,
            left: `${7 + i * 11.5}%`,
            width: "7%",
            height: `${h * 78}%`,
            borderRadius: 6,
            background: i === 5 ? accent : ink,
          }}
        />
      ))}
    </div>
  </>
);

const LAYERS = [BrowserUI, PhoneUI, DashboardUI];

export const ConceptDevice: React.FC<ConceptDeviceProps> = ({ morph, enter = 1, tilt = { x: 10, y: -20 }, style }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const w = interpolate(morph, [0, 1, 2], SIZES.w, clamp);
  const h = interpolate(morph, [0, 1, 2], SIZES.h, clamp);
  const r = interpolate(morph, [0, 1, 2], SIZES.r, clamp);
  // Deriva de cámara lenta: el objeto gira levemente durante la escena.
  const rotY = tilt.y + interpolate(frame, [0, durationInFrames], [-4, 6], clamp);
  const glare = interpolate(frame, [0, durationInFrames], [-30, 130], clamp);

  return (
    <div style={{ perspective: 1800, opacity: enter, translate: `0 ${(1 - enter) * 80}px`, ...style }}>
      <div style={{ position: "relative", width: w, height: h, rotate: `x ${tilt.x}deg`, transformStyle: "preserve-3d" }}>
        <div style={{ position: "absolute", inset: 0, transform: `rotateY(${rotY}deg)`, transformStyle: "preserve-3d" }}>
          {/* Sombra luminosa proyectada */}
          <div
            style={{
              position: "absolute",
              left: "8%",
              right: "8%",
              bottom: -70,
              height: 60,
              borderRadius: "50%",
              background: alpha(brand.lavanda, 0.35),
              filter: "blur(36px)",
            }}
          />
          {/* Marco metálico */}
          <div style={{ position: "absolute", inset: 0, borderRadius: r, padding: 3, background: metalCss("silver", 125) }}>
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
                borderRadius: r - 3,
                overflow: "hidden",
                background: `linear-gradient(160deg, ${mix(brand.carbon, brand.lavanda, 0.1)}, ${derived.carbonDeep})`,
              }}
            >
              {LAYERS.map((Layer, i) => (
                <div key={i} style={{ position: "absolute", inset: 0, opacity: Math.max(0, 1 - Math.abs(morph - i) * 1.8) }}>
                  <Layer />
                </div>
              ))}
              {/* Reflejo del vidrio */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `linear-gradient(115deg, transparent ${glare - 20}%, ${alpha(brand.blanco, 0.1)} ${glare}%, transparent ${glare + 14}%)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
