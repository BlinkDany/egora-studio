# Personajes del universo EGORA

Cada personaje tiene una carpeta propia con su canon: referencias, hoja de modelo, comportamiento y
aprobaciones. La infraestructura de código es **común a todos los personajes**; nada se acopla a uno en
concreto.

| Personaje | Carpeta | Estado |
|---|---|---|
| **NOVA**: entidad de inteligencia digital modular, «una idea que cobra vida» | [nova/](nova/README.md) | Fase EGORA Mascot: análisis y blockout |

## Estructura de un personaje (plantilla)

```
docs/personajes/<id>/
  README.md                  identidad aprobada, estado y enlaces
  referencias/               originales intactos + LEEME.md (procedencia, huellas SHA-256)
  hoja-modelo/               proporciones, vistas, materiales, despiece, discrepancias, desviaciones
  contrato-comportamiento.md acciones, expresiones y estados propios (sobre el contrato común)
  personalidad.md            biblia del personaje (cuando se apruebe)
  aprobaciones.md            registro de aprobaciones por fase
```

Código y recursos de cada personaje:

| Capa | Común a todos los personajes | Específico del personaje |
|---|---|---|
| Modelado (Blender) | `studio/tools/blender/lib/` (utilidades, render, exportación) | `studio/tools/blender/characters/<id>/` (construcción, proporciones `.json`) |
| Fuentes .blend | — | `assets-src/<id>/` |
| Recursos | — | `studio/public/assets/characters/<id>/` (GLB, glifos, licencia) |
| Ficha | `CharacterDef` (`src/three/characters/types.ts`) | `src/three/characters/library/<id>.ts` |
| Componentes | `GltfCharacter`, `ModularCharacter`, rostro, levitación, IK, motor de actuación | `src/three/characters/<id>/` solo si necesita algo único (p. ej. la coreografía de transformación de NOVA) |
| Contrato | Expresiones y acciones **universales** | Extensiones (los estados de NOVA, `transformarse`) |
| Pruebas | — | `src/compositions/Lab/<Id>Lab/` |

Skills: **`character-designer`** custodia el canon y **`character-animator`** dirige la actuación.
**`asset-integrator`** importa los recursos.

