/**
 * Ficha de personaje: TODO lo que el código necesita saber de un modelo externo, en un solo sitio.
 * Las composiciones hablan en términos semánticos («saludar», «sorpresa», «cabeza») y la ficha los
 * traduce a los nombres reales del archivo. Cambiar de modelo = cambiar la ficha, no las escenas.
 */
import type { AssetLicense } from "../../licensing";
import type { MorphWeights } from "../animation/expressions";
import type { MaterialSpec } from "../materials/presets";

export type CharacterDef = {
  id: string;
  /** Nombre legible. */
  name: string;
  /** Ruta en public/ (p. ej. "assets/characters/carmen/carmen.glb"). */
  src: string;
  /** Escala para que el personaje mida lo indicado en `height` (unidades de mundo ≈ metros). */
  scale: number;
  /** Altura aproximada ya escalada (encuadres, foco de cámara). */
  height: number;
  /** Altura de los ojos ya escalada (foco de la profundidad de campo). */
  eyeHeight: number;
  /** Clips: nombre semántico → nombre en el archivo. */
  clips: Record<string, string>;
  /** Expresiones: nombre semántico → pesos de morph targets. `neutral` debe existir. */
  expressions: Record<string, MorphWeights>;
  /** Huesos clave: nombre semántico (cabeza, cuello, torso…) → nombre en el archivo. */
  bones: Record<string, string>;
  /** Re-vestido por defecto: nombre de material del archivo → preset (opcional). */
  materials?: Record<string, MaterialSpec>;
  license: AssetLicense;
};
