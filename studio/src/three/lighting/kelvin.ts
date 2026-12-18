/**
 * Temperatura de color (Kelvin) → color hex. Aproximación de Tanner Helland (1000–40000 K).
 * Pensar la luz en Kelvin evita «dominantes» accidentales: 3200 K = tungsteno cálido,
 * 4300 K = cálido suave, 5600 K = luz de día neutra, 6500 K+ = frío.
 */
const clamp = (x: number) => Math.round(Math.min(255, Math.max(0, x)));

export const kelvin = (k: number): string => {
  const t = k / 100;
  const r = t <= 66 ? 255 : 329.698727446 * Math.pow(t - 60, -0.1332047592);
  const g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * Math.pow(t - 60, -0.0755148492);
  const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  return "#" + [r, g, b].map((v) => clamp(v).toString(16).padStart(2, "0")).join("");
};
