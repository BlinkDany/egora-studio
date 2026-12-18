# Blender automatizado — EGORA Studio

Blender **5.3.1** (paquete oficial `BlenderFoundation.Blender`, winget, GPL-3.0; lo que se crea con él es de
EGORA). Todo se ejecuta **en segundo plano y por scripts versionados**: el mismo comando produce el mismo
resultado.

```
tools/blender/
  run.mjs                 lanzador: localiza blender.exe, --factory-startup, --python-exit-code 1
  lib/egora_bpy.py        utilidades comunes (escena, materiales PBR, vacíos, pivotes, luces, cámaras,
                          turnaround frontal/3/4/lateral/posterior, exportación GLB)
  smoke_test.py           prueba de la cadena script → render EEVEE → GLB
  characters/nova/        build_blockout_v3.py (CREA el .blend v3 desde hoja-modelo/v3/proporciones.json + cubierta.json)
                          review_render.py (abre cualquier .blend: vistas, principal, siluetas, neutra, presentación, primeros planos;
                          encuadre equivalente por altura) · export_glb.py (abre el .blend y exporta)
                          compare_v3.ps1 (comparativas v1/v2/v3 y concepto) · build_blockout_v2.py / _v1.py (históricos)
                          compare.ps1 -Version v1|v2 (comparativas históricas) · silhouettes.py (siluetas superpuestas + IoU)
  characters/<id>/        scripts específicos de cada personaje (build_blockout.py, …) + README
```

```bash
cd studio
npm run blender -- tools/blender/smoke_test.py -- renders/blender/smoke
npm run blender -- tools/blender/characters/nova/build_blockout_v2.py -- <args>
node scripts/inspect-model.mjs <archivo.glb>
```

Las salidas de revisión van a `studio/renders/blender/…` (ignorado por git). Los `.blend` fuente
versionados van a `assets-src/<id>/`.

## Automatización + ajuste manual (flujo híbrido)

| Etapa | Fuente de verdad | Cómo |
|---|---|---|
| Blockout | `hoja-modelo/v<n>/proporciones.json` + `build_blockout_v<n>.py` | Script; los ajustes manuales se vuelcan a JSON para seguir siendo reproducibles |
| Modelado de detalle | `build_<parte>.py` mientras sea posible | Script por pieza (cubierta origami, módulos, manos…) |
| Ajuste fino manual | `assets-src/<id>/<id>_vNN.blend` | Cuando la calidad lo exija, una persona retoca en Blender (curvas, biseles, detalles). **Desde ese momento el `.blend` es la fuente** y se versiona con número |
| Validación, render, exportación | Scripts que **abren** el `.blend` | `validate_rig.py`, `turnaround.py`, `export_glb.py`: nunca se exporta a mano |

Reglas:
1. Ningún cambio manual sin registrar: cada `.blend` nuevo lleva una nota en
   `docs/personajes/<carpeta>/hoja-modelo/versiones.md` (qué se tocó y por qué).
2. Los nombres de objetos, materiales y vacíos son **contrato con el código**: los valida `validate_rig.py`
   antes de exportar.
3. Rutas absolutas dentro de Blender (las relativas se resuelven respecto al `.blend`, no a la carpeta
   actual).
4. Las referencias de personajes **no se suben a servicios externos**; Blender trabaja en local.
5. No se usan servidores MCP de Blender de terceros sin revisión y autorización (ejecutan código arbitrario
   y abren un puerto local).

## Verificado el 2026-12-12
- `blender -b --factory-startup --python-expr …`: bpy 5.3.1 con Python 3.13.13, exportador glTF activo.
- `smoke_test.py`: render EEVEE en segundo plano (GPU RTX 3050 Ti) y GLB válido según `inspect-model`
  (generador «Khronos glTF Blender I/O v5.3.43»).
