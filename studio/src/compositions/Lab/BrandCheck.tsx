/**
 * BrandCheck — verificación de fidelidad del logotipo.
 *
 * Superpone el SVG OFICIAL del kit y el logotipo dibujado por LogoSvg/LogoReveal
 * con mezcla "difference": si son idénticos, el resultado es negro puro.
 * Renderizar el último frame (modo reveal) o cualquier frame (modo static).
 */
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { z } from "zod";
import { LogoReveal } from "../../brand/LogoReveal";
import { LogoSvg } from "../../brand/LogoSvg";

export const brandCheckSchema = z.object({
  layout: z.enum(["horizontal", "vertical", "isotipo"]),
  variant: z.enum(["oscuro", "claro", "blanco", "negro"]),
  mode: z.enum(["static", "reveal", "side-by-side"]),
});

export const BrandCheck: React.FC<z.infer<typeof brandCheckSchema>> = ({ layout, variant, mode }) => {
  const width = 900;
  const official = staticFile(`brand/kit-v1/egora-${layout}-${variant}.svg`);
  const ours =
    mode === "reveal" ? <LogoReveal layout={layout} variant={variant} width={width} /> : <LogoSvg layout={layout} variant={variant} width={width} />;

  if (mode === "side-by-side") {
    return (
      <AbsoluteFill style={{ backgroundColor: "#111216", alignItems: "center", justifyContent: "center", gap: 80 }}>
        <Img src={official} style={{ width }} />
        {ours}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "relative", width, isolation: "isolate" }}>
        <Img src={official} style={{ width, display: "block" }} />
        <div style={{ position: "absolute", inset: 0, mixBlendMode: "difference" }}>{ours}</div>
      </div>
    </AbsoluteFill>
  );
};
