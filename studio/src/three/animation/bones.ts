/**
 * Capas procedurales sobre el esqueleto: giros ADITIVOS aplicados después de los clips
 * (mirar a cámara, inclinar la cabeza, exagerar un gesto). Se recalculan cada frame desde cero,
 * porque el mezclador reescribe la pose base en cada actualización.
 */
import * as THREE from "three";
import type { Vec3 } from "./keyframes";

export type BonePose = Record<string, Vec3>;

/** Huesos por nombre. Busca solo objetos `isBone` (en muchos GLB una malla y un hueso comparten nombre). */
export const indexBones = (root: THREE.Object3D): Map<string, THREE.Bone> => {
  const map = new Map<string, THREE.Bone>();
  root.traverse((o) => {
    if ((o as THREE.Bone).isBone && !map.has(o.name)) map.set(o.name, o as THREE.Bone);
  });
  return map;
};

const e = new THREE.Euler();
const q = new THREE.Quaternion();

/** Suma rotaciones (radianes, XYZ local) a los huesos indicados. */
export const applyBonePose = (bones: Map<string, THREE.Bone>, pose: BonePose, resolve: (n: string) => string = (n) => n): void => {
  for (const [name, rot] of Object.entries(pose)) {
    const bone = bones.get(resolve(name));
    if (!bone) throw new Error(`Hueso «${resolve(name)}» no encontrado. Disponibles: ${[...bones.keys()].join(", ")}`);
    q.setFromEuler(e.set(rot[0], rot[1], rot[2]));
    bone.quaternion.multiply(q);
  }
};
