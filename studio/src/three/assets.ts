/**
 * Carga determinista de recursos externos para escenas 3D (registro B/C).
 *
 * - Modelos glTF 2.0 (.glb/.gltf) exportados desde Blender u otra herramienta.
 * - Texturas e ilustraciones (.png/.jpg/.webp/.svg) creadas externamente.
 *
 * Todos los archivos viven en `public/assets/` y se cargan con `staticFile()`.
 * Los hooks suspenden (React `use()`): <ThreeCanvas> espera a <Suspense> antes de pintar
 * el frame, así que nunca se captura una escena a medio cargar. Usar SOLO dentro de <ThreeCanvas>.
 */
import { use, useMemo } from "react";
import { staticFile } from "remotion";
import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { clone as cloneSkinned } from "three/addons/utils/SkeletonUtils.js";

const gltfCache = new Map<string, Promise<GLTF>>();
const textureCache = new Map<string, Promise<THREE.Texture>>();

/** Carga un glTF/GLB de `public/` (ruta relativa, p. ej. "assets/models/x.glb"). */
export const useGltf = (path: string): GLTF => {
  let p = gltfCache.get(path);
  if (!p) {
    // Meshopt: compresión recomendada (gltf-transform optimize --compress meshopt). El decodificador
    // viene con three y no descarga nada. Draco/KTX2 no se habilitan (ver docs/estrategia/flujo-personajes-3d.md).
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    p = MeshoptDecoder.ready.then(() => loader.loadAsync(staticFile(path)));
    gltfCache.set(path, p);
  }
  return use(p);
};

/**
 * Copia independiente de la escena de un glTF (admite mallas con esqueleto), con sombras activadas.
 * Úsala con `<primitive object={...} />`.
 */
export const cloneGltfScene = (gltf: GLTF, { shadows = true } = {}): THREE.Object3D => {
  const root = cloneSkinned(gltf.scene);
  root.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) {
      o.castShadow = shadows;
      o.receiveShadow = shadows;
      // Las mallas con esqueleto se deforman fuera de su caja original: no recortarlas.
      if ((o as THREE.SkinnedMesh).isSkinnedMesh) o.frustumCulled = false;
    }
  });
  return root;
};

export const useGltfScene = (gltf: GLTF, { shadows = true } = {}): THREE.Object3D => useMemo(() => cloneGltfScene(gltf, { shadows }), [gltf, shadows]);

/**
 * Reproduce un clip de animación del glTF en el tiempo exacto `seconds` (derivado del frame).
 * Determinista: no usa el reloj de Three.js.
 */
export const useGltfClip = (gltf: GLTF, root: THREE.Object3D, clipName: string, seconds: number): void => {
  const mixer = useMemo(() => {
    const clip = THREE.AnimationClip.findByName(gltf.animations, clipName);
    if (!clip) throw new Error(`El modelo no tiene el clip «${clipName}»`);
    const m = new THREE.AnimationMixer(root);
    m.clipAction(clip).play();
    return m;
  }, [gltf, root, clipName]);
  mixer.setTime(seconds);
};

/** Carga una textura o ilustración (PNG/JPG/WebP/SVG con width y height definidos). */
export const useTextureAsset = (path: string, { srgb = true } = {}): THREE.Texture => {
  let p = textureCache.get(path);
  if (!p) {
    p = new THREE.TextureLoader().loadAsync(staticFile(path)).then((t) => {
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      return t;
    });
    textureCache.set(path, p);
  }
  return use(p);
};
