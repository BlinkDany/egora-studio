/** EXPLORACIÓN: elenco del piloto (archivos con vida, Carmen, burbujas, carpeta, tarjeta). */
import React from "react";
import { brand, characterTones, creative, mix } from "../../../theme";
import { fontFamily } from "../../../theme";
import { Body, ink, type Look } from "./looks";

export type Expression = "worried" | "angry" | "shout" | "shock" | "smug" | "happy";

type FileProps = {
  look: Look;
  x: number;
  y: number; // base (pies)
  s?: number;
  sx?: number;
  sy?: number;
  rot?: number;
  expr?: Expression;
  label?: string;
  lookAt?: [number, number];
  armsUp?: boolean;
  color?: string;
  sweat?: boolean;
};

const Brows: React.FC<{ expr: Expression; c: string; w: number }> = ({ expr, c, w }) => {
  const d: Record<Expression, [number, number, number, number]> = {
    // [yExt, yInt] izq y der: extremos exterior e interior
    worried: [-218, -236, -236, -218],
    angry: [-236, -212, -212, -236],
    shout: [-238, -214, -214, -238],
    shock: [-246, -250, -250, -246],
    smug: [-222, -224, -244, -230],
    happy: [-232, -240, -240, -232],
  };
  const [a, b, e, f] = d[expr];
  return (
    <g stroke={c} strokeWidth={w + 3} strokeLinecap="round">
      <line x1={-70} y1={a} x2={-22} y2={b} />
      <line x1={22} y1={e} x2={70} y2={f} />
    </g>
  );
};

const Mouth: React.FC<{ expr: Expression; c: string; w: number }> = ({ expr, c, w }) => {
  switch (expr) {
    case "shout":
      return (
        <g>
          <path d="M -38 -142 Q 0 -150 38 -142 Q 34 -88 0 -84 Q -34 -88 -38 -142 Z" fill={brand.carbon} />
          <ellipse cx={0} cy={-98} rx={20} ry={10} fill={mix(creative.durazno, "#D9534F", 0.5)} />
        </g>
      );
    case "shock":
      return <ellipse cx={0} cy={-118} rx={16} ry={22} fill={brand.carbon} />;
    case "happy":
      return <path d="M -34 -136 Q 0 -100 34 -136" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />;
    case "smug":
      return <path d="M -26 -124 Q 6 -112 34 -134" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />;
    case "angry":
      return <path d="M -30 -116 Q 0 -134 30 -116" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />;
    default:
      return <path d="M -30 -120 q 10 -10 20 0 t 20 0 t 20 0" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />;
  }
};

/** Hoja de cálculo genérica con cara (sin marcas de terceros). Origen: centro de los pies. */
export const FileChar: React.FC<FileProps> = ({
  look,
  x,
  y,
  s = 1,
  sx = 1,
  sy = 1,
  rot = 0,
  expr = "worried",
  label,
  lookAt = [0, 0],
  armsUp,
  color = creative.salvia,
  sweat,
}) => {
  const k = ink(look, color);
  const limb = look === "pop" ? brand.carbon : mix(color, brand.carbon, 0.6);
  const pupil = expr === "shock" ? 7 : 12;
  const hands = armsUp
    ? [
        [-170, -250],
        [170, -250],
      ]
    : [
        [-160, -60],
        [160, -70],
      ];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s * sy}) translate(0 -46)`}>
      {/* piernas y brazos detrás del cuerpo */}
      <g stroke={limb} strokeWidth={14} strokeLinecap="round" fill="none">
        <line x1={-44} y1={-4} x2={-50} y2={36} />
        <line x1={44} y1={-4} x2={50} y2={36} />
        <path d={`M -100 -110 Q -150 -110 ${hands[0][0]} ${hands[0][1]}`} />
        <path d={`M 100 -110 Q 150 -110 ${hands[1][0]} ${hands[1][1]}`} />
      </g>
      <ellipse cx={-56} cy={42} rx={30} ry={14} fill={limb} />
      <ellipse cx={56} cy={42} rx={30} ry={14} fill={limb} />
      <circle cx={hands[0][0]} cy={hands[0][1]} r={18} fill={limb} />
      <circle cx={hands[1][0]} cy={hands[1][1]} r={18} fill={limb} />
      <Body
        look={look}
        color={color}
        depth={18}
        shape={(p) => <path d="M -110 -290 H 50 L 110 -230 V -18 Q 110 0 92 0 H -92 Q -110 0 -110 -18 Z" {...p} />}
      />
      {/* esquina doblada */}
      <path d="M 50 -290 V -230 H 110 Z" fill={mix(color, brand.carbon, 0.22)} stroke={look === "pop" ? brand.carbon : "none"} strokeWidth={6} strokeLinejoin="round" />
      {/* barriga = cuadrícula */}
      <g>
        <rect x={-78} y={-86} width={156} height={66} rx={8} fill={mix(color, "#FFFFFF", 0.55)} />
        {[-26, 26].map((gx) => (
          <line key={gx} x1={gx} y1={-86} x2={gx} y2={-20} stroke={mix(color, brand.carbon, 0.35)} strokeWidth={3} />
        ))}
        <line x1={-78} y1={-53} x2={78} y2={-53} stroke={mix(color, brand.carbon, 0.35)} strokeWidth={3} />
      </g>
      {/* ojos */}
      {[-44, 44].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex} cy={-180} rx={27} ry={expr === "shock" ? 36 : 31} fill="#FFFFFF" stroke={look === "pop" ? brand.carbon : "none"} strokeWidth={6} />
          <circle cx={ex + lookAt[0] * 10} cy={-176 + lookAt[1] * 12} r={pupil} fill={brand.carbon} />
          <circle cx={ex + lookAt[0] * 10 + 4} cy={-181 + lookAt[1] * 12} r={3.5} fill="#FFFFFF" />
        </g>
      ))}
      <Brows expr={expr} c={k.color} w={k.width} />
      <Mouth expr={expr} c={k.color} w={k.width} />
      {sweat && <path d="M 112 -250 q 16 26 0 36 q -16 -10 0 -36 Z" fill={creative.lavandaSuave} stroke={look === "pop" ? brand.carbon : mix(creative.lavandaSuave, brand.carbon, 0.3)} strokeWidth={5} />}
      {label && (
        <text x={0} y={104} textAnchor="middle" fontFamily={fontFamily.text} fontWeight={700} fontSize={30 / s} fill={brand.carbon}>
          {label}
        </text>
      )}
    </g>
  );
};

/** Carmen, dueña de una ferretería (personaje ficticio). Origen: base del busto (oculta por el mostrador). */
export const Carmen: React.FC<{ look: Look; x: number; y: number; s?: number; mood?: "confused" | "happy" }> = ({ look, x, y, s = 1, mood = "confused" }) => {
  const skin = characterTones.skin[2];
  const hair = characterTones.hair[0];
  const k = ink(look, skin);
  const line = look === "pop" ? brand.carbon : mix(skin, brand.carbon, 0.6);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* brazo que se rasca la cabeza (detrás) */}
      {mood === "confused" && (
        <g>
          <path d="M 120 -230 Q 210 -330 120 -440" fill="none" stroke={look === "pop" ? brand.carbon : mix(creative.salvia, brand.carbon, 0.2)} strokeWidth={look === "pop" ? 74 : 62} strokeLinecap="round" />
          {look === "pop" && <path d="M 120 -230 Q 210 -330 120 -440" fill="none" stroke={creative.salvia} strokeWidth={58} strokeLinecap="round" />}
          <Body look={look} color={skin} depth={8} shape={(p) => <circle cx={112} cy={-450} r={34} {...p} />} />
        </g>
      )}
      <Body look={look} color={creative.salvia} shape={(p) => <path d="M -170 40 V -150 Q -170 -238 -86 -246 H 86 Q 170 -238 170 -150 V 40 Z" {...p} />} />
      <Body look={look} color={creative.durazno} depth={8} shape={(p) => <path d="M -104 40 V -168 Q -104 -186 -86 -186 H 86 Q 104 -186 104 -168 V 40 Z" {...p} />} />
      <rect x={-40} y={-120} width={80} height={56} rx={10} fill={mix(creative.durazno, brand.carbon, 0.18)} />
      <line x1={24} y1={-140} x2={30} y2={-96} stroke={brand.carbon} strokeWidth={8} strokeLinecap="round" />
      <rect x={-34} y={-290} width={68} height={60} fill={mix(skin, brand.carbon, 0.15)} />
      <Body look={look} color={skin} depth={10} shape={(p) => <circle cx={0} cy={-360} r={104} {...p} />} />
      {/* cabello: casquete + moño */}
      <Body look={look} color={hair} depth={8} shape={(p) => <circle cx={0} cy={-482} r={46} {...p} />} />
      <Body look={look} color={hair} depth={6} shape={(p) => <path d="M -108 -350 Q -112 -470 0 -470 Q 112 -470 108 -350 Q 70 -420 0 -418 Q -70 -420 -108 -350 Z" {...p} />} />
      {/* gafas, ojos, cejas, boca */}
      <g fill="none" stroke={line} strokeWidth={k.width}>
        <circle cx={-42} cy={-352} r={30} />
        <circle cx={42} cy={-352} r={30} />
        <line x1={-12} y1={-354} x2={12} y2={-354} />
      </g>
      <circle cx={-38} cy={-350} r={8} fill={brand.carbon} />
      <circle cx={46} cy={-350} r={8} fill={brand.carbon} />
      <g stroke={line} strokeWidth={k.width + 2} strokeLinecap="round">
        {mood === "confused" ? (
          <>
            <line x1={-70} y1={-398} x2={-20} y2={-404} />
            <line x1={20} y1={-412} x2={70} y2={-398} />
          </>
        ) : (
          <>
            <line x1={-70} y1={-400} x2={-20} y2={-408} />
            <line x1={20} y1={-408} x2={70} y2={-400} />
          </>
        )}
      </g>
      {mood === "confused" ? (
        <path d="M -24 -298 q 12 -10 24 0 t 24 0" fill="none" stroke={line} strokeWidth={k.width} strokeLinecap="round" />
      ) : (
        <path d="M -30 -306 Q 0 -280 30 -306" fill="none" stroke={line} strokeWidth={k.width} strokeLinecap="round" />
      )}
      <ellipse cx={-70} cy={-310} rx={18} ry={10} fill={mix(skin, creative.durazno, 0.5)} opacity={0.6} />
      <ellipse cx={70} cy={-310} rx={18} ry={10} fill={mix(skin, creative.durazno, 0.5)} opacity={0.6} />
    </g>
  );
};

/** Burbuja de diálogo. (tx, ty) = punta de la cola, relativa al centro. */
export const Bubble: React.FC<{ look: Look; x: number; y: number; text: string; size?: number; tail?: [number, number]; color?: string; rot?: number }> = ({
  look,
  x,
  y,
  text,
  size = 54,
  tail = [0, 120],
  color = "#FFFFFF",
  rot = 0,
}) => {
  const w = text.length * size * 0.56 + 70;
  const h = size + 56;
  const bx = Math.max(-w / 2 + 40, Math.min(w / 2 - 40, tail[0] * 0.4));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <Body
        look={look}
        color={color}
        depth={10}
        shape={(p) => (
          <path
            d={`M ${-w / 2 + 30} ${-h / 2} H ${w / 2 - 30} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 30} V ${h / 2 - 30} Q ${w / 2} ${h / 2} ${w / 2 - 30} ${h / 2} H ${bx + 26} L ${tail[0]} ${tail[1]} L ${bx - 22} ${h / 2} H ${-w / 2 + 30} Q ${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 30} V ${-h / 2 + 30} Q ${-w / 2} ${-h / 2} ${-w / 2 + 30} ${-h / 2} Z`}
            {...p}
          />
        )}
      />
      {look === "papel" && <rect x={-w / 2 - 14} y={-h / 2 - 16} width={96} height={34} transform={`rotate(-24 ${-w / 2} ${-h / 2})`} fill={creative.lavandaSuave} opacity={0.75} />}
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={fontFamily.display} fontWeight={700} fontSize={size} fill={brand.carbon}>
        {text}
      </text>
    </g>
  );
};

/** Carpeta «Recuerdos». Origen: centro de la base. */
export const Folder: React.FC<{ look: Look; x: number; y: number; s?: number; front?: boolean }> = ({ look, x, y, s = 1, front }) =>
  front ? (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Body look={look} color={creative.lavandaSuave} shape={(p) => <path d="M -260 0 L -280 -230 H 280 L 260 0 Z" {...p} />} />
      <text x={0} y={-90} textAnchor="middle" fontFamily={fontFamily.display} fontWeight={700} fontSize={56} fill={brand.carbon}>
        Recuerdos
      </text>
    </g>
  ) : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Body look={look} color={mix(creative.lavandaSuave, brand.lavanda, 0.35)} shape={(p) => <path d="M -270 0 V -380 H -100 L -60 -340 H 270 V 0 Z" {...p} />} />
    </g>
  );

/** Tarjeta conceptual de sistema de inventario (no es un producto real). */
export const InventoryCard: React.FC<{ look: Look; x: number; y: number; s?: number }> = ({ look, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Body look={look} color="#FFFFFF" depth={14} shape={(p) => <rect x={-330} y={-150} width={660} height={300} rx={34} {...p} />} />
    <rect x={-330 + (look === "pop" ? 4 : 0)} y={-150 + (look === "pop" ? 4 : 0)} width={660 - (look === "pop" ? 8 : 0)} height={70} rx={30} fill={brand.lavanda} />
    <rect x={-326} y={-110} width={652} height={30} fill={brand.lavanda} />
    <text x={-290} y={-102} fontFamily={fontFamily.text} fontWeight={700} fontSize={30} fill="#FFFFFF" letterSpacing="0.12em">
      INVENTARIO
    </text>
    <text x={-290} y={-6} fontFamily={fontFamily.text} fontWeight={600} fontSize={36} fill={mix(brand.carbon, brand.plata, 0.35)}>
      Tubo PVC ½″
    </text>
    <text x={-290} y={84} fontFamily={fontFamily.display} fontWeight={700} fontSize={70} fill={brand.carbon}>
      12 en bodega
    </text>
    <circle cx={240} cy={50} r={52} fill={creative.salvia} stroke={look === "pop" ? brand.carbon : "none"} strokeWidth={7} />
    <path d="M 214 50 L 234 72 L 268 30" fill="none" stroke={brand.carbon} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const Cursor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M 0 0 V 78 L 20 60 L 36 96 L 50 90 L 34 54 H 60 Z"
    fill="#FFFFFF"
    stroke={brand.carbon}
    strokeWidth={6}
    strokeLinejoin="round"
  />
);
