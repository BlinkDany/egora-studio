/**
 * Ciclorama: suelo + curva + fondo en una sola superficie (estudio infinito, sin esquina visible).
 * Escenario neutro reutilizable para personajes, productos y explicaciones; cubre bien el 9:16.
 */
import React, { useMemo } from "react";
import * as THREE from "three";
import { Mat } from "../materials/components";
import type { MaterialPreset } from "../materials/presets";

export const Cyclorama: React.FC<{
  color: string;
  width?: number;
  /** Profundidad del suelo delante de la curva. */
  depth?: number;
  /** Altura del fondo. */
  height?: number;
  /** Radio de la curva suelo–pared. */
  radius?: number;
  /** z de la pared del fondo. */
  z?: number;
  preset?: MaterialPreset;
}> = ({ color, width = 30, depth = 14, height = 14, radius = 3, z = -3, preset = "mate" }) => {
  const geometry = useMemo(() => {
    const arc = (Math.PI / 2) * radius;
    const total = depth + arc + height;
    const g = new THREE.PlaneGeometry(width, total, 1, 96);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const s = pos.getY(i) + total / 2; // 0 = borde delantero, total = borde superior
      let y: number;
      let zz: number;
      if (s <= depth) {
        y = 0;
        zz = z + radius + (depth - s);
      } else if (s <= depth + arc) {
        const a = (s - depth) / radius;
        y = radius - Math.cos(a) * radius;
        zz = z + radius - Math.sin(a) * radius;
      } else {
        y = radius + (s - depth - arc);
        zz = z;
      }
      pos.setXYZ(i, pos.getX(i), y, zz);
    }
    // Con este barrido (x × dirección del perfil) las normales miran hacia arriba en el suelo y hacia +z al fondo.
    g.computeVertexNormals();
    return g;
  }, [width, depth, height, radius, z]);
  return (
    <mesh geometry={geometry} receiveShadow>
      <Mat preset={preset} color={color} />
    </mesh>
  );
};
