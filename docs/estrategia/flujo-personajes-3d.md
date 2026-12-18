# Flujo de personajes 3D: de la creación a Remotion

> Documento operativo. Investigación de herramientas al **2026-12-10**: precios y licencias cambian, así que
> hay que **verificarlos de nuevo el día que se use cada herramienta**. Lo marcado *(sin verificar)* no se
> confirmó en fuente primaria. **No se ha contratado ni pagado nada** (D25).

## Resumen del flujo

```
1. Diseño        hoja de personaje 2D (frente/perfil/espalda, paleta, expresiones clave)
2. Modelado      Blender (manual) · modelo CC0 · generador IA (+ limpieza)
3. Rig           Mixamo · AccuRIG · Rigify (Blender)
4. Animación     clips propios (Blender) · biblioteca CC0 · Mixamo
5. Expresiones   shape keys en Blender → morph targets  |  o rostros 2D intercambiables
6. Exportación   Blender → GLB (ajustes abajo)
7. Revisión      node scripts/inspect-model.mjs archivo.glb
8. Optimización  npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp
9. Licencia      AssetLicense en la ficha + fila en docs/licencias.md
10. Ficha        src/three/characters/library/<id>.ts (clips, expresiones, huesos, materiales)
11. Prueba       composición Lab (stills + render verificado) antes de usarlo en una pieza
```

## 1. Diseño (fuera del código)

El diseño del personaje es una **decisión artística pendiente** (D29). Para cualquier vía hace falta:

- Una **hoja de personaje**: vistas frente/perfil/espalda en pose A o T, proporciones, paleta (D19 y tonos
  de piel de `registros-creativos.md`) y de 6 a 8 expresiones clave.
- Una **lista de acciones** que necesita la serie, por ejemplo reposo, hablar, señalar, sorprenderse,
  frustrarse, celebrar, caminar o sentarse.
- Una **lista de expresiones** con nombres semánticos (neutral, alegría, sorpresa, preocupación, enojo,
  tristeza, confusión, parpadeo).

## 2. Modelado: tres vías

| Vía | Calidad | Coste | Licencia | Cuándo |
|---|---|---|---|---|
| **Modelador 3D** (encargo) | La mejor; topología pensada para deformar | Honorarios (requiere autorización) | Cesión de derechos por contrato → `propio` | Personajes recurrentes de una serie |
| **Modelo CC0** (Quaternius, KayKit, Kenney) | Buena, estilo low-poly reconocible | 0 | CC0 | Pruebas, extras, utilería, prototipos |
| **Generador IA** + limpieza en Blender | Variable; topología triangulada y luz «horneada» | 0 en planes gratuitos con límites | Depende del plan (ver tabla) | Utilería, exploración de forma, bocetos 3D |

### Generadores IA: estado al 2026-12-10

| Herramienta | Salida | ¿Rig? | Plan gratuito: uso comercial | Plan pagado más barato |
|---|---|---|---|---|
| **Meshy** | GLB, FBX, OBJ, USDZ… | Sí, humanoides, solo cuerpo | **Sí, con atribución CC BY 4.0** («Model created with Meshy – CC BY 4.0»); 100 créditos/mes, 10 descargas | Pro ≈ USD 20/mes, sin atribución ([precios](https://meshy.ai/pricing), [licencia](https://help.meshy.ai/en/articles/9992001-can-i-use-my-generated-assets-for-commercial-projects)) |
| **Tripo** | GLB, FBX | Sí | **Contradictorio**: la documentación dice «con atribución», pero los precios dicen «no comercial». **Tratar como NO comercial** | ≈ USD 19,90/mes anual |
| **Rodin (Hyper3D)** | GLB con PBR, low-poly inteligente | No | No declarado en el plan gratuito | Creator ≈ USD 30/mes ([precios](https://hyper3d.ai/pricing)) |
| **TRELLIS / TRELLIS.2** (Microsoft, local) | GLB con PBR | No | Pesos y código MIT; **ojo**: algunas dependencias (nvdiffrast, modelos de recorte de fondo) son **no comerciales** | Gratis; requiere GPU NVIDIA potente |
| **Hunyuan3D 2.x** (Tencent, local) | Malla con PBR | No | Licencia comunitaria: no vale en UE/Reino Unido/Corea del Sur y hace falta licencia aparte por encima de 1 M de usuarios activos mensuales; Ecuador está dentro | Gratis; GPU potente |
| **Stable Fast 3D / SPAR3D** | GLB low-poly | No | Gratis por debajo de USD 1 M de ingresos anuales | — |

**Conclusiones para EGORA:**

- Para producción sin gastos, la única vía clara de IA hoy es **Meshy gratis con atribución CC BY 4.0**. La
  atribución debe ir en la descripción de la publicación y en `docs/licencias.md`.
- Ninguna herramienta IA genera **expresiones faciales (morph targets)**. La cara siempre requiere trabajo
  en Blender o rostros 2D.
- Los modelos IA suelen traer luz y sombras «pintadas» en la textura. Ese tono se puede neutralizar con
  `restyleMaterials` (re-vestido con presets) o retexturizando.
- Toda salida IA se registra con `aiTool` en su `AssetLicense`. Si en algún momento un personaje IA
  representa a una persona, hay que indicarlo, y nunca se debe imitar a personas reales.

## 3. Rig (esqueleto)

| Herramienta | Coste | Licencia del resultado | Notas |
|---|---|---|---|
| **Mixamo** (Adobe) | Gratis con cuenta Adobe | Uso comercial en video sin regalías ni atribución; **no** redistribuir los FBX crudos ni usarlos para entrenar IA | Solo humanoides, sin cara. Servicio sin garantías de continuidad *(estado 2026 sin verificar)* |
| **AccuRIG 2** (Reallusion) | Gratis (cuenta ActorCore) | Uso comercial según el foro oficial *(EULA sin verificar)* | Exporta FBX con preset para Blender |
| **Rigify** (Blender) | Gratis | Sin restricciones sobre el resultado | Control total; requiere oficio |
| **Meshy** (rig + 20 animaciones gratis) | Gratis con límites | Igual que su modelo (CC BY 4.0 en el plan gratuito) | Solo cuerpo |

**Evitar para uso comercial:** Cascadeur gratis (no comercial), DeepMotion gratis (no comercial) y Tripo
gratis.

## 4. Animación

- **Bibliotecas CC0:** Quaternius *Universal Animation Library* 1 y 2 (más de 120 clips sobre un esqueleto
  humanoide común) y KayKit *Character Animations* (133 clips). Si el personaje usa ese mismo esqueleto,
  hereda la biblioteca entera.
- **Mixamo:** miles de clips; se aplican al personaje en Mixamo y se exportan con él.
- **Clips propios en Blender:** una *Action* por clip y nombres claros (`idle`, `hablar`, `senalar`).
- **En Remotion** la actuación se termina con capas: mezcla de clips, poses aditivas, squash & stretch y
  expresiones. No hace falta un clip para cada matiz.

## 5. Expresiones faciales

**Opción A — morph targets (shape keys).**

- Se esculpen en Blender sobre la malla de la cara. Se exportan con «Shape Keys» activado en el exportador
  glTF. Three.js las expone como `morphTargetDictionary`, y la ficha las nombra.
- Convención de nombres recomendada: **ARKit 52** (`eyeBlinkLeft`, `jawOpen`, `mouthSmileLeft`…), aunque se
  usen pocas. Es el estándar del sector y lo entienden las herramientas de captura facial.
- Generación automática: Faceit (complemento de Blender, de pago, ≈ USD 60) y Polywink (de pago). La opción
  gratuita es esculpirlas a mano.

**Opción B — rostros 2D intercambiables.**

- Ojos, cejas y boca como SVG/PNG sobre un plano o un atlas UV, cambiados por frame. Ya está probado en
  Diorama3DTest con `useTextureAsset`.
- Es más barato, totalmente determinista y encaja con un estilo ilustrado. Es la **opción recomendada para
  el MVP** si el diseño de personajes lo permite.

Las dos se pueden combinar: cuerpo 3D articulado y cara 2D expresiva.

## 6. Exportación desde Blender (glTF 2.0)

- Formato **glTF Binary (.glb)**, eje Y arriba (por defecto), escala aplicada (Ctrl+A → All Transforms).
- **Origen en los pies** y personaje centrado en X/Z. Altura aproximada en metros (persona ≈ 1,6–1,8;
  personaje caricaturesco ≈ 1–1,5).
- Incluir: *Mesh → Apply Modifiers* (sin el Armature), *Skinning*, *Shape Keys* y *Animation* (todas las
  Actions o pistas NLA).
- Materiales Principled BSDF con nombres claros (`piel`, `ropa`, `ojos`), porque así se re-visten desde la
  ficha.
- Hasta 50 k triángulos por personaje y texturas de hasta 2048 px (WebP o PNG).

## 7. Revisión automática

```bash
cd studio
node scripts/inspect-model.mjs public/assets/characters/<id>/<id>.glb
```

El script informa de altura, base, centrado, triángulos, materiales, texturas, huesos, clips y morph
targets, y avisa si algo incumple las especificaciones de `public/assets/README.md`. Por ejemplo, el robot
de laboratorio da: 4,79 u (se corrige con `scale` en la ficha), 3237 triángulos, 43 huesos, 14 clips y 3
morphs.

## 8. Optimización (opcional, sin coste)

```bash
npx @gltf-transform/cli optimize in.glb out.glb --compress meshopt --texture-compress webp
```

- **Meshopt** está habilitado en el cargador y su decodificador viene con three, sin descargas.
- **Draco y KTX2 no están habilitados**: necesitan decodificadores externos y en video no aportan (no hay
  límite de transferencia). `inspect-model` avisa si un archivo los exige.

## 9. Licencia

1. Rellenar `license` en la ficha (`AssetLicense`: licencia, autor, origen exacto, atribución, `aiTool`,
   `labOnly`).
2. Añadir una fila en `docs/licencias.md`.
3. Si la licencia exige atribución (CC BY), el `social-copywriter` la incluye en la publicación.

## 10. Ficha del personaje

Crear `studio/src/three/characters/library/<id>.ts` y exportarla en `library/index.ts`:

```ts
export const carmen: CharacterDef = {
  id: "carmen",
  name: "Carmen (ferretería)",
  src: "assets/characters/carmen/carmen.glb",
  scale: 1,
  height: 1.62,
  eyeHeight: 1.5,
  clips: { reposo: "idle", hablar: "talk", senalar: "point" },
  expressions: { neutral: {}, sorpresa: { browInnerUp: 1, jawOpen: 0.4, eyeWideLeft: 1, eyeWideRight: 1 } },
  bones: { cabeza: "Head", cuello: "Neck", torso: "Spine2" },
  materials: { ropa: { preset: "tela", color: creative.salvia } },
  license: { license: "propio", author: "…", source: "Encargo 2027-01 (contrato …)" },
};
```

*(Ejemplo ilustrativo: Carmen no existe todavía como modelo.)*

## 11. Prueba en Lab antes de producción

1. Crear una composición en `src/compositions/Lab/` siguiendo el patrón de `RiggedCharacterTest`.
2. Revisar stills y el render verificado (`npm run render -- <Id>`) con el análisis de parpadeo.
3. Solo después se usa en una pieza.

## Referencia: la prueba RiggedCharacterTest (2026-12-10)

- Modelo **RobotExpressive**: CC0, de Tomás Laulhé / Quaternius, con morph targets de Don McCurdy, tomado
  del repositorio de three.js (`studio/public/assets/lab/robot-expressive/LICENSE.md`). **Solo laboratorio**:
  no es un personaje de EGORA ni una propuesta de mascota.
- Lo que valida:
  - 4 clips mezclados.
  - 3 expresiones por morph targets.
  - Pose aditiva de cabeza.
  - Squash & stretch sobre el salto.
  - Re-vestido de materiales.
  - 4 presets de luz.
  - Cámara por keyframes con cámara en mano.
  - Profundidad de campo con rango seguro.
  - Composición vertical con espacio para texto.
  - 3 SFX sincronizados.
- Render: `studio/renders/RiggedCharacterTest/RiggedCharacterTest-2026-12-10-prueba-tecnica.mp4`.
