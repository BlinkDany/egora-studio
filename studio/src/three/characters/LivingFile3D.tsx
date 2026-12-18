/**
 * LivingFile3D — hoja de cálculo genérica con vida, en 3D real (registro B).
 * Geometría por código (cuerpo, ojos, extremidades) + rostro desde una ilustración externa
 * (`faceTexture`, SVG/PNG con cejas y boca sobre fondo transparente). Sin marcas de terceros.
 * Origen: centro de los pies. Alto ≈ 1,5 unidades.
 *
 * Exploración de la prueba técnica 3D (2026-12-10). No es mascota de marca.
 */
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { brand, creative, mix } from "../../theme";
import { ToyMaterial } from "../materials/components";

type Vec3 = [number, number, number];

export type LivingFile3DProps = {
  position?: Vec3;
  rotation?: Vec3;
  color?: string;
  /** Escala no uniforme para squash & stretch (1 = reposo). */
  squash?: number;
  /** 0 = abiertos, 1 = cerrados. */
  blink?: number;
  /** Tamaño de los ojos (sorpresa > 1). */
  eyeScale?: number;
  /** Dirección de la mirada, −1…1 en x e y. */
  look?: [number, number];
  /** Ángulo de los brazos en radianes (0 = colgando, ~2,4 = arriba). */
  arms?: number;
  faceTexture?: THREE.Texture | null;
  sweat?: number;
};

const W = 1;
const H = 1.3;
const D = 0.34;
const LEG = 0.2;
const BODY_Y = LEG + H / 2;

export const LivingFile3D: React.FC<LivingFile3DProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  color = creative.salvia,
  squash = 1,
  blink = 0,
  eyeScale = 1,
  look = [0, 0],
  arms = 0.3,
  faceTexture,
  sweat = 0,
}) => {
  const body = useMemo(() => new RoundedBoxGeometry(W, H, D, 6, 0.1), []);
  const tile = useMemo(() => new RoundedBoxGeometry(0.24, 0.12, 0.04, 3, 0.02), []);
  const corner = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.26, 0);
    s.lineTo(0, -0.26);
    s.lineTo(-0.26, -0.26);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 });
  }, []);

  const limb = mix(color, brand.carbon, 0.55);
  const tileColor = mix(color, "#FFFFFF", 0.6);
  // Volumen constante: si se aplasta en Y, se ensancha en X/Z.
  const sx = 1 / Math.sqrt(squash);

  return (
    <group position={position} rotation={rotation}>
      <group scale={[sx, squash, sx]}>
        {/* piernas y pies */}
        {[-0.24, 0.24].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh position={[0, LEG / 2 + 0.02, 0]} castShadow>
              <capsuleGeometry args={[0.055, LEG - 0.06, 4, 12]} />
              <ToyMaterial color={limb} />
            </mesh>
            <mesh position={[0, 0.045, 0.06]} scale={[1, 0.55, 1.35]} castShadow>
              <sphereGeometry args={[0.11, 24, 16]} />
              <ToyMaterial color={limb} roughness={0.5} />
            </mesh>
          </group>
        ))}

        {/* cuerpo */}
        <mesh geometry={body} position={[0, BODY_Y, 0]} castShadow receiveShadow>
          <ToyMaterial color={color} />
        </mesh>
        {/* esquina doblada */}
        <mesh geometry={corner} position={[W / 2 - 0.035, LEG + H - 0.035, D / 2 - 0.012]} castShadow>
          <ToyMaterial color={mix(color, brand.carbon, 0.2)} />
        </mesh>

        {/* barriga: cuadrícula en relieve */}
        {[0, 1].map((r) =>
          [-1, 0, 1].map((c) => (
            <mesh key={`${r}${c}`} geometry={tile} position={[c * 0.27, LEG + 0.2 + r * 0.15, D / 2 + 0.01]} castShadow>
              <ToyMaterial color={tileColor} roughness={0.6} />
            </mesh>
          )),
        )}

        {/* ojos 3D */}
        {[-0.2, 0.2].map((x) => (
          <group key={x} position={[x, LEG + 0.92, D / 2 + 0.02]} scale={[eyeScale, eyeScale * Math.max(0.06, 1 - blink), eyeScale]}>
            <mesh scale={[1, 1.15, 0.55]} castShadow>
              <sphereGeometry args={[0.12, 32, 24]} />
              <meshPhysicalMaterial color="#FFFFFF" roughness={0.18} clearcoat={1} clearcoatRoughness={0.1} />
            </mesh>
            <mesh position={[look[0] * 0.045, look[1] * 0.05, 0.058]} scale={[1, 1, 0.5]}>
              <sphereGeometry args={[0.058, 24, 16]} />
              <meshPhysicalMaterial color={brand.carbon} roughness={0.1} clearcoat={1} />
            </mesh>
            <mesh position={[look[0] * 0.045 + 0.022, look[1] * 0.05 + 0.025, 0.088]}>
              <sphereGeometry args={[0.016, 12, 8]} />
              <meshBasicMaterial color="#FFFFFF" />
            </mesh>
          </group>
        ))}

        {/* rostro ilustrado (cejas y boca) */}
        {faceTexture && (
          <mesh position={[0, LEG + 0.95, D / 2 + 0.004]}>
            <planeGeometry args={[0.9, 0.9]} />
            <meshStandardMaterial map={faceTexture} transparent roughness={0.6} depthWrite={false} polygonOffset polygonOffsetFactor={-2} />
          </mesh>
        )}

        {/* brazos */}
        {[-1, 1].map((side) => (
          <group key={side} position={[side * (W / 2 + 0.02), LEG + 0.62, 0]} rotation={[0, 0, side * arms]}>
            <mesh position={[0, -0.2, 0]} castShadow>
              <capsuleGeometry args={[0.05, 0.3, 4, 12]} />
              <ToyMaterial color={limb} />
            </mesh>
            <mesh position={[0, -0.4, 0]} castShadow>
              <sphereGeometry args={[0.085, 20, 14]} />
              <ToyMaterial color={limb} />
            </mesh>
          </group>
        ))}

        {/* gota de sudor */}
        {sweat > 0 && (
          <mesh position={[W / 2 + 0.06, LEG + H - 0.1 - (1 - sweat) * 0.1, D / 2]} scale={[0.8 * sweat, 1.15 * sweat, 0.6 * sweat]}>
            <sphereGeometry args={[0.075, 24, 16]} />
            <meshPhysicalMaterial color={creative.lavandaSuave} roughness={0.05} clearcoat={1} transmission={0.4} thickness={0.2} />
          </mesh>
        )}
      </group>
    </group>
  );
};
