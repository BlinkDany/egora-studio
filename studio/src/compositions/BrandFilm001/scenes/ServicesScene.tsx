/** Escena 3 — Lo que desarrollamos: Web. Apps. Software. con un dispositivo conceptual que se transforma. */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BodyText, CarbonStage, ConceptDevice, Eyebrow, IsoGrid, KineticHeadline, MetallicRibbon } from "../../../components";
import { exitStyle } from "../../../animations";
import { duration, ease, safeArea } from "../../../theme";
import { SCENES, TRANSITION } from "../timeline";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** Inicio de cada servicio (frames locales). */
const BEATS = [18, 56, 94] as const;

type Service = { title: string; support: string };

export const ServicesScene: React.FC<{ eyebrow: string; services: readonly Service[] }> = ({ eyebrow, services }) => {
  const frame = useCurrentFrame();
  const morph = interpolate(frame, [BEATS[1] - 6, BEATS[1] + 14, BEATS[2] - 6, BEATS[2] + 14], [0, 1, 1, 2], {
    ...clamp,
    easing: ease.inOut,
  });
  const enter = interpolate(frame, [4, 4 + duration.long], [0, 1], { ...clamp, easing: ease.enter });
  const left = safeArea.vertical.left + 8;

  return (
    <CarbonStage light={{ x: 72, y: 58 }} intensity={0.65} lightDrift={{ x: -4, y: 0 }}>
      <MetallicRibbon shape="sweepBottom" finish="silver" opacity={0.22} blur={12} />
      <IsoGrid opacity={0.22} focus={{ x: 60, y: 68 }} />
      <AbsoluteFill style={{ paddingTop: 300, paddingLeft: left, ...exitStyle(frame, SCENES.services - TRANSITION) }}>
        <Eyebrow start={14}>{eyebrow}</Eyebrow>
        <div style={{ marginTop: 34 }}>
          {services.map((s, i) => {
            // El servicio activo en blanco; los anteriores se atenúan.
            const next = BEATS[i + 1];
            const dim = next === undefined ? 1 : interpolate(frame, [next, next + duration.short], [1, 0.34], { ...clamp, easing: ease.inOut });
            return (
              <div key={i} style={{ opacity: dim }}>
                <KineticHeadline lines={[s.title]} role="display" start={BEATS[i]} />
              </div>
            );
          })}
        </div>
        <div style={{ position: "relative", marginTop: 26, height: 60 }}>
          {services.map((s, i) => {
            const next = BEATS[i + 1];
            const out = next === undefined ? 1 : interpolate(frame, [next - 4, next + 4], [1, 0], clamp);
            return (
              <div key={i} style={{ position: "absolute", inset: 0, opacity: out }}>
                <BodyText start={BEATS[i] + 6}>{s.support}</BodyText>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingTop: 600 }}>
        <ConceptDevice morph={morph} enter={enter} style={{ scale: "1.2" }} />
      </AbsoluteFill>
    </CarbonStage>
  );
};
