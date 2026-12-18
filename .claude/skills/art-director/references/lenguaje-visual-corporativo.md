# Lenguaje visual — Registro A · Corporativo

> Aplica **solo** al registro corporativo (D13, D15). Para historias y contenido educativo, ver
> [lenguaje-visual-redes.md](lenguaje-visual-redes.md). Referencia de pieza: BrandFilm001.

> Estado: **propuesta técnica** derivada de CLAUDE.md §5, el manual v1 y la imagen conceptual 3D.
> Las decisiones oficiales están en `docs/marca/decisiones.md`.

## Idea rectora
**Las ideas construyen el futuro.** Visualmente: de la luz (idea) a la estructura (solución).
Una chispa lavanda en la oscuridad se convierte en geometría precisa, metálica, arquitectónica.

## Pilares estéticos
1. **Oscuridad con intención** — Carbón como espacio negativo, no como relleno. La luz revela, no decora.
2. **Luz lavanda como protagonista** — una luz clave suave y direccional; contraluz plata muy sutil.
3. **Geometría isométrica** — el isotipo vive en ángulos de ±30°; la retícula, los prismas y las
   transiciones heredan ese ángulo. Coherencia sin copiar el logo.
4. **Materia metálica** — plata satinada, lavanda metálico y grafito; brillos especulares que se desplazan.
5. **Profundidad** — capas (fondo desenfocado / medio / primer plano), parallax lento, viñeta.
6. **Editorial** — tipografía grande, alineada a la izquierda, mucho aire; una sola idea por plano.
7. **Precisión** — movimientos decididos y asentados; nada rebota ni tiembla.

## Paleta en movimiento
| Rol | Valor | Uso |
|---|---|---|
| Fondo | Carbón #111216 (+ derivado carbonDeep para viñeta) | 80–90 % del cuadro |
| Titulares | Blanco #FFFFFF | Una idea por escena |
| Secundario | Plata #C5C7CE | Apoyos, datos de contacto |
| Acento | Lavanda #8585D9 | Una palabra clave, luz, CTA, aristas |
| Logotipo | Degradados del kit | Exclusivo del isotipo |

Regla 70/20/10: carbón / neutros (blanco-plata) / lavanda.

## Composición (9:16)
- Zona segura: top 250, bottom 420, izquierda 72, derecha 140 px (`theme/layout.ts`).
- Texto anclado a la izquierda en el tercio superior o medio; geometría en el tercio inferior o detrás.
- El logotipo de cierre centrado, con margen de protección ≥ ¼ de la altura del isotipo.

## Recetas (componentes disponibles)
| Necesidad | Receta |
|---|---|
| Atmósfera base | `CarbonStage` (luz clave + viñeta) + `FilmGrain` |
| Cinta metálica (referencia del concepto) | `MetallicRibbon` (`sweepTop`, `sweepBottom`, `diagonal`; acabado lavender/silver/graphite; `blur` para profundidad) |
| Arquitectura / construir | `IsoArchitecture` (prismas metálicos que emergen) |
| Retícula de fondo | `IsoGrid` (muy sutil, foco radial) |
| Paso de luz | `LightSweep` |
| Titular | `Eyebrow` + `KineticHeadline` (+ `BodyText`) |
| Logotipo | `LogoReveal` (ensamblaje + dibujo) / `LogoSvg` (estático) |
| Cierre | `ContactCard` |
| La idea / chispa, línea de luz que se estira, gira o converge | `IdeaSpark` (controlado por props) |
| Interfaces y dispositivos (siempre conceptuales, sin datos) | `ConceptDevice` (navegador · teléfono · panel, morph continuo, marco metálico, perspectiva 3D) |
| Beneficios / listas breves (1–3) | `BenefitList` |
| Transiciones | `isoWipe` (diagonal 30° con canto de luz), `depthPush` (profundidad), `fade` |

## Anti-patrones
Código binario · circuitos · «matrix» · neón saturado · glitch gratuito · partículas sin intención ·
destellos de lente · stock genérico de oficina · texto sobre brillo intenso · más de un acento por escena ·
logotipo con sombras/efectos · mockups presentados como clientes.

## Plantilla
Sección para `storyboard.md`:

```markdown
## Dirección artística
**Atmósfera:** <adjetivos> — <intención>
**Hilo de continuidad:** <elemento que conecta escenas>

| Escena | Luz | Capas (fondo / medio / frente) | Material | Acento lavanda | Componentes |
|---|---|---|---|---|---|
| 1 | <pos, intensidad> | <...> | <...> | <qué palabra/objeto> | <...> |

**Recursos nuevos a construir:** <descripción o "ninguno">
**Riesgos de legibilidad:** <...>
```
