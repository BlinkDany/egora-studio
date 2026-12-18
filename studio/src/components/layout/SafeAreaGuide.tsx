/**
 * SafeAreaGuide — superposición de revisión con las zonas seguras.
 * Solo para previsualización y stills de revisión; nunca en el render final.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { safeArea, type FormatName } from "../../theme";

export const SafeAreaGuide: React.FC<{ format?: FormatName }> = ({ format = "vertical" }) => {
  const s = safeArea[format];
  const zone = "rgba(255, 64, 64, 0.18)";
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: s.top, background: zone }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: s.bottom, background: zone }} />
      <div style={{ position: "absolute", top: s.top, bottom: s.bottom, left: 0, width: s.left, background: zone }} />
      <div style={{ position: "absolute", top: s.top, bottom: s.bottom, right: 0, width: s.right, background: zone }} />
      <div
        style={{
          position: "absolute",
          top: s.top,
          bottom: s.bottom,
          left: s.left,
          right: s.right,
          outline: "2px dashed rgba(255, 64, 64, 0.8)",
        }}
      />
    </AbsoluteFill>
  );
};
