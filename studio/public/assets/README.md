# Recursos visuales externos — EGORA Studio

Aquí viven los recursos creados **fuera del código** (por ilustradores, modeladores 3D o herramientas
de diseño) que las composiciones importan. Todo se carga con `staticFile()`; nada se descarga de internet
durante el render. Cada recurso con licencia de terceros se registra en `docs/licencias.md`.

```
assets/
  characters/<personaje>/   modelos GLB, rostros/expresiones (SVG/PNG), hojas de personaje
  models/                   escenografía y utilería 3D (GLB)
  textures/                 texturas de materiales (PNG/JPG/WebP)
  illustrations/            ilustraciones 2D (SVG/PNG) para escenas o como texturas
  audio/musica|sfx|voz/     audio con licencia de uso comercial (registrar en src/audio/catalog.ts)
  lab/                      recursos de PRUEBA para validar el flujo (no usar en piezas):
                            tubos-pvc.glb y rostros SVG (generados), robot-expressive/ (CC0, terceros),
                            audio/ (SFX sintéticos de scripts/make-lab-sfx.mjs)
```

## Especificaciones de entrega
| Tipo | Formato | Requisitos |
|---|---|---|
| Modelo 3D | **glTF 2.0 binario (.glb)** | Y arriba, 1 unidad = 1 metro aprox. (personaje ≈ 1,5), origen en los pies, transformaciones aplicadas, materiales PBR (Principled BSDF en Blender), ≤ 50 k triángulos por personaje, texturas incrustadas ≤ 2048 px |
| Animación 3D | Clips dentro del GLB (nombres claros: `idle`, `salto`, `sorpresa`) | Se mezclan por frame con `useClipTimeline` / `<GltfCharacter>` (determinista) |
| Expresiones 3D | Shape keys → morph targets (nombres ARKit recomendados: `jawOpen`, `eyeBlinkLeft`…) | Se nombran en la ficha del personaje |
| Compresión | Meshopt (opcional) + texturas WebP | Draco y KTX2 **no** están habilitados |
| Audio | WAV o MP3 44,1/48 kHz | Licencia comercial verificada; registrar en `src/audio/catalog.ts` y `docs/licencias.md` |
| Rostros / expresiones | SVG o PNG con transparencia, 512×512 | Un archivo por expresión (`face-calm.svg`, …); el SVG debe declarar `width` y `height` |
| Ilustración 2D | SVG (preferido) o PNG @2x | Colores de la paleta corporativa + creativa (D19) |
| Textura | PNG/JPG/WebP, potencia de 2 (1024/2048) | sRGB para color; lineal para normal/rugosidad |

## Antes de usar un modelo
```bash
node scripts/inspect-model.mjs public/assets/<ruta>.glb   # altura, origen, triángulos, huesos, clips, morphs, avisos
```
Flujo completo (diseño → Blender/IA → rig → ficha → Remotion): `docs/estrategia/flujo-personajes-3d.md`.
Arquitectura: `docs/estrategia/arquitectura-3d.md`.

## Cómo se usan en código (`studio/src/three`)
- **Personaje articulado:** ficha `CharacterDef` en `src/three/characters/library/` + `<GltfCharacter def clips expressions pose stretch />`
- `useGltf(path)` + `useGltfScene(gltf)` → `<primitive object={scene} />`
- `useGltfClip(gltf, scene, "salto", frame / fps)` → animación del GLB sincronizada al frame
- `useTextureAsset(path)` → textura o ilustración sobre una malla (`map={...}`)
- `StableEffectComposer` → posprocesado (profundidad de campo, AO, bloom) sin frames vacíos

Los personajes **no tienen que estar dibujados por código**: un GLB de un modelador o un juego de expresiones
SVG de un ilustrador se integran con los mismos hooks.
