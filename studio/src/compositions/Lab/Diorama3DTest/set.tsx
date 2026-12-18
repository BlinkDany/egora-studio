/** Escenografía de la ferretería en miniatura (prueba técnica 3D). Geometría por código. */
import React, { useMemo } from "react";
import { random } from "remotion";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { brand, creative, mix } from "../../../theme";
import { MatteMaterial, ToyMaterial } from "../../../three";

const wood = mix(creative.durazno, brand.carbon, 0.22);
const wall = mix(mix(creative.crema, creative.durazno, 0.35), brand.carbon, 0.06);

const RBox: React.FC<{ size: [number, number, number]; radius?: number; position: [number, number, number]; rotation?: [number, number, number]; children: React.ReactNode }> = ({
  size,
  radius = 0.04,
  position,
  rotation,
  children,
}) => {
  const g = useMemo(() => new RoundedBoxGeometry(size[0], size[1], size[2], 4, radius), [size, radius]);
  return (
    <mesh geometry={g} position={position} rotation={rotation} castShadow receiveShadow>
      {children}
    </mesh>
  );
};

const PALETTE = [creative.salvia, creative.lavandaSuave, creative.durazno, brand.plata, mix(creative.salvia, brand.carbon, 0.2)];

const Shelf: React.FC<{ y: number; seed: string }> = ({ y, seed }) => (
  <group position={[0, y, -2.9]}>
    <RBox size={[7, 0.08, 0.55]} position={[0, 0, 0]}>
      <MatteMaterial color={mix(wood, brand.carbon, 0.15)} />
    </RBox>
    {Array.from({ length: 9 }).map((_, i) => {
      const r = random(`${seed}-${i}`);
      const h = 0.35 + r * 0.4;
      const w = 0.45 + random(`${seed}-w-${i}`) * 0.25;
      const x = -3.1 + i * 0.75;
      if (i % 4 === 2) {
        // atado de tubos
        return (
          <group key={i} position={[x, 0.12, 0]} rotation={[0, 0, Math.PI / 2]}>
            {[0, 1, 2].map((k) => (
              <mesh key={k} position={[0.08 * (k % 2), 0, -0.12 + k * 0.12]} castShadow>
                <cylinderGeometry args={[0.07, 0.07, 0.6, 20, 1, true]} />
                <meshStandardMaterial color="#EEF0F3" roughness={0.4} side={2} />
              </mesh>
            ))}
          </group>
        );
      }
      return (
        <RBox key={i} size={[w, h, 0.4]} radius={0.05} position={[x, h / 2 + 0.04, 0]}>
          <ToyMaterial color={PALETTE[Math.floor(r * PALETTE.length)]} roughness={0.6} clearcoat={0.1} />
        </RBox>
      );
    })}
  </group>
);

export const HardwareStoreSet: React.FC = () => (
  <group>
    {/* pared y suelo */}
    <mesh position={[0, 3, -3.25]} receiveShadow>
      <planeGeometry args={[24, 14]} />
      <MatteMaterial color={wall} />
    </mesh>
    <mesh position={[0, -1.6, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[24, 14]} />
      <MatteMaterial color={mix(wood, brand.carbon, 0.35)} />
    </mesh>
    <Shelf y={0.9} seed="s1" />
    <Shelf y={1.9} seed="s2" />
    <Shelf y={2.9} seed="s3" />

    {/* mostrador */}
    <RBox size={[6.4, 1.6, 2.3]} radius={0.08} position={[0, -0.84, 0.2]}>
      <MatteMaterial color={mix(wood, brand.carbon, 0.12)} roughness={0.75} />
    </RBox>
    <RBox size={[6.6, 0.1, 2.45]} radius={0.04} position={[0, -0.05, 0.2]}>
      <MatteMaterial color={mix(wood, "#FFFFFF", 0.12)} roughness={0.6} />
    </RBox>

    {/* lámpara colgante */}
    <group position={[-1.2, 2.75, 0.4]}>
      <mesh position={[0, 1.6, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 3.2, 8]} />
        <meshStandardMaterial color={brand.carbon} />
      </mesh>
      <mesh castShadow>
        <coneGeometry args={[0.42, 0.42, 40, 1, true]} />
        <ToyMaterial color={creative.durazno} clearcoat={0.5} />
      </mesh>
      <mesh position={[0, -0.18, 0]}>
        <sphereGeometry args={[0.11, 24, 16]} />
        <meshStandardMaterial color="#FFF4E0" emissive="#FFD9A8" emissiveIntensity={6} />
      </mesh>
      <pointLight position={[0, -0.3, 0]} intensity={5} distance={7} decay={1.6} color="#FFC890" />
    </group>

    {/* caja registradora (código) */}
    <group position={[2.05, 0, -0.35]} rotation={[0, -0.45, 0]}>
      <RBox size={[1.1, 0.42, 0.85]} radius={0.08} position={[0, 0.21, 0]}>
        <ToyMaterial color={creative.lavandaSuave} />
      </RBox>
      <RBox size={[0.9, 0.5, 0.08]} radius={0.04} position={[0, 0.7, -0.22]} rotation={[-0.25, 0, 0]}>
        <ToyMaterial color={mix(creative.lavandaSuave, brand.lavanda, 0.4)} />
      </RBox>
      {Array.from({ length: 6 }).map((_, i) => (
        <RBox key={i} size={[0.16, 0.06, 0.14]} radius={0.025} position={[-0.25 + (i % 3) * 0.25, 0.45, 0.05 + Math.floor(i / 3) * 0.2]}>
          <ToyMaterial color={i === 5 ? creative.durazno : "#FFFFFF"} />
        </RBox>
      ))}
    </group>
  </group>
);
