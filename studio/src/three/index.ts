/**
 * Infraestructura 3D de EGORA Studio (Three.js + React Three Fiber dentro de <ThreeCanvas>).
 * Ver docs/estrategia/arquitectura-3d.md. Reglas: todo depende de useCurrentFrame(); nada de useFrame().
 */
export * from "./assets";
export * from "./animation/keyframes";
export * from "./animation/clips";
export * from "./animation/expressions";
export * from "./animation/bones";
export * from "./materials/presets";
export * from "./materials/components";
export * from "./lighting/kelvin";
export * from "./lighting/LightRig";
export * from "./lighting/StudioEnvironment";
export * from "./camera/CameraRig";
export * from "./postfx/StableEffectComposer";
export * from "./postfx/PostFx";
export * from "./sets/Cyclorama";
export * from "./characters/types";
export * from "./characters/GltfCharacter";
export * from "./characters/LivingFile3D";
export * from "./characters/library";
