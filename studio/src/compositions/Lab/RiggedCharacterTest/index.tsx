/**
 * Lab · RiggedCharacterTest — PRUEBA TÉCNICA (4 s) de personaje articulado desde GLB externo.
 *
 * Evalúa la arquitectura reutilizable de src/three y src/audio:
 *  - ficha de personaje (clips/expresiones/huesos semánticos) · mezcla de clips por línea de tiempo
 *  - morph targets faciales · pose aditiva de huesos · squash & stretch sobre el esqueleto
 *  - re-vestido de materiales del GLB con presets · esquema de luz neutro + entorno de reflejos
 *  - cámara por keyframes con cámara en mano · profundidad de campo con rango explícito
 *  - composición vertical (sujeto abajo, aire arriba para texto) · SFX sincronizados
 * Modelo: RobotExpressive (CC0, terceros). NO es un personaje de EGORA ni una mascota.
 */
import { ThreeCanvas } from "@remotion/three";
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { Sfx } from "../../../audio";
import { FilmGrain } from "../../../components";
import { brand, creative, ease, fontFamily } from "../../../theme";
import {
  cameraAt,
  CameraRig,
  Cyclorama,
  GltfCharacter,
  keyNum,
  LightRig,
  Mat,
  PostFx,
  robotLab,
  useGltf,
  useGltfClip,
  useGltfScene,
  type CameraKey,
  type ClipSegment,
  type ExpressionKey,
} from "../../../three";

export const riggedCharacterTestSchema = z.object({
  materials: z.enum(["ficha", "original"]),
  light: z.enum(["estudio", "calido", "dia", "noche"]),
  fx: z.boolean(),
  audio: z.boolean(),
  showTag: z.boolean(),
});

export const RIGGED_TEST_FRAMES = 120;

const c = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// --- Dirección de la prueba (todo en frames) ---------------------------------------------------
const CLIPS: ClipSegment[] = [
  { clip: "reposo", from: 0, to: 34 },
  { clip: "saludar", from: 26, to: 70, fadeIn: 8, fadeOut: 6 },
  { clip: "saltar", from: 66, to: 92, loop: false, offset: 0.05, fadeIn: 4, fadeOut: 6 },
  { clip: "negar", from: 88, to: 120, fadeIn: 6 },
];

const EXPRESSIONS: ExpressionKey[] = [
  { f: 0, e: "neutral" },
  { f: 62, e: "sorpresa", blend: 4 },
  { f: 90, e: "tristeza", blend: 8 },
];

// Cuerpo entero en los 2/3 inferiores; se abre en el salto para que la cabeza no invada el texto.
const CAMERA: CameraKey[] = [
  { f: 0, position: [1.5, 0.75, 8.2], target: [0, 1.25, 0], fov: 30 },
  { f: 60, position: [0.9, 0.9, 7.0], target: [0, 1.25, 0], fov: 29, ease: ease.camera },
  { f: 92, position: [0.6, 0.85, 7.9], target: [0, 1.45, 0], fov: 30, ease: Easing.inOut(Easing.sin) },
  { f: 120, position: [0.4, 1.0, 6.2], target: [0, 1.3, 0], fov: 28, ease: ease.camera },
];

/** Escenografía mínima: profundidad para la DOF y escala de referencia. */
const Props: React.FC = () => {
  const tubes = useGltf("assets/lab/tubos-pvc.glb");
  const scene = useGltfScene(tubes);
  useGltfClip(tubes, scene, "rodar", 0);
  return (
    <>
      <mesh position={[-1.5, 0.45, -1.6]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 0.9, 0.9]} />
        <Mat preset="juguete" color={creative.salvia} />
      </mesh>
      <mesh position={[1.45, 0.3, -1.2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.32, 0.32, 0.6, 48]} />
        <Mat preset="arcilla" color={creative.durazno} />
      </mesh>
      <mesh position={[1.25, 0.15, 1.2]} castShadow receiveShadow>
        <sphereGeometry args={[0.15, 48, 32]} />
        <Mat preset="brillante" color={brand.lavanda} />
      </mesh>
      <primitive object={scene} position={[-0.95, 0, 1.5]} rotation={[0, 0.5, 0]} scale={1.3} />
    </>
  );
};

const Scene: React.FC<{ materials: "ficha" | "original"; light: "estudio" | "calido" | "dia" | "noche"; fx: boolean }> = ({ materials, light, fx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cam = cameraAt(frame, CAMERA, 0.015);

  // Capa procedural: la cabeza busca la cámara al empezar e inclina con curiosidad al saludar.
  const headY = keyNum(frame, [
    { f: 0, v: -0.45 },
    { f: 24, v: 0.12, ease: ease.enter },
  ]);
  const headZ = keyNum(frame, [
    { f: 36, v: 0 },
    { f: 46, v: 0.18, ease: Easing.inOut(Easing.sin) },
    { f: 60, v: 0, ease: Easing.inOut(Easing.sin) },
  ]);

  // Squash & stretch caricaturesco encima del clip de salto.
  const land = spring({ frame: frame - 84, fps, config: { damping: 8, stiffness: 200, mass: 0.6 } });
  const stretch =
    frame < 66 ? 1 : frame < 84 ? interpolate(frame, [66, 70, 74, 82], [1, 0.86, 1.14, 1.04], c) : interpolate(land, [0, 1], [0.84, 1]);

  return (
    <>
      <color attach="background" args={[creative.lavandaSuave]} />
      <CameraRig {...cam} />
      <LightRig preset={light} />
      <Cyclorama color={creative.lavandaSuave} />
      <Props />
      <GltfCharacter
        def={robotLab}
        clips={CLIPS}
        expressions={EXPRESSIONS}
        pose={{ cabeza: [0, headY, headZ] }}
        materials={materials}
        stretch={stretch}
        rotation={[0, 0.18, 0]}
      />
      {fx && <PostFx focus={[0, robotLab.eyeHeight, 0.2]} focusRange={1.4} bokeh={2.2} ao={1.4} bloom={0.25} vignette={0.3} />}
    </>
  );
};

export const RiggedCharacterTest: React.FC<z.infer<typeof riggedCharacterTestSchema>> = ({ materials, light, fx, audio, showTag }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const titleIn = interpolate(frame, [6, 22], [0, 1], { ...c, easing: ease.enter });
  return (
    <AbsoluteFill style={{ backgroundColor: creative.crema }}>
      <ThreeCanvas width={width} height={height} shadows="percentage" gl={{ antialias: true }}>
        <Scene materials={materials} light={light} fx={fx} />
      </ThreeCanvas>
      {/* Tercio superior libre para texto: la composición vertical deja aire sobre el personaje. */}
      <div
        style={{
          position: "absolute",
          top: 250,
          width: "100%",
          textAlign: "center",
          opacity: titleIn,
          transform: `translateY(${(1 - titleIn) * 30}px)`,
          fontFamily: fontFamily.display,
          fontWeight: 700,
          fontSize: 76,
          lineHeight: 1.1,
          color: brand.carbon,
        }}
      >
        Espacio para
        <br />
        el texto en pantalla
      </div>
      <FilmGrain opacity={0.04} />
      {audio && (
        <>
          <Sfx id="lab/pop" at={62} />
          <Sfx id="lab/whoosh" at={68} />
          <Sfx id="lab/boing" at={84} />
        </>
      )}
      {showTag && (
        <div style={{ position: "absolute", top: 60, left: 60, right: 60, padding: "10px 22px", borderRadius: 24, background: brand.carbon, color: "#FFFFFF", fontFamily: fontFamily.text, fontWeight: 600, fontSize: 26, lineHeight: 1.35 }}>
          Prueba técnica · personaje articulado · f{frame}
          <br />
          Modelo CC0 de terceros (no es un personaje de EGORA) · materiales: {materials} · luz: {light}
        </div>
      )}
    </AbsoluteFill>
  );
};
