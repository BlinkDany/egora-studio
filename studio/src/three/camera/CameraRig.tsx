/**
 * Cámara por keyframes. Se aplica durante el render (no en un efecto) para que esté en su sitio
 * antes de que <ThreeCanvas> pinte el frame. Prohibido `useFrame()` de R3F.
 */
import { useThree } from "@react-three/fiber";
import type React from "react";
import type * as THREE from "three";
import { keyNum, keyVec3, wobble, type Ease, type Vec3 } from "../animation/keyframes";

export type CameraPose = { position: Vec3; target: Vec3; fov?: number; roll?: number };
export type CameraKey = { f: number; position: Vec3; target: Vec3; fov?: number; roll?: number; ease?: Ease };

export const CameraRig: React.FC<CameraPose> = ({ position, target, fov = 32, roll = 0 }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  camera.position.set(...position);
  camera.up.set(Math.sin(roll), Math.cos(roll), 0);
  camera.lookAt(...target);
  if (camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  return null;
};

/**
 * Pose de cámara en `frame` a partir de claves (posición, objetivo, fov, roll).
 * `handheld` añade un leve movimiento de cámara en mano (unidades de mundo; 0.02 ≈ sutil).
 */
export const cameraAt = (frame: number, keys: CameraKey[], handheld = 0): CameraPose => {
  const pos = keyVec3(frame, keys.map((k) => ({ f: k.f, v: k.position, ease: k.ease })));
  const target = keyVec3(frame, keys.map((k) => ({ f: k.f, v: k.target, ease: k.ease })));
  const fov = keyNum(frame, keys.map((k) => ({ f: k.f, v: k.fov ?? 32, ease: k.ease })));
  const roll = keyNum(frame, keys.map((k) => ({ f: k.f, v: k.roll ?? 0, ease: k.ease })));
  if (handheld > 0) {
    pos[0] += wobble(frame, 1) * handheld;
    pos[1] += wobble(frame, 2) * handheld;
    target[0] += wobble(frame, 3) * handheld * 0.5;
  }
  return { position: pos, target, fov, roll };
};

/**
 * Encuadres de referencia para 9:16 (distancia y fov para un sujeto de ~1.7 u de alto).
 * Punto de partida; cada pieza los ajusta. El sujeto suele ir en los 2/3 inferiores y deja aire
 * arriba para texto; evitar planos generales anchos que desperdician la vertical.
 */
export const verticalShots = {
  /** Cuerpo entero con aire para título arriba. */
  entero: { fov: 30, distance: 7.2, targetY: 1.25 },
  /** Rodillas hacia arriba. */
  americano: { fov: 28, distance: 5.2, targetY: 1.15 },
  /** Cintura hacia arriba. */
  medio: { fov: 26, distance: 3.6, targetY: 1.3 },
  /** Rostro. */
  primerPlano: { fov: 24, distance: 2.1, targetY: 1.5 },
} as const;
