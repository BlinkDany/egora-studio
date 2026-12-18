/**
 * Transiciones EGORA para <TransitionSeries> (@remotion/transitions).
 *
 * - isoWipe: barrido diagonal a 30° con canto de luz lavanda (geometría del isotipo).
 * - depthPush: la escena saliente retrocede y se oscurece; la entrante llega desde delante.
 */
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill } from "remotion";
import { alpha, brand } from "../theme";

// ---------- isoWipe ----------
type IsoWipeProps = { direction?: "up" | "down"; edgeColor?: string };

const IsoWipePresentation: React.FC<TransitionPresentationComponentProps<IsoWipeProps>> = ({
  children,
  presentationDirection,
  presentationProgress: p,
  passedProps,
}) => {
  if (presentationDirection === "exiting") return <AbsoluteFill>{children}</AbsoluteFill>;
  const up = (passedProps.direction ?? "up") === "up";
  // Frontera diagonal (±30°) que recorre el cuadro; 140% de recorrido para cubrir la inclinación.
  const edge = -20 + p * 140; // % de altura
  const slope = 30; // desnivel en % entre izquierda y derecha (≈ tan30 · 9/16)
  const l = up ? 100 - edge : edge - slope;
  const r = up ? 100 - edge - slope : edge;
  const clip = up ? `polygon(0% ${l}%, 100% ${r}%, 100% 100%, 0% 100%)` : `polygon(0% 0%, 100% 0%, 100% ${r}%, 0% ${l}%)`;
  const color = passedProps.edgeColor ?? brand.lavanda;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: clip }}>{children}</AbsoluteFill>
      {p > 0 && p < 1 ? (
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
          <line x1={0} y1={l} x2={100} y2={r} stroke={color} strokeWidth={0.35} vectorEffect="non-scaling-stroke" style={{ filter: `drop-shadow(0 0 12px ${alpha(color, 0.9)})` }} />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

export const isoWipe = (props: IsoWipeProps = {}): TransitionPresentation<IsoWipeProps> => ({
  component: IsoWipePresentation,
  props,
});

// ---------- depthPush ----------
type DepthPushProps = Record<string, never>;

const DepthPushPresentation: React.FC<TransitionPresentationComponentProps<DepthPushProps>> = ({
  children,
  presentationDirection,
  presentationProgress: p,
}) => {
  if (presentationDirection === "exiting") {
    return (
      <AbsoluteFill style={{ scale: `${1 - 0.06 * p}`, opacity: 1 - p * 0.9, filter: `brightness(${1 - 0.5 * p})` }}>{children}</AbsoluteFill>
    );
  }
  return <AbsoluteFill style={{ scale: `${1.06 - 0.06 * p}`, opacity: p }}>{children}</AbsoluteFill>;
};

export const depthPush = (): TransitionPresentation<DepthPushProps> => ({
  component: DepthPushPresentation,
  props: {},
});
