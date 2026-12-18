/**
 * Mapa de entorno para reflejos (IBL) generado en local con RoomEnvironment de three.js:
 * sin HDRI externos ni descargas, determinista. Da brillos creíbles a barnices, plásticos y ojos.
 */
import { useThree } from "@react-three/fiber";
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export const StudioEnvironment: React.FC<{ intensity?: number }> = ({ intensity = 0.5 }) => {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const texture = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const t = pmrem.fromScene(room, 0.04).texture;
    room.dispose();
    pmrem.dispose();
    return t;
  }, [gl]);
  // Durante el render (no en un efecto): debe estar listo antes de que se pinte el frame.
  scene.environment = texture;
  scene.environmentIntensity = intensity;
  useEffect(
    () => () => {
      scene.environment = null;
      texture.dispose();
    },
    [scene, texture],
  );
  return null;
};
