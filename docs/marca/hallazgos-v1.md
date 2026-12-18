# Hallazgos de marca v1 — inconsistencias y pendientes

Análisis del 2026-12-09 sobre `EGORA/CLAUDE.md`, `EGORA/EGORA-Manual-de-marca-v1.pdf`,
`EGORA/EGORA-kit-v1/` (26 archivos, idénticos al `.zip`) y la imagen conceptual.

Estados: **Resuelto** (decisión registrada) · **Mitigado** (regla técnica aplicada, decisión de fondo pendiente) · **Abierto**.

| # | Hallazgo | Detalle | Estado | Tratamiento |
|---|---|---|---|---|
| H1 | CLAUDE.md fuera de la raíz | Estaba solo en `EGORA/CLAUDE.md`; Claude Code no lo cargaría en todo el workspace. | Resuelto (D3) | `CLAUDE.md` raíz lo importa. |
| H2 | Repositorio independiente vs workspace central | CLAUDE.md §7 propone un repo de Studio con `src/` en raíz. | Resuelto (D1) | Studio en `studio/`. |
| H3 | Valores distintos | CLAUDE.md: «creatividad, calidad, innovación, confianza y compromiso». Manual: «… Enfoque en el cliente». | Resuelto (D8) | Se usa la versión del manual. **Pendiente:** actualizar `EGORA/CLAUDE.md` cuando se autorice. |
| H4 | Misión con redacción distinta | CLAUDE.md: «soluciones tecnológicas»; manual: «soluciones digitales». Diferencia menor. | Abierto | Usar la del manual en piezas; confirmar versión final. |
| H5 | Kit v1 aproximado | El kit es una reconstrucción manual del concepto (lo declaran `LEEME.txt` y el manual). Diferencias visibles con el concepto: el concepto tiene volumen de cinta plegada; el kit, cuatro formas planas con degradado, y un escalón en el remate derecho de la barra central. | Mitigado (D5) | Kit v1 como provisional. **Pendiente:** vector definitivo fiel al concepto. |
| H6 | Imagen conceptual no utilizable como logo | PNG 1254×1254 sin transparencia, con círculo y cintas de fondo integrados. Según `LEEME.txt` es un concepto generado. | Mitigado (D6) | Solo referencia de dirección artística; no se inserta en piezas. Confirmar derechos si alguna vez se publica. |
| H7 | Degradados del símbolo fuera de paleta | 8 tonos (#D1C5FF, #C5B5FF, #9278FF, #7555F5, #5941E5, #4F32CB, #3925A8, #302075), más saturados y azulados que Lavanda #8585D9. El manual permite degradado en el símbolo pero no documenta valores. | Resuelto (D7) | Solo dentro del logotipo. **Pendiente:** documentarlos en el manual v2. |
| H8 | Color no documentado en variante clara | Descriptor de `*-claro.svg` en #5145A9. | Abierto | Se respeta dentro del logotipo. Documentar o corregir en el manual. |
| H9 | Variantes «claro» y «oscuro» del isotipo idénticas | Mismo hash SHA-256. | Abierto | Sin impacto técnico; aclarar en el kit v2. |
| H10 | Descriptor en Lato | «TECHNOLOGIES» es Lato convertido a trazados, no Sora/Montserrat; con escala no uniforme. El manual indica no sustituirlo. | Mitigado | Se usa el trazado del SVG tal cual. **Pendiente:** decidir tipografía del descriptor en el vector definitivo. |
| H11 | Sin fuentes en el workspace | No había archivos de Sora/Montserrat; el manual está compuesto en Helvetica. | Resuelto (D4) | Fuentes OFL en `studio/public/fonts/`. |
| H12 | Jerarquía tipográfica solo web/documentos | Sin escala para video vertical. | Mitigado | Escala propuesta en `studio/src/theme/typography.ts`; validar en móvil. |
| H13 | Zonas seguras no definidas | CLAUDE.md pide revisarlas, sin valores. | Mitigado | Valores conservadores propuestos en `studio/src/theme/layout.ts`; validar con capturas reales. |
| H14 | Siete skills en CLAUDE.md vs ocho áreas solicitadas | Se separó `art-director` y se añadió `content-producer`. | Resuelto (D9) | |
| H15 | Licencia de Remotion | Gratuita solo para organizaciones de hasta 3 personas. | Abierto | Ver `docs/licencias.md`: confirmar número de personas. |

## Pendientes de la marca (de CLAUDE.md §4 y manual p. 08)
Validación legal del nombre (SENADI), fidelidad final del vector, tipografías definitivas, tamaños mínimos y
contraste, dominios, sitio corporativo y portafolio propio. No afirmar que la marca está registrada.
