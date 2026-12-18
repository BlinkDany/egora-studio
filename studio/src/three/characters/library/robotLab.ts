/**
 * Ficha de LABORATORIO: RobotExpressive (CC0, Tomás Laulhé / Quaternius; morphs de Don McCurdy).
 * Solo para pruebas técnicas de personaje articulado. NO es un personaje de EGORA ni una mascota.
 * Medidas comprobadas con scripts/inspect-model.mjs: 4.77 u de alto sin escalar, 43 huesos,
 * 14 clips, 3 morphs faciales en las mallas Head_2/3/4.
 */
import { brand, creative, mix } from "../../../theme";
import type { CharacterDef } from "../types";

const SCALE = 0.36;

export const robotLab: CharacterDef = {
  id: "robot-lab",
  name: "Robot de laboratorio (CC0)",
  src: "assets/lab/robot-expressive/RobotExpressive.glb",
  scale: SCALE,
  height: 4.77 * SCALE,
  eyeHeight: 4.0 * SCALE,
  clips: {
    reposo: "Idle",
    saludar: "Wave",
    saltar: "Jump",
    negar: "No",
    asentir: "Yes",
    pulgar: "ThumbsUp",
    caminar: "Walking",
    correr: "Running",
    bailar: "Dance",
  },
  expressions: {
    neutral: {},
    sorpresa: { Surprised: 1 },
    tristeza: { Sad: 1 },
    enojo: { Angry: 1 },
  },
  bones: { cabeza: "Head", cuello: "Neck", torso: "Abdomen", caderas: "Hips", brazoIzq: "UpperArmL", brazoDer: "UpperArmR" },
  // Re-vestido de prueba con la paleta creativa (demuestra el sistema; no es un diseño aprobado).
  materials: {
    Main: { preset: "juguete", color: creative.durazno },
    Grey: { preset: "arcilla", color: mix(creative.crema, "#FFFFFF", 0.2) },
    Black: { preset: "brillante", color: brand.carbon },
  },
  license: {
    license: "CC0-1.0",
    author: "Tomás Laulhé (Quaternius); morph targets: Don McCurdy",
    source: "github.com/mrdoob/three.js — examples/models/gltf/RobotExpressive (r180)",
    labOnly: true,
  },
};
