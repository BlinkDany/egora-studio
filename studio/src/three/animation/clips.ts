/**
 * Línea de tiempo de clips glTF (esqueleto) con mezcla determinista.
 *
 * Cada segmento reproduce un clip del modelo entre dos frames, con fundidos de entrada/salida.
 * Los pesos se normalizan (suman 1) para que nunca aparezca la pose de reposo (T-pose) entre clips.
 * No usa el reloj de Three.js: el tiempo de cada clip se calcula a partir del frame.
 */
import { useMemo } from "react";
import * as THREE from "three";
import type { GLTF } from "three/addons/loaders/GLTFLoader.js";

export type ClipSegment = {
  /** Nombre del clip en el archivo (o nombre semántico resuelto por la ficha del personaje). */
  clip: string;
  from: number;
  to: number;
  /** Segundo del clip en el que empieza (por defecto 0). */
  offset?: number;
  /** Velocidad de reproducción (1 = normal). */
  speed?: number;
  /** Repetir en bucle (por defecto true). Si es false, se congela en el último fotograma. */
  loop?: boolean;
  /** Frames de fundido de entrada / salida (por defecto 8; 0 en el primer/último segmento). */
  fadeIn?: number;
  fadeOut?: number;
};

const smooth = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

/** Peso bruto de cada segmento en `frame` (antes de normalizar). */
export const segmentWeights = (segments: ClipSegment[], frame: number): number[] => {
  const n = segments.length;
  const raw = segments.map((s, i) => {
    const fi = s.fadeIn ?? (i === 0 ? 0 : 8);
    const fo = s.fadeOut ?? (i === n - 1 ? 0 : 8);
    const before = i === 0 && frame < s.from;
    const after = i === n - 1 && frame > s.to;
    if (before || after) return 1;
    if (frame < s.from || frame > s.to) return 0;
    const wIn = fi > 0 ? smooth((frame - s.from) / fi) : 1;
    const wOut = fo > 0 ? smooth((s.to - frame) / fo) : 1;
    return Math.min(wIn, wOut);
  });
  const total = raw.reduce((a, b) => a + b, 0);
  if (total > 0) return raw.map((w) => w / total);
  // Hueco entre segmentos: mantener el más cercano.
  let best = 0;
  let dist = Infinity;
  segments.forEach((s, i) => {
    const d = Math.min(Math.abs(frame - s.from), Math.abs(frame - s.to));
    if (d < dist) {
      dist = d;
      best = i;
    }
  });
  return segments.map((_, i) => (i === best ? 1 : 0));
};

/** Tiempo local (s) de un segmento en `frame`. */
export const segmentTime = (s: ClipSegment, frame: number, fps: number, duration: number): number => {
  const f = Math.min(Math.max(frame, s.from), s.to);
  const t = ((f - s.from) / fps) * (s.speed ?? 1) + (s.offset ?? 0);
  const end = Math.max(0, duration - 1e-4);
  if (s.loop === false) return Math.min(Math.max(t, 0), end);
  return ((t % duration) + duration) % duration;
};

/**
 * Aplica la línea de tiempo al esqueleto de `root` en el frame dado.
 * `resolve` traduce nombres semánticos («saludar») al nombre del clip en el archivo («Wave»).
 */
export const useClipTimeline = (
  gltf: GLTF,
  root: THREE.Object3D,
  segments: ClipSegment[],
  frame: number,
  fps: number,
  resolve: (name: string) => string = (n) => n,
): void => {
  const key = JSON.stringify(segments.map((s) => s.clip));
  const { mixer, actions } = useMemo(() => {
    const m = new THREE.AnimationMixer(root);
    const acts = segments.map((s) => {
      const name = resolve(s.clip);
      const clip = THREE.AnimationClip.findByName(gltf.animations, name);
      if (!clip) {
        const available = gltf.animations.map((a) => a.name).join(", ");
        throw new Error(`El modelo no tiene el clip «${name}». Disponibles: ${available}`);
      }
      // Un clon por segmento: el mismo clip puede aparecer varias veces en la línea de tiempo.
      const a = m.clipAction(clip.clone());
      a.setLoop(THREE.LoopRepeat, Infinity);
      a.play();
      return { action: a, duration: clip.duration };
    });
    return { mixer: m, actions: acts };
    // `key` resume los clips; resolve y segments se leen en el momento de crear el mezclador.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gltf, root, key]);

  const weights = segmentWeights(segments, frame);
  actions.forEach(({ action, duration }, i) => {
    action.enabled = true;
    action.setEffectiveWeight(weights[i]);
    action.time = segmentTime(segments[i], frame, fps, duration);
  });
  mixer.update(0);
};
