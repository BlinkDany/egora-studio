/**
 * Biblioteca de materiales estilizados (PROPUESTA técnica, no acabado aprobado).
 * Sirve para escenografía hecha por código y para «re-vestir» modelos externos (GLB) con la paleta
 * de la pieza sin reexportarlos. Los colores se pasan siempre desde `theme`.
 */
import * as THREE from "three";

export type MaterialPreset =
  | "juguete" // plástico satinado con barniz suave
  | "mate" // pintura/madera mate
  | "arcilla" // plastilina: muy rugoso, con brillo de borde
  | "brillante" // plástico lacado (ojos, botones)
  | "tela" // fieltro / tela con sheen
  | "metal" // metal satinado (registro A o detalles)
  | "vidrio" // transmisión (gotas, pantallas)
  | "emisivo"; // pantallas, bombillas

export type MaterialSpec = {
  preset: MaterialPreset;
  color: string;
  roughness?: number;
  /** Solo emisivo/brillante: intensidad de emisión. */
  emissiveIntensity?: number;
  /** Conservar el mapa de color (textura) del material original al re-vestir un GLB. */
  keepMap?: boolean;
};

export const createMaterial = (spec: MaterialSpec, original?: THREE.Material): THREE.Material => {
  const color = new THREE.Color(spec.color);
  const sheenColor = color.clone().lerp(new THREE.Color("#FFFFFF"), 0.5);
  let m: THREE.MeshPhysicalMaterial;
  switch (spec.preset) {
    case "juguete":
      m = new THREE.MeshPhysicalMaterial({ color, roughness: spec.roughness ?? 0.42, clearcoat: 0.4, clearcoatRoughness: 0.3, sheen: 0.25, sheenColor });
      break;
    case "mate":
      m = new THREE.MeshPhysicalMaterial({ color, roughness: spec.roughness ?? 0.85 });
      break;
    case "arcilla":
      m = new THREE.MeshPhysicalMaterial({ color, roughness: spec.roughness ?? 0.95, sheen: 0.6, sheenRoughness: 0.5, sheenColor });
      break;
    case "brillante":
      m = new THREE.MeshPhysicalMaterial({ color, roughness: spec.roughness ?? 0.18, clearcoat: 1, clearcoatRoughness: 0.08 });
      break;
    case "tela":
      m = new THREE.MeshPhysicalMaterial({ color, roughness: spec.roughness ?? 1, sheen: 1, sheenRoughness: 0.35, sheenColor });
      break;
    case "metal":
      m = new THREE.MeshPhysicalMaterial({ color, roughness: spec.roughness ?? 0.32, metalness: 1, clearcoat: 0.3 });
      break;
    case "vidrio":
      m = new THREE.MeshPhysicalMaterial({ color, roughness: spec.roughness ?? 0.05, transmission: 1, thickness: 0.3, ior: 1.33 });
      break;
    case "emisivo":
      m = new THREE.MeshPhysicalMaterial({ color, roughness: spec.roughness ?? 0.5, emissive: color, emissiveIntensity: spec.emissiveIntensity ?? 1.5 });
      break;
  }
  const src = original as THREE.MeshStandardMaterial | undefined;
  if (spec.keepMap && src?.map) m.map = src.map;
  if (src?.normalMap) m.normalMap = src.normalMap;
  m.name = original?.name ?? spec.preset;
  return m;
};

/**
 * Sustituye materiales de un modelo por nombre de material (como aparece en Blender/glTF).
 * Los materiales sin regla se conservan. Devuelve los nombres no encontrados para avisar.
 */
export const restyleMaterials = (root: THREE.Object3D, rules: Record<string, MaterialSpec>): string[] => {
  const cache = new Map<string, THREE.Material>();
  const used = new Set<string>();
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    const swap = (mat: THREE.Material) => {
      const rule = rules[mat.name];
      if (!rule) return mat;
      used.add(mat.name);
      if (!cache.has(mat.name)) cache.set(mat.name, createMaterial(rule, mat));
      return cache.get(mat.name)!;
    };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(swap) : swap(mesh.material);
  });
  return Object.keys(rules).filter((n) => !used.has(n));
};

/** Nombres de material de un modelo (útil para escribir las reglas de re-vestido). */
export const listMaterials = (root: THREE.Object3D): string[] => {
  const names = new Set<string>();
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach((m) => names.add(m.name));
  });
  return [...names];
};
