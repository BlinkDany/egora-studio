/**
 * Lab · Pilot001Looks — fotogramas conceptuales para elegir la dirección artística del piloto
 * «Inventario_FINAL_final_v3_ahorasí.xlsx». Tres looks × tres momentos (gancho, escalada, remate).
 * EXPLORACIÓN: no es la composición final ni un componente reutilizable.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { z } from "zod";
import { LogoSvg } from "../../../brand/LogoSvg";
import { brand, creative, fontFamily } from "../../../theme";
import { Bubble, Carmen, Cursor, FileChar, Folder, InventoryCard } from "./cast";
import { Finish, LookDefs, Stage, type Look } from "./looks";

export const pilotLooksSchema = z.object({
  look: z.enum(["diorama", "papel", "pop"]),
  beat: z.enum(["gancho", "escalada", "remate"]),
  showTag: z.boolean(),
});

const NAMES: Record<Look, string> = {
  diorama: "1 · Diorama de juguete",
  papel: "2 · Papel recortado",
  pop: "3 · Escritorio pop",
};

/** Onomatopeya de cómic (solo look pop). */
const Pow: React.FC<{ x: number; y: number; text: string; rot?: number }> = ({ x, y, text, rot = 0 }) => (
  <text x={x} y={y} transform={`rotate(${rot} ${x} ${y})`} textAnchor="middle" fontFamily={fontFamily.display} fontWeight={800} fontSize={92} fill={creative.durazno} stroke={brand.carbon} strokeWidth={8} paintOrder="stroke">
    {text}
  </text>
);

const FILE_NAME = "Inventario_FINAL_final_v3_ahorasí_ESTE_SÍ.xlsx";

const Gancho: React.FC<{ look: Look }> = ({ look }) => (
  <g>
    <Stage look={look} counterY={1240} />
    <FileChar look={look} x={500} y={1210} s={1.55} sx={0.9} sy={1.06} rot={look === "pop" ? 3 : 0} expr="worried" lookAt={[0.6, 1]} sweat />
    {/* campo de nombre: se sale del cuadro */}
    <g transform={look === "pop" ? "rotate(-3 540 1380)" : undefined}>
      <rect x={150} y={1310} width={2000} height={110} rx={look === "pop" ? 0 : 18} fill={look === "pop" ? "#FFFFFF" : brand.lavanda} opacity={look === "pop" ? 1 : 0.28} stroke={look === "pop" ? brand.carbon : "none"} strokeWidth={8} />
      <text x={180} y={1388} fontFamily={fontFamily.display} fontWeight={700} fontSize={70} fill={brand.carbon}>
        {FILE_NAME}
      </text>
    </g>
    <Cursor x={760} y={1440} s={1.3} />
    {look === "pop" && <Pow x={870} y={1170} text="¡BOING!" rot={12} />}
  </g>
);

const Escalada: React.FC<{ look: Look }> = ({ look }) => {
  const cy = 1420;
  return (
    <g>
      <Stage look={look} counterY={cy} burst />
      <Carmen look={look} x={250} y={cy + 30} s={0.92} />
      {/* archivos peleando sobre el mostrador */}
      <FileChar look={look} x={560} y={cy + 40} s={0.62} rot={-8} expr="shout" label="_v2" lookAt={[-1, 0]} />
      <FileChar look={look} x={930} y={cy + 50} s={0.6} rot={7} expr="angry" label="_de_Juan" lookAt={[-1, 0]} color={creative.lavandaSuave} />
      <FileChar look={look} x={760} y={cy + 60} s={0.66} rot={2} expr="shout" label="_copia (3)" lookAt={[1, -0.5]} armsUp />
      <FileChar look={look} x={770} y={cy - 160} s={0.52} rot={-14} expr="smug" label="_NO_TOCAR" lookAt={[-1, 0.3]} color={creative.durazno} />
      <FileChar look={look} x={420} y={cy + 110} s={0.5} rot={10} expr="shock" label="_FINAL" lookAt={[1, -1]} />
      <Bubble look={look} x={look === "pop" ? 430 : 300} y={560} text="¿Cuál es el bueno?" size={50} tail={[-40, 110]} />
      <Bubble look={look} x={560} y={900} text="¡12!" size={64} tail={[0, 100]} rot={-6} color={creative.salvia} />
      <Bubble look={look} x={860} y={820} text="¡7!" size={64} tail={[-30, 110]} rot={8} color={creative.durazno} />
      <Bubble look={look} x={880} y={1040} text="¿40?" size={52} tail={[-60, 90]} rot={-4} />
      <Bubble look={look} x={660} y={1110} text="0" size={52} tail={[-20, 90]} rot={5} color={creative.lavandaSuave} />
      <Bubble look={look} x={800} y={330} text="¿Hay tubos de media?" size={42} tail={[220, 40]} rot={0} color={creative.crema} />
    </g>
  );
};

const Remate: React.FC<{ look: Look }> = ({ look }) => {
  const cy = 1300;
  return (
    <g>
      <Stage look={look} counterY={cy} />
      <InventoryCard look={look} x={540} y={470} s={1} />
      <Carmen look={look} x={170} y={cy + 30} s={0.62} mood="happy" />
      <Folder look={look} x={640} y={cy + 30} s={1} />
      {/* archivos ya dentro, asomándose */}
      <FileChar look={look} x={520} y={cy - 60} s={0.5} expr="happy" lookAt={[0.5, -0.5]} />
      <FileChar look={look} x={660} y={cy - 70} s={0.5} expr="smug" lookAt={[0.8, -0.3]} color={creative.lavandaSuave} />
      {/* el de nombre larguísimo, estirado para caber; su nombre se queda afuera */}
      <FileChar look={look} x={790} y={cy - 40} s={0.78} sx={0.58} sy={1.55} rot={-4} expr="shock" lookAt={[-0.6, -1]} color={creative.durazno} armsUp />
      <Folder look={look} x={640} y={cy + 30} s={1} front />
      <g transform={`rotate(-6 860 ${cy - 120})`}>
        <rect x={830} y={cy - 170} width={700} height={70} rx={look === "pop" ? 0 : 14} fill="#FFFFFF" stroke={look === "pop" ? brand.carbon : "none"} strokeWidth={6} />
        <text x={850} y={cy - 122} fontFamily={fontFamily.display} fontWeight={700} fontSize={40} fill={brand.carbon}>
          _v3_ahorasí_ESTE_SÍ.xlsx
        </text>
      </g>
      {look === "pop" && <Pow x={880} y={cy - 560} text="¡PLOP!" rot={-10} />}
    </g>
  );
};

export const Pilot001Looks: React.FC<z.infer<typeof pilotLooksSchema>> = ({ look, beat, showTag }) => (
  <AbsoluteFill style={{ backgroundColor: creative.crema, overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <LookDefs />
      <g transform={look === "pop" ? "rotate(-3 540 960) scale(1.06)" : undefined} style={{ transformOrigin: "540px 960px" }}>
        {beat === "gancho" ? <Gancho look={look} /> : beat === "escalada" ? <Escalada look={look} /> : <Remate look={look} />}
      </g>
      <Finish look={look} />
    </svg>
    {beat === "remate" && (
      <AbsoluteFill style={{ top: 1395, alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <LogoSvg layout="isotipo" variant="claro" width={64} />
          <span style={{ fontFamily: fontFamily.display, fontWeight: 600, fontSize: 36, color: brand.carbon }}>@egora.tech</span>
        </div>
      </AbsoluteFill>
    )}
    {showTag && (
      <div style={{ position: "absolute", top: 60, left: 60, padding: "10px 22px", borderRadius: 999, background: brand.carbon, color: "#FFFFFF", fontFamily: fontFamily.text, fontWeight: 600, fontSize: 28 }}>
        {NAMES[look]} · {beat}
      </div>
    )}
  </AbsoluteFill>
);
