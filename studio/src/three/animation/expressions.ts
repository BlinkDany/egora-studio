/**
 * Expresiones faciales por morph targets (shape keys de Blender → morph targets glTF).
 *
 * Una expresión es un conjunto de pesos por nombre de morph: { Surprised: 1 }, { jawOpen: .4, mouthSmileLeft: .8 }.
 * La pista de expresiones cambia de una a otra con una transición suave y determinista.
 * Convención recomendada para personajes nuevos: nombres ARKit (eyeBlinkLeft, jawOpen, mouthSmileLeft…).
 */
import * as THREE from "three";

export type MorphWeights = Record<string, number>;
export type ExpressionKey = {
  f: number;
  /** Nombre de la expresión en la ficha del personaje (o pesos directos). */
  e: string | MorphWeights;
  /** Intensidad 0–1 (por defecto 1). */
  amount?: number;
  /** Frames de transición desde la expresión anterior (por defecto 6). */
  blend?: number;
};

const scaled = (w: MorphWeights, k: number): MorphWeights => Object.fromEntries(Object.entries(w).map(([n, v]) => [n, v * k]));

const resolveKey = (k: ExpressionKey, library: Record<string, MorphWeights>): MorphWeights => {
  const base = typeof k.e === "string" ? library[k.e] : k.e;
  if (!base) throw new Error(`Expresión «${String(k.e)}» no definida en la ficha del personaje`);
  return scaled(base, k.amount ?? 1);
};

/** Pesos de morph en `frame` según la pista (claves ordenadas por frame). */
export const expressionAt = (frame: number, track: ExpressionKey[], library: Record<string, MorphWeights>): MorphWeights => {
  if (track.length === 0) return {};
  let i = -1;
  while (i + 1 < track.length && track[i + 1].f <= frame) i++;
  if (i < 0) return resolveKey(track[0], library);
  const cur = resolveKey(track[i], library);
  const prev = i > 0 ? resolveKey(track[i - 1], library) : {};
  const blend = track[i].blend ?? 6;
  const x = blend > 0 ? Math.min(1, (frame - track[i].f) / blend) : 1;
  const t = x * x * (3 - 2 * x);
  const names = new Set([...Object.keys(prev), ...Object.keys(cur)]);
  const out: MorphWeights = {};
  names.forEach((n) => (out[n] = (prev[n] ?? 0) * (1 - t) + (cur[n] ?? 0) * t));
  return out;
};

/** Mallas con morph targets dentro de `root` (se calcula una vez por modelo). */
export const findMorphMeshes = (root: THREE.Object3D): THREE.Mesh[] => {
  const out: THREE.Mesh[] = [];
  root.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh && m.morphTargetDictionary && m.morphTargetInfluences) out.push(m);
  });
  return out;
};

/** Aplica pesos (los morphs no mencionados vuelven a 0). Ignora nombres que una malla no tenga. */
export const applyMorphs = (meshes: THREE.Mesh[], weights: MorphWeights): void => {
  for (const m of meshes) {
    const dict = m.morphTargetDictionary!;
    const inf = m.morphTargetInfluences!;
    inf.fill(0);
    for (const [name, v] of Object.entries(weights)) {
      const idx = dict[name];
      if (idx !== undefined) inf[idx] = Math.min(1, Math.max(0, v));
    }
  }
};
