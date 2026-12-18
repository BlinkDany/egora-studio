---
name: asset-integrator
description: Incorpora a EGORA Studio recursos creados fuera del código — personajes y modelos 3D (GLB/glTF con esqueleto, clips y morph targets), modelos generados con IA, texturas, ilustraciones, música, SFX y voces — verificando licencia comercial, especificaciones técnicas y creando su ficha o entrada de catálogo. Úsala cuando el usuario entregue o pida integrar un modelo, personaje, ilustración o audio, o pregunte cómo traer un recurso de Blender, Mixamo, Meshy u otra herramienta.
---

# asset-integrator — Integración de recursos externos

## Contexto que debes consultar
- `docs/estrategia/flujo-personajes-3d.md` — flujo completo diseño → modelado/IA → rig → expresiones →
  exportación → revisión → ficha → prueba en Lab. Incluye licencias de herramientas IA y de rig.
- `docs/estrategia/arquitectura-3d.md` — capas de `src/three` y `src/audio`.
- `studio/public/assets/README.md` — carpetas y especificaciones de entrega.
- `docs/licencias.md` y `studio/src/licensing.ts` (tipo `AssetLicense`).
- `docs/marca/decisiones.md` — D25 (audio gratuito con uso comercial), D29 (diseño de personajes pendiente),
  D30 (personajes externos), D17 (no mascota).

## Pasos — modelo o personaje 3D
1. **Licencia primero.** Identifica autor, origen exacto y licencia. Acepta CC0, CC BY (con atribución),
   salidas de IA cuyo plan permita uso comercial (p. ej. Meshy gratis = CC BY 4.0) o encargo con cesión.
   Rechaza NC/ND, «solo uso personal», Tripo/Cascadeur/DeepMotion gratis. Si no puedes verificarla: no
   se integra (o solo en `assets/lab/` con `labOnly`).
2. Copia el archivo (sin modificar el original del usuario) a `studio/public/assets/characters/<id>/` o
   `models/`. Recursos de terceros llevan un `LICENSE.md` al lado.
3. Revisa: `node scripts/inspect-model.mjs <archivo.glb>` (en `studio/`). Resuelve avisos: escala (en la
   ficha), origen, triángulos, texturas >2048, Draco/KTX2 (no habilitados → reexportar con meshopt/webp).
4. Optimiza si hace falta (sin coste):
   `npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp`.
5. Personaje articulado: crea la ficha `src/three/characters/library/<id>.ts` (`CharacterDef`: escala, altura,
   altura de ojos, clips, expresiones, huesos semánticos, materiales, licencia) y expórtala en `library/index.ts`.
   Modelo estático: úsalo con `useGltf` + `useGltfScene`, y `restyleMaterials` si hay que re-vestirlo.
6. Crea o actualiza una composición en `src/compositions/Lab/` (patrón `RiggedCharacterTest`), genera stills,
   míralos y, si es un recurso nuevo de uso recurrente, render verificado.
7. Registra la fila en `docs/licencias.md` (archivo, autor, origen, licencia, uso, fecha; herramienta IA si aplica).

## Pasos — audio
1. Verifica la licencia (Pixabay Content License, Mixkit, Freesound **CC0**; voz IA según plan). Nada sin
   uso comercial.
2. Copia a `studio/public/assets/audio/{musica,sfx,voz}/` y añade la entrada en `src/audio/catalog.ts`
   (`src`, `kind`, `seconds`, `gain`, `license`).
3. Usa `<Sfx id at />` o `<MusicBed id duration duck />`. Registra en `docs/licencias.md`.

## Personajes recurrentes
Si el recurso es un personaje del universo EGORA (NOVA…), el canon y la validación visual son de
`character-designer`; tú te ocupas de la licencia, el formato, la optimización y la ficha. Modelos propios hechos en Blender:
exportarlos con `tools/blender/lib/egora_bpy.py` (`export_glb`).

## Reglas
- No inventes recursos gráficos si existen archivos oficiales de marca; no modifiques `EGORA/`.
- Ningún recurso de terceros o IA en una pieza sin `AssetLicense` completo. Atribución CC BY → avisar a
  `social-copywriter` para incluirla en la publicación.
- Recursos generados con IA: registrar `aiTool`; no imitar personas reales, marcas ni personajes existentes.
- No contratar servicios, crear cuentas de pago ni descargar planes de prueba con tarjeta sin autorización.
- Un personaje integrado **no** es una mascota ni un diseño aprobado hasta que el usuario lo decida.

## Criterios de calidad
- `inspect-model` sin avisos pendientes (o justificados en la ficha).
- Stills revisados: escala correcta, pies en el suelo, sin mallas recortadas, expresiones visibles.
- `npm run lint` sin errores.
