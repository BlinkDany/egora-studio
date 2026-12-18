/**
 * Carga de fuentes locales (OFL) — determinista, sin recursos remotos.
 * Importar una vez desde Root.tsx.
 */
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const fontsReady = Promise.all([
  loadFont({
    family: "Sora",
    url: staticFile("fonts/sora/Sora-Variable.ttf"),
    weight: "100 800",
    display: "block",
  }),
  loadFont({
    family: "Montserrat",
    url: staticFile("fonts/montserrat/Montserrat-Variable.ttf"),
    weight: "100 900",
    display: "block",
  }),
]);
