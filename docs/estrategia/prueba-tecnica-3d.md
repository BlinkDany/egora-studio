# Prueba técnica 3D — Diorama de juguete (2026-12-10)

**Estado:** prueba completada · **pendiente de aprobación del usuario**. No es el piloto ni el diseño final de personajes.

- Video: `studio/renders/Diorama3DTest/Diorama3DTest-2026-12-10-prueba-tecnica.mp4` (3 s, 90 frames, 1080×1920, 30 fps, H.264, yuv420p, verificado con ffprobe)
- Fotogramas: `studio/renders/review/Diorama3DTest/` — `hoja-prueba.jpg` (f0, 28, 40, 58, 89) · `comparativa-posprocesado.jpg`
- Composición: `studio/src/compositions/Lab/Diorama3DTest/` · capa reutilizable: `studio/src/three/`

## Compatibilidad comprobada
| Paquete | Versión | Licencia | Nota |
|---|---|---|---|
| `@remotion/three` | 4.0.549 | Licencia Remotion | Misma versión que `remotion` |
| `three` | 0.187.0 | MIT | Dentro del rango de `postprocessing` (< 0.188) |
| `@react-three/fiber` | 9.8.2 | MIT | Requiere React ≥ 19 < 19.4 → tenemos 19.3.1 |
| `@react-three/postprocessing` / `postprocessing` | 3.2.2 / 6.39.6 | MIT / Zlib | |
| `@types/three` | 0.187 | MIT | Solo desarrollo |

Sin `@react-three/drei` (evitamos dependencias): los cargadores son de `three/addons`.
Render con GPU (NVIDIA RTX 3050 Ti) vía ANGLE (`Config.setChromiumOpenGlRenderer("angle")`).
**Tiempo:** ≈ 35 s para 90 frames incluyendo empaquetado → un piloto de 16 s rondaría 3–4 min.

## Resultados por criterio
| Criterio | Resultado | Observación |
|---|---|---|
| Geometría 3D real | ✔ | Cajas redondeadas, cápsulas, extrusiones; set completo con estantes, lámpara y caja registradora |
| Materiales estilizados | ✔ | «Juguete»: plástico satinado con barniz y *sheen*; «mate» para escenografía; ojos con barniz brillante |
| Luz cálida y sombras naturales | ✔ | Clave cálida con sombras suaves (PCF soft), relleno de cielo/suelo, contraluz lavanda, lámpara con *bloom* |
| Profundidad de campo | ✔ con observación | Foco en los ojos; fondo desenfocado. Leve halo en bordes del personaje (limitación del DOF en tiempo real) |
| Oclusión ambiental | ✔ | N8AO tintado cálido: contacto creíble entre objetos y mostrador |
| Movimiento de cámara | ✔ | De plano general a plano medio con arco, curva de cámara del proyecto |
| Animación expresiva | ✔ | Respiración, anticipación, salto con estiramiento, aterrizaje con aplastamiento y rebote elástico, parpadeo, cambio de expresión, sudor |
| Modelos externos (GLB) | ✔ | `tubos-pvc.glb` cargado con `useGltf`; su clip «rodar» se reproduce por frame |
| Ilustraciones externas | ✔ | Rostros SVG (calma, sorpresa, preocupación) como texturas sobre la geometría |
| Integración 2D + 3D | ✔ | Campo de nombre en HTML (Sora) sobre el canvas 3D; grano de película |
| Determinismo | ✔ | 90 frames sin vacíos ni parpadeos (luminancia 108–115, salto máximo 1,6 en el aterrizaje) |

## Problema encontrado y resuelto
`<EffectComposer>` inicializa su compositor en un efecto diferido y deja vacío el **primer frame de cada pestaña**
del render (Remotion reparte frames entre pestañas → parpadeos). Solución: `StableEffectComposer`
(`src/three/postfx.tsx`) retiene el render hasta que el compositor está listo y repinta.
Además, los recursos se cargan con Suspense (`use()`), que `<ThreeCanvas>` espera antes de pintar.

## Lo que la prueba NO resuelve
- **Diseño de personajes:** el archivo con vida es un boceto técnico. El diseño final (proporciones, rostro,
  personalidad, Carmen) debe venir de un ilustrador o modelador → se integra como GLB o expresiones SVG.
- **Calidad de cortometraje:** con modelos y personajes profesionales, el motor ya da luz, materiales, DOF y
  movimiento de ese nivel; el techo lo pone el diseño de los recursos, no la tecnología.
- Personajes humanos con esqueleto (Carmen) no se probaron: el flujo GLB con clips lo admite, pero falta un modelo real.
- Sin audio (pendiente: alternativas gratuitas con uso comercial, D25).

## Próximos pasos propuestos (tras aprobación)
1. Encargar o diseñar la hoja de personajes (archivo con vida + Carmen) y entregarla como GLB / SVG según `studio/public/assets/README.md`.
2. Probar un personaje con esqueleto y clips exportado desde Blender.
3. Seleccionar música y SFX gratuitos con licencia comercial y registrarlos.
4. Producir el piloto completo.

---

## Resultado y seguimiento (2026-12-10)

- **Aprobada** como infraestructura (D28). Observaciones visuales en D29.
- Correcciones técnicas derivadas, ya incorporadas en la arquitectura (`arquitectura-3d.md`):
  - **Desenfoque del protagonista:** `focalLength={0.03}` era en realidad un rango de foco de 3 cm. Ahora
    `PostFx.focusRange` es explícito (1,4–1,6 u).
  - **Dominante marrón:** se resuelve con presets de luz en Kelvin y relleno neutro (`LightRig`).
  - **Materiales pobres:** se añaden presets de material y reflejos de entorno (`StudioEnvironment`).
  - **Vertical desaprovechada:** encuadres de referencia en `verticalShots` (sujeto en los 2/3 inferiores).
  - **Sombras:** `shadows="soft"` ya no existe en three 0.187 (caía en PCF sin avisar); ahora se usa
    `"percentage"`.
- Diorama3DTest se conserva como registro: misma escena, ahora con `WarmStudioLights` (deprecado) y
  `shadows="percentage"`, visualmente equivalente.
- Segunda prueba (personaje articulado): ver `flujo-personajes-3d.md` § Referencia.
