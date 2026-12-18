/**
 * Escena 5 — Tu idea: la luz converge y se pliega en el isotipo; logotipo, CTA y contacto.
 * Logotipo completo desde f90 y CTA completo desde f100 (de 202) → ambos visibles ≥ 3,3 s.
 */
import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { LogoReveal } from "../../../brand/LogoReveal";
import type { contact } from "../../../brand/contact";
import { CarbonStage, ContactCard, IdeaSpark, KineticHeadline } from "../../../components";
import { ease } from "../../../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const LOGO = { width: 520, top: 600 } as const;
/** Centro del isotipo en el layout vertical (viewBox 650×590; isotipo ≈ x 326, y 150). */
const SYMBOL_CENTER = { x: (1080 - LOGO.width) / 2 + (326 / 650) * LOGO.width, y: LOGO.top + (150 / 590) * ((LOGO.width * 590) / 650) };

export const ClosingScene: React.FC<{ lines: readonly [string, string, string]; cta: (typeof contact.ctas)[number] }> = ({ lines, cta }) => {
  const frame = useCurrentFrame();
  // La línea de luz converge hacia el centro del isotipo y se apaga bajo el logotipo.
  const line = interpolate(frame, [0, 26], [1, 0], { ...clamp, easing: ease.inOut });
  const spark = interpolate(frame, [0, 24, 34, 70], [0.4, 1, 1, 0], clamp);
  // La línea aparece cuando la escena anterior ya se ha ido (fin de la transición).
  const lineIn = interpolate(frame, [8, 18], [0, 1], clamp);

  return (
    <CarbonStage light={{ x: 50, y: 40 }} intensity={0.85} lightDrift={{ x: 0, y: 2 }}>
      <IdeaSpark x={SYMBOL_CENTER.x} y={SYMBOL_CENTER.y} spark={spark} line={line} lineLength={1300} intensity={lineIn} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 270 }}>
        <KineticHeadline lines={lines} role="h2" align="center" accentLines={[1, 2]} start={16} />
      </AbsoluteFill>
      <Sequence from={24} layout="none" name="Logotipo">
        <AbsoluteFill style={{ alignItems: "center", paddingTop: LOGO.top }}>
          <LogoReveal layout="vertical" variant="oscuro" width={LOGO.width} />
        </AbsoluteFill>
      </Sequence>
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 1190 }}>
        <ContactCard cta={cta} start={66} />
      </AbsoluteFill>
    </CarbonStage>
  );
};
