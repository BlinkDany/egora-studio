/** Materiales declarativos para geometría hecha por código (mismos presets que `createMaterial`). */
import React, { useMemo } from "react";
import { mix } from "../../theme";
import { createMaterial, type MaterialSpec } from "./presets";

/** Material por preset: `<mesh><Mat preset="juguete" color={creative.durazno} /></mesh>`. */
export const Mat: React.FC<MaterialSpec> = (spec) => {
  const key = JSON.stringify(spec);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const material = useMemo(() => createMaterial(spec), [key]);
  return <primitive object={material} attach="material" />;
};

/** Plástico de juguete satinado (compatibilidad con la prueba Diorama3DTest). */
export const ToyMaterial: React.FC<{ color: string; roughness?: number; clearcoat?: number; emissive?: string; emissiveIntensity?: number }> = ({
  color,
  roughness = 0.45,
  clearcoat = 0.35,
  emissive,
  emissiveIntensity = 0,
}) => (
  <meshPhysicalMaterial
    color={color}
    roughness={roughness}
    metalness={0}
    clearcoat={clearcoat}
    clearcoatRoughness={0.35}
    sheen={0.25}
    sheenColor={mix(color, "#FFFFFF", 0.5)}
    emissive={emissive ?? "#000000"}
    emissiveIntensity={emissiveIntensity}
  />
);

/** Madera/arcilla mate para escenografía. */
export const MatteMaterial: React.FC<{ color: string; roughness?: number }> = ({ color, roughness = 0.85 }) => (
  <meshStandardMaterial color={color} roughness={roughness} metalness={0} />
);
