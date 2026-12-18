/**
 * ContactCard — CTA + datos de contacto autorizados (src/brand/contact.ts).
 */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { contact } from "../../brand/contact";
import { alpha, brand, duration, ease, stagger, typeScale } from "../../theme";

export type ContactCardProps = {
  cta?: (typeof contact.ctas)[number];
  start?: number;
  showPhone?: boolean;
  showInstagram?: boolean;
  align?: "left" | "center";
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const ContactCard: React.FC<ContactCardProps> = ({
  cta = "Hablemos de tu proyecto",
  start = 0,
  showPhone = true,
  showInstagram = true,
  align = "center",
}) => {
  const frame = useCurrentFrame();
  const at = (i: number) =>
    interpolate(frame, [start + i * stagger.loose, start + i * stagger.loose + duration.base], [0, 1], { ...clamp, easing: ease.enter });

  const row = (i: number): React.CSSProperties => ({ opacity: at(i), translate: `0 ${(1 - at(i)) * 20}px` });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: align === "center" ? "center" : "flex-start", gap: 28 }}>
      <div
        style={{
          ...row(0),
          ...typeScale.h3,
          fontWeight: 600,
          color: brand.carbon,
          background: brand.lavanda,
          padding: "22px 44px",
          borderRadius: 999,
          boxShadow: `0 0 60px ${alpha(brand.lavanda, 0.35)}`,
        }}
      >
        {cta}
      </div>
      {showPhone ? (
        <div style={{ ...row(1), ...typeScale.body, fontWeight: 600, color: brand.blanco }}>WhatsApp {contact.phoneDisplay}</div>
      ) : null}
      {showInstagram ? <div style={{ ...row(2), ...typeScale.body, color: brand.plata }}>{contact.instagram}</div> : null}
    </div>
  );
};
