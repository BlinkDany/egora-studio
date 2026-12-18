/**
 * Ilustraciones vectoriales de «Explicado fácil 01» (estilo diagrama vivo, registro C).
 * Dibujadas en código para esta pieza: sin recursos de terceros ni personajes.
 * Coordenadas en px del lienzo vertical 1080×1920.
 */
import React from "react";
import { mix, usePalette } from "../../theme";

export const LINE = 6;

/** Chip de texto (etiqueta de la ilustración). */
export const Chip: React.FC<{
  x: number;
  y: number;
  text: string;
  fill?: string;
  color?: string;
  size?: number;
  opacity?: number;
  scale?: number;
}> = ({ x, y, text, fill, color, size = 34, opacity = 1, scale = 1 }) => {
  const p = usePalette();
  const w = text.length * size * 0.62 + size * 1.3;
  const h = size * 1.75;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={h / 2}
        fill={fill ?? p.chip}
      />
      <text
        x={0}
        y={size * 0.36}
        textAnchor="middle"
        fontFamily="Sora"
        fontWeight={700}
        fontSize={size}
        fill={color ?? p.onChip}
      >
        {text}
      </text>
    </g>
  );
};

/** Celular con tarjetas de aplicación. */
export const Phone: React.FC<{
  x: number;
  y: number;
  scale?: number;
  children?: React.ReactNode;
}> = ({ x, y, scale = 1, children }) => {
  const p = usePalette();
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-230} y={-440} width={460} height={880} rx={64} fill={p.line} />
      <rect
        x={-206}
        y={-416}
        width={412}
        height={832}
        rx={46}
        fill={p.surfaceAlt}
      />
      <rect x={-60} y={-400} width={120} height={26} rx={13} fill={p.line} />
      {children}
    </g>
  );
};

/** Tarjeta de app dentro del celular (ícono + dos líneas de texto). */
export const AppCard: React.FC<{
  y: number;
  icon: React.ReactNode;
  title: string;
  detail: string;
  tint: string;
  s: number;
}> = ({ y, icon, title, detail, tint, s }) => {
  const p = usePalette();
  return (
    <g
      transform={`translate(0 ${y}) scale(${s})`}
      opacity={Math.min(1, s * 1.4)}
    >
      <rect
        x={-180}
        y={-78}
        width={360}
        height={156}
        rx={34}
        fill={p.surface}
        stroke={p.line}
        strokeWidth={4}
      />
      <circle
        cx={-110}
        cy={0}
        r={46}
        fill={tint}
        stroke={p.line}
        strokeWidth={4}
      />
      <g transform="translate(-110 0)">{icon}</g>
      <text
        x={-46}
        y={-8}
        fontFamily="Sora"
        fontWeight={700}
        fontSize={27}
        fill={p.line}
      >
        {title}
      </text>
      <text
        x={-46}
        y={36}
        fontFamily="Montserrat"
        fontWeight={600}
        fontSize={26}
        fill={mix(p.line, p.surface, 0.45)}
      >
        {detail}
      </text>
    </g>
  );
};

export const IconCheck = () => {
  const p = usePalette();
  return (
    <path
      d="M-20 0 L-6 14 L22 -16"
      fill="none"
      stroke={p.line}
      strokeWidth={8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
};
export const IconSun = () => {
  const p = usePalette();
  return (
    <g stroke={p.line} strokeWidth={6} strokeLinecap="round">
      <circle r={14} fill={p.warm} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line
          key={a}
          x1={0}
          y1={-22}
          x2={0}
          y2={-30}
          transform={`rotate(${a})`}
        />
      ))}
    </g>
  );
};
export const IconBag = () => {
  const p = usePalette();
  return (
    <g fill="none" stroke={p.line} strokeWidth={6} strokeLinejoin="round">
      <rect x={-18} y={-10} width={36} height={30} rx={6} fill={p.surface} />
      <path d="M-9 -10 v-6 a9 9 0 0 1 18 0 v6" />
    </g>
  );
};

/** Mesa con plato (lado del cliente). `plate` = 0 vacío … 1 servido. */
export const Table: React.FC<{ x: number; y: number; plate?: number }> = ({
  x,
  y,
  plate = 0,
}) => {
  const p = usePalette();
  return (
    <g
      transform={`translate(${x} ${y})`}
      stroke={p.line}
      strokeWidth={LINE}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <line x1={-110} y1={20} x2={-110} y2={190} />
      <line x1={110} y1={20} x2={110} y2={190} />
      <rect
        x={-160}
        y={-10}
        width={320}
        height={34}
        rx={14}
        fill={p.accentSoft}
      />
      <ellipse cx={0} cy={-24} rx={86} ry={22} fill={p.surface} />
      <ellipse
        cx={0}
        cy={-28}
        rx={54}
        ry={12}
        fill={p.surfaceAlt}
        strokeWidth={4}
      />
      {plate > 0 ? (
        <g opacity={plate}>
          <ellipse
            cx={0}
            cy={-40}
            rx={46}
            ry={20}
            fill={p.warm}
            strokeWidth={4}
          />
          {[-22, 0, 22].map((dx, i) => (
            <path
              key={i}
              d={`M${dx} -70 q 10 -16 0 -32 q -10 -16 0 -32`}
              fill="none"
              strokeWidth={4}
              opacity={0.5}
            />
          ))}
        </g>
      ) : null}
      {/* silla */}
      <path d="M-250 190 V60 M-250 110 H-170 V190" fill="none" />
    </g>
  );
};

/** Cocina: mesón, cocina con dos ollas humeantes y campana. `steam` = fase (frames). */
export const Kitchen: React.FC<{
  x: number;
  y: number;
  steam: number;
  bell?: number;
}> = ({ x, y, steam, bell = 0 }) => {
  const p = usePalette();
  return (
    <g
      transform={`translate(${x} ${y})`}
      stroke={p.line}
      strokeWidth={LINE}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <rect x={-190} y={0} width={380} height={190} rx={18} fill={p.surface} />
      <line x1={-190} y1={60} x2={190} y2={60} />
      <circle cx={-90} cy={125} r={26} fill={p.accentSoft} />
      <circle cx={90} cy={125} r={26} fill={p.accentSoft} />
      {[-90, 90].map((cx, i) => (
        <g key={cx} transform={`translate(${cx} 0)`}>
          <rect
            x={-62}
            y={-92}
            width={124}
            height={92}
            rx={14}
            fill={i === 0 ? p.cool : p.accentSoft}
          />
          <line x1={-80} y1={-80} x2={-62} y2={-80} />
          <line x1={62} y1={-80} x2={80} y2={-80} />
          {[-26, 0, 26].map((dx, k) => {
            const ph = (steam + k * 11 + i * 7) % 40;
            return (
              <path
                key={k}
                d={`M${dx} ${-110 - ph} q 12 -18 0 -36 q -12 -18 0 -36`}
                fill="none"
                strokeWidth={5}
                opacity={0.55 * (1 - ph / 40)}
              />
            );
          })}
        </g>
      ))}
      {/* campana del mesón */}
      <g
        transform={`translate(0 -${30 + bell * 10}) rotate(${Math.sin(bell * 12) * 14 * bell})`}
      >
        <path d="M-34 0 a34 34 0 0 1 68 0 z" fill={p.accent} strokeWidth={5} />
        <line x1={-44} y1={2} x2={44} y2={2} strokeWidth={5} />
        <circle cx={0} cy={-40} r={7} fill={p.line} />
      </g>
    </g>
  );
};

/** Pared con ventanilla de pase (arriba) y puerta «Solo personal» (abajo). */
export const Wall: React.FC<{
  x: number;
  top: number;
  floor: number;
  shake?: number;
}> = ({ x, top, floor, shake = 0 }) => {
  const p = usePalette();
  const wall = mix(p.surface, p.line, 0.12);
  return (
    <g
      transform={`translate(${x + shake} 0)`}
      stroke={p.line}
      strokeWidth={LINE}
      strokeLinejoin="round"
    >
      <rect x={-26} y={top} width={52} height={70} fill={wall} />
      <rect
        x={-26}
        y={top + 200}
        width={52}
        height={floor - top - 200}
        fill={wall}
      />
      <rect
        x={-70}
        y={top + 186}
        width={140}
        height={22}
        rx={6}
        fill={p.surface}
      />
      <rect
        x={-20}
        y={top + 300}
        width={40}
        height={floor - top - 300}
        rx={6}
        fill={p.accentSoft}
      />
      <g transform={`translate(0 ${top + 260})`}>
        <rect x={-108} y={-30} width={216} height={60} rx={14} fill={p.chip} />
        <text
          x={0}
          y={10}
          textAnchor="middle"
          fontFamily="Sora"
          fontWeight={700}
          fontSize={24}
          fill={p.onChip}
          stroke="none"
        >
          SOLO PERSONAL
        </text>
      </g>
    </g>
  );
};

/** Bandeja con comanda (el «mesero»). */
export const Tray: React.FC<{
  x: number;
  y: number;
  ticket?: boolean;
  dish?: boolean;
  tilt?: number;
  scale?: number;
}> = ({ x, y, ticket = true, dish = false, tilt = 0, scale = 1 }) => {
  const p = usePalette();
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${tilt}) scale(${scale})`}
      stroke={p.line}
      strokeWidth={5}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {ticket ? (
        <g transform="translate(-8 -86) rotate(-6)">
          <path
            d="M-78 -64 H78 V44 l-13 12 -13 -12 -13 12 -13 -12 -13 12 -13 -12 -13 12 -13 -12 -13 12 -13 -12 -13 12 -13 -12 z"
            fill={p.surface}
          />
          <line x1={-34} y1={-36} x2={34} y2={-36} strokeWidth={4} />
          <text
            x={0}
            y={-2}
            textAnchor="middle"
            fontFamily="Sora"
            fontWeight={700}
            fontSize={20}
            fill={p.line}
            stroke="none"
          >
            1 × encebollado
          </text>
          <line
            x1={-34}
            y1={20}
            x2={18}
            y2={20}
            strokeWidth={4}
            opacity={0.5}
          />
        </g>
      ) : null}
      {dish ? (
        <g transform="translate(0 -34)">
          <ellipse cx={0} cy={0} rx={60} ry={18} fill={p.surface} />
          <ellipse
            cx={0}
            cy={-10}
            rx={40}
            ry={16}
            fill={p.warm}
            strokeWidth={4}
          />
        </g>
      ) : null}
      <ellipse cx={0} cy={-6} rx={110} ry={22} fill={p.accent} />
      <path d="M-40 18 q40 34 80 0" fill="none" />
    </g>
  );
};

/** Rack de servidor (la «cocina» en software). */
export const Server: React.FC<{
  x: number;
  y: number;
  blink: number;
  s?: number;
}> = ({ x, y, blink, s = 1 }) => {
  const p = usePalette();
  return (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      stroke={p.line}
      strokeWidth={LINE}
      strokeLinejoin="round"
    >
      <rect
        x={-150}
        y={-230}
        width={300}
        height={460}
        rx={26}
        fill={p.surface}
      />
      {[-150, -40, 70].map((dy, i) => (
        <g key={dy} transform={`translate(0 ${dy})`}>
          <rect
            x={-110}
            y={0}
            width={220}
            height={80}
            rx={14}
            fill={i === 1 ? p.accentSoft : p.surfaceAlt}
          />
          <circle
            cx={-70}
            cy={40}
            r={10}
            fill={(blink + i * 5) % 20 < 10 ? p.accent : p.surface}
          />
          <line
            x1={-30}
            y1={40}
            x2={80}
            y2={40}
            strokeWidth={5}
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
};

/** Pequeño celular-ícono (la «mesa» en software). */
export const PhoneIcon: React.FC<{ x: number; y: number; s?: number }> = ({
  x,
  y,
  s = 1,
}) => {
  const p = usePalette();
  return (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      stroke={p.line}
      strokeWidth={LINE}
      strokeLinejoin="round"
    >
      <rect x={-120} y={-220} width={240} height={440} rx={40} fill={p.line} />
      <rect
        x={-100}
        y={-196}
        width={200}
        height={392}
        rx={26}
        fill={p.surfaceAlt}
      />
      <rect
        x={-70}
        y={-140}
        width={140}
        height={60}
        rx={14}
        fill={p.surface}
        strokeWidth={4}
      />
      <rect
        x={-70}
        y={-56}
        width={140}
        height={60}
        rx={14}
        fill={p.accentSoft}
        strokeWidth={4}
      />
      <rect
        x={-70}
        y={28}
        width={140}
        height={60}
        rx={14}
        fill={p.surface}
        strokeWidth={4}
      />
    </g>
  );
};
