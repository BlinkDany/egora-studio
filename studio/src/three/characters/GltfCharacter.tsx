/**
 * Personaje articulado desde un GLB/glTF externo (esqueleto + clips + morph targets).
 *
 * Capas, en orden, recalculadas cada frame desde `useCurrentFrame()`:
 *   1. Clips del archivo mezclados por línea de tiempo (`clips`).
 *   2. Pose aditiva procedural sobre huesos (`pose`: mirar, inclinar, exagerar).
 *   3. Expresión facial por morph targets (`expressions`).
 *   4. Squash & stretch global con volumen constante (`stretch`).
 * Materiales: los del archivo, o re-vestidos con presets (`materials`) sin tocar el GLB.
 */
import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { applyBonePose, indexBones, type BonePose } from "../animation/bones";
import { useClipTimeline, type ClipSegment } from "../animation/clips";
import { applyMorphs, expressionAt, findMorphMeshes, type ExpressionKey } from "../animation/expressions";
import { squashScale, type Vec3 } from "../animation/keyframes";
import { cloneGltfScene, useGltf } from "../assets";
import { restyleMaterials, type MaterialSpec } from "../materials/presets";
import type { CharacterDef } from "./types";

export type GltfCharacterProps = {
  def: CharacterDef;
  clips: ClipSegment[];
  expressions?: ExpressionKey[];
  pose?: BonePose;
  /** "ficha" = re-vestido de la ficha; "original" = materiales del archivo; o reglas propias. */
  materials?: "ficha" | "original" | Record<string, MaterialSpec>;
  stretch?: number;
  position?: Vec3;
  rotation?: Vec3;
  /** Frame a usar (por defecto el de la secuencia actual). */
  frame?: number;
};

export const GltfCharacter: React.FC<GltfCharacterProps> = ({
  def,
  clips,
  expressions = [],
  pose,
  materials = "ficha",
  stretch = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  frame: frameProp,
}) => {
  const seqFrame = useCurrentFrame();
  const frame = frameProp ?? seqFrame;
  const { fps } = useVideoConfig();
  const gltf = useGltf(def.src);
  // Copia propia del modelo, re-vestida según `materials` (el GLB cargado no se modifica).
  const materialKey = typeof materials === "string" ? materials : JSON.stringify(materials);
  const scene = useMemo(() => {
    const root = cloneGltfScene(gltf);
    const rules = materials === "original" ? null : materials === "ficha" ? def.materials : materials;
    if (rules) {
      const missing = restyleMaterials(root, rules);
      if (missing.length) throw new Error(`${def.id}: materiales inexistentes en el modelo: ${missing.join(", ")}`);
    }
    return root;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gltf, def, materialKey]);

  const bones = useMemo(() => indexBones(scene), [scene]);
  const morphMeshes = useMemo(() => findMorphMeshes(scene), [scene]);
  const clipName = (n: string) => def.clips[n] ?? n;
  const boneName = (n: string) => def.bones[n] ?? n;

  useClipTimeline(gltf, scene, clips, frame, fps, clipName);
  if (pose) applyBonePose(bones, pose, boneName);
  if (expressions.length) applyMorphs(morphMeshes, expressionAt(frame, expressions, def.expressions));

  const s = squashScale(stretch);
  return (
    <group position={position} rotation={rotation} scale={[s[0] * def.scale, s[1] * def.scale, s[2] * def.scale]}>
      <primitive object={scene} />
    </group>
  );
};
