/**
 * Esquemas de iluminación reutilizables (PROPUESTA técnica).
 *
 * Cada preset define clave (con sombras suaves), relleno hemisférico, contraluz y entorno de reflejos.
 * Lección de la prueba Diorama3DTest: un suelo/relleno teñido de durazno + clave cálida + fondo crema
 * producían una dominante marrón. Ahora el relleno del suelo es neutro y la calidez se dosifica en la clave.
 */
import React from "react";
import { brand, creative, mix } from "../../theme";
import type { Vec3 } from "../animation/keyframes";
import { StudioEnvironment } from "./StudioEnvironment";
import { kelvin } from "./kelvin";

export type LightPreset = "estudio" | "calido" | "dia" | "noche";

type PresetSpec = {
  key: { k: number; intensity: number };
  sky: string;
  ground: string;
  hemi: number;
  rim: { color: string; intensity: number };
  env: number;
};

const PRESETS: Record<LightPreset, PresetSpec> = {
  /** Neutro y limpio: la referencia por defecto para personajes. */
  estudio: { key: { k: 5600, intensity: 3.0 }, sky: kelvin(7000), ground: "#C9C9D0", hemi: 0.45, rim: { color: creative.lavandaSuave, intensity: 1.6 }, env: 0.4 },
  /** Cálido controlado: interiores acogedores (tienda, oficina al atardecer) sin dominante marrón. */
  calido: { key: { k: 4300, intensity: 3.0 }, sky: kelvin(6200), ground: mix("#C9C9D0", creative.durazno, 0.18), hemi: 0.45, rim: { color: creative.lavandaSuave, intensity: 1.6 }, env: 0.4 },
  /** Exterior de día: clave fuerte y cielo frío. */
  dia: { key: { k: 6000, intensity: 3.4 }, sky: kelvin(9500), ground: mix("#C9C9D0", creative.salvia, 0.3), hemi: 0.55, rim: { color: "#FFFFFF", intensity: 1.0 }, env: 0.45 },
  /** Noche / pantalla: clave tenue lavanda, contraluz frío. */
  noche: { key: { k: 7500, intensity: 1.2 }, sky: mix(brand.lavanda, brand.carbon, 0.4), ground: brand.carbon, hemi: 0.35, rim: { color: brand.lavanda, intensity: 2.2 }, env: 0.25 },
};

export const LightRig: React.FC<{
  preset?: LightPreset;
  keyPosition?: Vec3;
  /** Multiplicador global de intensidad. */
  exposure?: number;
  /** Semilado del área de sombras (unidades) alrededor del origen. */
  shadowSize?: number;
  /** Reflejos de entorno (RoomEnvironment): da riqueza a plásticos y barnices. */
  environment?: boolean;
}> = ({ preset = "estudio", keyPosition = [4.2, 6, 3.6], exposure = 1, shadowSize = 5, environment = true }) => {
  const p = PRESETS[preset];
  return (
    <>
      {environment && <StudioEnvironment intensity={p.env * exposure} />}
      <hemisphereLight args={[p.sky, p.ground, p.hemi * exposure]} />
      <directionalLight
        castShadow
        position={keyPosition}
        intensity={p.key.intensity * exposure}
        color={kelvin(p.key.k)}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
        shadow-normalBias={0.025}
        shadow-radius={8}
        shadow-camera-left={-shadowSize}
        shadow-camera-right={shadowSize}
        shadow-camera-top={shadowSize}
        shadow-camera-bottom={-shadowSize}
        shadow-camera-near={0.5}
        shadow-camera-far={25}
      />
      <directionalLight position={[-4, 3.5, -3]} intensity={p.rim.intensity * exposure} color={p.rim.color} />
    </>
  );
};

/** Iluminación de la prueba Diorama3DTest (conservada para reproducirla). Preferir <LightRig>. */
export const WarmStudioLights: React.FC<{ keyPosition?: Vec3; keyIntensity?: number; shadowSize?: number }> = ({
  keyPosition = [3.2, 6, 4.5],
  keyIntensity = 2.6,
  shadowSize = 5,
}) => (
  <>
    <hemisphereLight args={[mix(creative.crema, "#FFFFFF", 0.3), mix(creative.durazno, brand.carbon, 0.45), 0.9]} />
    <directionalLight
      castShadow
      position={keyPosition}
      intensity={keyIntensity}
      color={mix("#FFFFFF", creative.durazno, 0.28)}
      shadow-mapSize={[2048, 2048]}
      shadow-bias={-0.0003}
      shadow-normalBias={0.025}
      shadow-radius={8}
      shadow-camera-left={-shadowSize}
      shadow-camera-right={shadowSize}
      shadow-camera-top={shadowSize}
      shadow-camera-bottom={-shadowSize}
      shadow-camera-near={0.5}
      shadow-camera-far={20}
    />
    <directionalLight position={[-4, 3.5, -3]} intensity={1.1} color={creative.lavandaSuave} />
  </>
);
