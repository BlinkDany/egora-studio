/**
 * Lab · Diorama3DTest — PRUEBA TÉCNICA de 3 s (90 f) para la estética «Diorama de juguete».
 * Evalúa: geometría 3D real, materiales estilizados, luz cálida y sombras, profundidad de campo,
 * movimiento de cámara, animación expresiva e integración de recursos externos (GLB + ilustraciones SVG).
 * No es el piloto ni diseño final de personajes.
 */
import { Bloom, DepthOfField, N8AO, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ThreeCanvas } from "@remotion/three";
import { ToneMappingMode } from "postprocessing";
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { FilmGrain } from "../../../components";
import { brand, creative, ease, fontFamily, mix } from "../../../theme";
import { CameraRig, LivingFile3D, StableEffectComposer, useGltf, useGltfClip, useGltfScene, useTextureAsset, WarmStudioLights } from "../../../three";
import { HardwareStoreSet } from "./set";

export const diorama3DTestSchema = z.object({
  /** Efectos de posprocesado activos: ao, dof, bloom, vig, tone. */
  fx: z.array(z.enum(["ao", "dof", "bloom", "vig", "tone"])),
  showTag: z.boolean(),
});

export const DIORAMA_TEST_FRAMES = 90;

const c = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp3 = (t: number, a: [number, number, number], b: [number, number, number]): [number, number, number] => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

const FILE_NAME = "Inventario_FINAL_final_v3_ahorasí_ESTE_SÍ.xlsx";

/** Modelo externo (GLB) con su clip de animación reproducido por frame. */
const PvcTubes: React.FC<{ seconds: number }> = ({ seconds }) => {
  const gltf = useGltf("assets/lab/tubos-pvc.glb");
  const scene = useGltfScene(gltf);
  useGltfClip(gltf, scene, "rodar", seconds % 2);
  return <primitive object={scene} position={[-1.15, 0, 0.75]} rotation={[0, 0.7, 0]} scale={1.6} />;
};

const Scene: React.FC<{ fx: string[] }> = ({ fx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const faces = {
    calm: useTextureAsset("assets/lab/face-calm.svg"),
    shock: useTextureAsset("assets/lab/face-shock.svg"),
    worried: useTextureAsset("assets/lab/face-worried.svg"),
  };

  // Cámara: de plano general a plano medio bajo, con leve arco.
  const t = interpolate(frame, [0, 84], [0, 1], { ...c, easing: ease.camera });
  const camPos = lerp3(t, [4.2, 3.6, 12.5], [1.1, 1.35, 6.2]);
  const camTarget = lerp3(t, [0, 1.1, -0.6], [0, 0.62, 0]);

  // Personaje: respiración → anticipación → salto → aterrizaje → asentamiento elástico.
  const breathe = 1 + Math.sin(frame / 4.5) * 0.02;
  const anticip = interpolate(frame, [20, 32], [0, 1], { ...c, easing: Easing.inOut(Easing.quad) });
  const air = interpolate(frame, [32, 40, 48], [0, 1, 0], { ...c, easing: Easing.inOut(Easing.sin) });
  const jumpY = air * 0.6;
  const land = spring({ frame: frame - 48, fps, config: { damping: 7, stiffness: 180, mass: 0.6 } });
  let squash = breathe;
  if (frame >= 20 && frame < 32) squash = 1 - 0.2 * anticip;
  else if (frame >= 32 && frame < 48) squash = interpolate(frame, [32, 36, 44, 48], [0.8, 1.22, 1.05, 1.15], c);
  else if (frame >= 48) squash = interpolate(land, [0, 1], [0.72, 1]);

  const arms =
    frame < 20 ? 0.28 + Math.sin(frame / 4.5) * 0.04 : frame < 32 ? interpolate(anticip, [0, 1], [0.28, 0.05]) : frame < 50 ? interpolate(frame, [32, 40], [0.05, 2.5], c) : interpolate(frame, [50, 62], [2.5, 0.55], { ...c, easing: ease.enter });
  const shock = frame >= 50 && frame < 70;
  const face = frame < 50 ? faces.calm : shock ? faces.shock : faces.worried;
  const eyeScale = shock ? interpolate(frame, [50, 56], [1, 1.35], { ...c, easing: Easing.out(Easing.back(3)) }) : 1;
  const blink = interpolate(frame, [10, 12, 14], [0, 1, 0], c) + interpolate(frame, [70, 72, 74], [0, 1, 0], c);
  const look: [number, number] = frame < 50 ? [0.25, 0] : frame < 70 ? [0, 0.1] : [0.55, -0.85];
  const sweat = interpolate(frame, [74, 86], [0, 1], { ...c, easing: ease.enter });
  const charPos: [number, number, number] = [0, jumpY, 0.25];

  return (
    <>
      <color attach="background" args={[mix(creative.crema, creative.durazno, 0.3)]} />
      <CameraRig position={camPos} target={camTarget} fov={34} />
      <WarmStudioLights />
      <HardwareStoreSet />
      <PvcTubes seconds={frame / fps} />
      <LivingFile3D
        position={charPos}
        rotation={[0, interpolate(frame, [0, 84], [0.45, 0.08], c), interpolate(air, [0, 1], [0, -0.08])]}
        squash={squash}
        arms={arms}
        blink={blink}
        eyeScale={eyeScale}
        look={look}
        faceTexture={face}
        sweat={sweat}
      />
      {fx.length > 0 && (
        <StableEffectComposer multisampling={4}>
          {[
            fx.includes("ao") && <N8AO key="ao" aoRadius={0.6} intensity={2.2} distanceFalloff={0.8} color={mix(creative.durazno, brand.carbon, 0.75)} />,
            fx.includes("dof") && <DepthOfField key="dof" target={[0, 1.12 + jumpY, 0.42]} focalLength={0.03} bokehScale={4} />,
            fx.includes("bloom") && <Bloom key="bloom" intensity={0.35} luminanceThreshold={0.92} mipmapBlur />,
            fx.includes("vig") && <Vignette key="vig" offset={0.32} darkness={0.42} />,
            fx.includes("tone") && <ToneMapping key="tone" mode={ToneMappingMode.NEUTRAL} />,
          ].filter((e): e is React.JSX.Element => Boolean(e))}
        </StableEffectComposer>
      )}
    </>
  );
};

export const Diorama3DTest: React.FC<z.infer<typeof diorama3DTestSchema>> = ({ fx, showTag }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  // El nombre se escribe solo, acelerando, y se sale del cuadro.
  const chars = Math.round(interpolate(frame, [62, 89], [0, FILE_NAME.length], { ...c, easing: Easing.in(Easing.quad) }));
  return (
    <AbsoluteFill style={{ backgroundColor: creative.crema }}>
      <ThreeCanvas width={width} height={height} shadows="percentage" gl={{ antialias: true }}>
        <Scene fx={fx} />
      </ThreeCanvas>
      {chars > 0 && (
        <div style={{ position: "absolute", top: 1330, left: 150, whiteSpace: "nowrap", padding: "14px 26px", borderRadius: 18, background: "rgba(255,255,255,0.92)", boxShadow: "0 18px 40px rgba(17,18,22,0.18)", fontFamily: fontFamily.display, fontWeight: 700, fontSize: 66, color: brand.carbon }}>
          <span style={{ background: mix(creative.lavandaSuave, "#FFFFFF", 0.2) }}>{FILE_NAME.slice(0, chars)}</span>
          <span style={{ display: "inline-block", width: 5, height: 66, marginLeft: 4, verticalAlign: "-10px", background: brand.lavanda }} />
        </div>
      )}
      <FilmGrain opacity={0.05} />
      {showTag && (
        <div style={{ position: "absolute", top: 60, left: 60, padding: "10px 22px", borderRadius: 999, background: brand.carbon, color: "#FFFFFF", fontFamily: fontFamily.text, fontWeight: 600, fontSize: 28 }}>
          Prueba técnica 3D · Diorama · f{frame}
        </div>
      )}
    </AbsoluteFill>
  );
};
