# Lenguaje visual — Registros B (Historias) y C (Educativo)

> Estado: **propuesta técnica** derivada de D13–D17. Invariantes y escalera de marca en
> `docs/marca/registros-creativos.md`. No hay mascota (D17).

## Idea rectora
**Sofisticado pero humano.** Ilustración limpia, inteligente y con carácter: la elegancia está en la
claridad, la composición y el timing, no en el metal ni en la oscuridad. Que se sienta EGORA aunque no
aparezca el logo: tipografía Sora, lavanda como acento, geometría precisa, humor fino.

## Estilos propuestos (elegir uno por pieza o serie)

### 1. Editorial claro
Fondos Blanco / tintes muy claros de plata o lavanda; formas planas con línea carbón fina; un acento lavanda.
Tipografía Sora grande como elemento gráfico. Ideal para C y para B de ritmo rápido.

### 2. Objetos con vida
Objetos cotidianos de negocio (cuaderno, celular, caja registradora, hoja de cálculo, taza de café) con
expresiones mínimas (ojos y cejas geométricas). Volumen suave, sombras planas. Ideal para B.
**No** son mascota: cambian según la historia y no representan a la marca.

### 3. Personas geométricas
Personajes construidos con formas simples (círculo, cápsula, rectángulo redondeado), proporciones amables,
gestos claros. Diversos y sin estereotipos. Ideales para situaciones cotidianas (B) y como guía (C).

### 4. Diagrama vivo
Para C: diagramas que se construyen, flechas que se dibujan, íconos que se transforman en la metáfora
(un servidor que se convierte en cocina, una API en mesero). Fondos claros, mucho aire.

## Paleta (B/C)
- Ancla: Carbón (líneas y texto), Blanco (fondo), Lavanda (acento), Plata (secundario).
- Derivados: tintes de lavanda (5–30 %) y grises cálidos/fríos derivados de Plata para fondos y planos de ilustración.
- **Pendiente de aprobación:** un acento cálido complementario y una gama limitada de tonos de piel y ropa.
  Mientras no se apruebe: personajes en la gama ancla + tintes, con tonos de piel en una paleta neutra y diversa marcada como provisional.
- Fondos oscuros permitidos cuando la historia lo pide (la noche, el «modo crisis»), no por defecto.

## Composición
- Un sujeto claro por plano; acción en el tercio central; texto arriba o abajo dentro de la zona segura.
- Planos que cambian cada 1–2 s en B (cortes, zooms de cámara, cambios de encuadre); más estables en C.
- Texto como parte del dibujo (carteles, globos, notificaciones) en lugar de rótulos flotantes cuando sea posible.

## Presencia de marca
Firma final de 1–1,5 s (isotipo + @egora.tech) o marco de serie; en B puede no haber marca visible.
Nunca abrir con el logotipo.

## Anti-patrones (B/C)
Clipart genérico · stock de oficina · emojis gigantes como recurso principal · personajes con estereotipos ·
fuentes «divertidas» que no sean Sora/Montserrat · paletas arcoíris · memes o audios con derechos de terceros ·
«explicadores» con exceso de texto · mascota improvisada.

## Plantilla
Sección para `storyboard.md`:

```markdown
## Dirección artística
**Registro:** <B/C> · **Estilo:** <editorial claro / objetos con vida / personas geométricas / diagrama vivo>
**Tono visual:** <adjetivos> — <intención>
**Personajes:** <nombre, forma, rasgo, expresión clave> (ficticios)

| Beat | Plano / encuadre | Fondo | Personajes / objetos | Acento lavanda | Notas |
|---|---|---|---|---|---|
| 1 | <...> | <...> | <...> | <...> | <...> |

**Recursos nuevos a construir:** <...>
**Riesgos de legibilidad:** <...>
```
