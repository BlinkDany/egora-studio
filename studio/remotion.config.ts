/**
 * Configuración de Remotion — EGORA Studio.
 * Aplica a Studio y a la CLI (no a las APIs de Node).
 * Opciones: https://remotion.dev/docs/config
 */
import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);

// Salida estándar para redes sociales (CLAUDE.md §6): MP4 H.264, 8 bits 4:2:0, BT.709.
Config.setCodec("h264");
Config.setPixelFormat("yuv420p");
Config.setColorSpace("bt709");
// Calidad alta: los degradados oscuros sufren banding con compresión agresiva.
Config.setCrf(16);
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);

// WebGL (Three.js): ANGLE usa la GPU en Windows; sin él, Chrome headless cae a SwiftShader (lento).
Config.setChromiumOpenGlRenderer("angle");
