/**
 * Pila de posprocesado reutilizable sobre <StableEffectComposer> (sin parpadeos en el render).
 *
 * Profundidad de campo — lección de Diorama3DTest: `focalLength` en postprocessing 6 es en realidad el
 * RANGO de foco en unidades de mundo; con 0.03 solo 3 cm quedaban nítidos y el protagonista se desenfocaba.
 * Aquí el rango es explícito (`focusRange`, por defecto 1.6 u ≈ un personaje entero) y el foco sigue
 * a un punto del mundo (normalmente la cabeza del protagonista).
 */
import { Bloom, DepthOfField, N8AO, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import React from "react";
import type { Vec3 } from "../animation/keyframes";
import { StableEffectComposer } from "./StableEffectComposer";

export type PostFxProps = {
  /** Punto enfocado (mundo). Sin él no hay profundidad de campo. */
  focus?: Vec3;
  /** Profundidad nítida alrededor del foco (unidades de mundo). */
  focusRange?: number;
  /** Tamaño del bokeh (1–3 sutil; >4 miniatura exagerada). */
  bokeh?: number;
  /** Oclusión ambiental (contacto entre objetos). Intensidad; 0 = desactivada. */
  ao?: number;
  /** Brillo de luces y emisivos. Intensidad; 0 = desactivado. */
  bloom?: number;
  /** Viñeta. Oscuridad; 0 = desactivada. */
  vignette?: number;
  /** Mapeo tonal neutro (recomendado siempre). */
  tone?: boolean;
};

export const PostFx: React.FC<PostFxProps> = ({ focus, focusRange = 1.6, bokeh = 2, ao = 1.6, bloom = 0.3, vignette = 0.35, tone = true }) => {
  const effects = [
    ao > 0 && <N8AO key="ao" aoRadius={0.5} intensity={ao} distanceFalloff={0.8} color="#1E1D24" />,
    focus && <DepthOfField key="dof" target={focus} worldFocusRange={focusRange} bokehScale={bokeh} />,
    bloom > 0 && <Bloom key="bloom" intensity={bloom} luminanceThreshold={0.9} mipmapBlur />,
    vignette > 0 && <Vignette key="vig" offset={0.32} darkness={vignette} />,
    tone && <ToneMapping key="tone" mode={ToneMappingMode.NEUTRAL} />,
  ].filter((e): e is React.JSX.Element => Boolean(e));
  if (effects.length === 0) return null;
  return <StableEffectComposer multisampling={4}>{effects}</StableEffectComposer>;
};
