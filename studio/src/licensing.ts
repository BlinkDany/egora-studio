/**
 * Metadatos de licencia de recursos externos (modelos, texturas, ilustraciones, audio).
 * Todo recurso de terceros o generado con IA que use una pieza DEBE declarar uno de estos registros y
 * aparecer en `docs/licencias.md`. Si no hay licencia verificada con uso comercial, no se usa en piezas.
 */
export type LicenseId =
  | "CC0-1.0"
  | "CC-BY-4.0" // exige atribución (p. ej. salidas del plan gratuito de Meshy)
  | "Pixabay" // Pixabay Content License
  | "Mixkit" // Mixkit License
  | "propio" // creado por EGORA o encargado con cesión de derechos
  | "generado-lab"; // generado en el propio repositorio para pruebas técnicas

export type AssetLicense = {
  license: LicenseId;
  author: string;
  /** URL o descripción del origen exacto (no solo la página principal). */
  source: string;
  /** Texto de atribución obligatorio, si la licencia lo exige. */
  attribution?: string;
  /** true = solo pruebas técnicas; no usar en piezas publicadas. */
  labOnly?: boolean;
  /** Herramienta de IA usada para crearlo, si aplica (Meshy, TRELLIS…). */
  aiTool?: string;
  notes?: string;
};
