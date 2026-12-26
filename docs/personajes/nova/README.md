# NOVA — fase EGORA Mascot

**NOVA** es el personaje de **EGORA Technologies**: una entidad de inteligencia digital modular, «una idea
que cobra vida». Su nombre se inspira en la nova astronómica, el nacimiento de una nueva luz. Sus primeras
palabras son «Hello, World!». Decisiones D33 y D34 en `docs/marca/decisiones.md`.

| Aspecto | Estado |
|---|---|
| Nombre, marca, naturaleza, concepto, primeras palabras | **Decididos** (D34) |
| Disponibilidad comercial del nombre | ⏳ Pendiente de verificación |
| Personalidad, historia de origen, habilidades y limitaciones | **Aprobadas** (D44–D46): [canon.md](canon.md) |
| Niveles de energía, duraciones, costes, universo y escenarios | Pendientes |
| Primer cortometraje | Título provisional «Hello, World!»; **no se produce todavía** |
| Propuesta técnica (enfoque híbrido) | **Aprobada** el 2026-12-12 |
| Comunicación | **Híbrida** (D40): expresiones faciales digitales, lenguaje corporal, sonidos electrónicos y voz |
| Identidad vocal | **Digital amigable, masculina** (D40). Referencias conceptuales: la naturalidad de E.D.I.T.H. y la sofisticación de J.A.R.V.I.S., **sin imitar sus voces ni usar recursos de Marvel** |
| Timbre exacto, acento, síntesis de voz | Pendientes; el sistema vocal **no se implementa todavía** |
| Referencias visuales | ✔ En `referencias/` (huellas verificadas) |
| Blockout v1 | Aprobado técnicamente, **no** como base del detalle (D42); conservado en `hoja-modelo/v1/` |
| Discrepancias del diseño | **Resueltas** (D43): cuerpo híbrido, rostro sin boca, 45 cm, paleta |
| Blockout v2 | No aprobado como base definitiva (D47); se conserva como historial |
| Blockout v3 | **En pausa (D49)**: no aprobado como definitivo, sin v4 por ahora. Fuente de verdad: `assets-src/nova/nova_blockout_v3.blend` |
| Color energético | #B78CFF oficial (D48); no sustituye al lavanda corporativo |

| Documento | Contenido |
|---|---|
| [referencias/](referencias/LEEME.md) | Originales intactos y su procedencia (generados con ChatGPT bajo dirección de EGORA) |
| [propuesta-tecnica.md](propuesta-tecnica.md) | Análisis, despiece, alternativas, arquitectura, flujo, riesgos, estimación y plan |
| [canon.md](canon.md) | Canon narrativo: personalidad, origen, habilidades y limitaciones |
| [contrato-comportamiento.md](contrato-comportamiento.md) | Expresiones, acciones y estados (API semántica) |
| [hoja-modelo/](hoja-modelo/analisis.md) | Análisis visual, discrepancias y despiece; `v1/`, `v2/` y `v3/` con proporciones, desviaciones y comparativas de cada blockout |

Fase de desarrollo: **EGORA Mascot**. Personaje: **NOVA**.

## Para retomar NOVA (estado al 2026-12-12)
- **Punto de partida:** `assets-src/nova/nova_blockout_v3.blend` + `hoja-modelo/v3/desviaciones.md` (proceso reproducible y comandos).
- **Pendientes artísticos:** P3-1 (capucha que baje por los laterales con placas plateadas intermedias), P3-2 (remate del marco facial bajo la cometa), P3-3 (losas planas a mano en el torso), P3-4 (manos más orgánicas), P3-5 (look final sin compensar geometría con luz), P3-6 (presupuesto: menos de 50 000 triángulos).
- **Pendientes de canon:** niveles de energía, duraciones y costes de las habilidades, universo narrativo y escenarios (D46); voz (timbre, acento, síntesis; D40); disponibilidad comercial del nombre (D34).
- **Después:** rig, contrato de comportamiento en Remotion y actuación (`character-animator`), solo con aprobación.
- **Uso en contenido:** mientras esté en pausa, ninguna pieza depende de NOVA.
- **Imágenes de revisión** (`hoja-modelo/*/renders`, `comparativas`): son reproducibles con los scripts y no se versionan por su peso (~80 MB).
