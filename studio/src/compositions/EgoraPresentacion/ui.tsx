/**
 * Piezas de interfaz del reel «Tu próximo cliente ya te escribió»: celular, burbujas, ilustraciones de trabajos
 * (negocio FICTICIO «Nogal · Muebles a medida») y utilidades de tiempo. Interfaces genéricas: no reproducen la
 * apariencia ni el logotipo de WhatsApp u otra aplicación real.
 */
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { alpha, brand, fontFamily, mix, usePalette } from "../../theme";
import type { Narration } from "./narration";

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;
export const easeOut = (t: number) => 1 - (1 - t) ** 3;
export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

/** 0→1 entre dos frames con curva de salida. */
export const prog = (
  frame: number,
  from: number,
  dur: number,
  ease: (t: number) => number = easeOut,
) => interpolate(frame, [from, from + dur], [0, 1], { ...clamp, easing: ease });

/** Entrada con un leve sobreimpulso (registro B: humor ligero). */
export const popIn = (frame: number, at: number, dur = 12) => {
  const t = Math.min(1, Math.max(0, (frame - at) / dur));
  const c = 1.6;
  return t <= 0 ? 0 : 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2;
};

/** Texto que se escribe letra a letra desde `at` a `cps` caracteres por segundo. */
export const typed = (text: string, frame: number, at: number, cps = 26) =>
  text.slice(0, Math.max(0, Math.floor(((frame - at) / 30) * cps)));

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");

/** Frame absoluto en que empieza (o termina) la palabra que contiene `needle` dentro de la línea `id`. */
export const wordFrame = (
  n: Narration,
  id: string,
  needle: string,
  nth = 0,
  edge: "start" | "end" = "start",
): number => {
  const line = n.lines.find((l) => l.id === id);
  if (!line) throw new Error(`Línea «${id}» no está en el manifiesto`);
  const hits = line.words.filter((w) => norm(w.text).includes(norm(needle)));
  const w = hits[Math.min(nth, hits.length - 1)];
  if (!w) throw new Error(`«${needle}» no está en la línea «${id}»`);
  return Math.round(w[edge] * 30);
};

// ----------------------------------------------------------------------------- celular
export const PHONE = { w: 600, h: 1110, bezel: 16, r: 86 } as const;
export const SCREEN = {
  w: PHONE.w - PHONE.bezel * 2,
  h: PHONE.h - PHONE.bezel * 2,
} as const;

/** Celular genérico (sin marca). `x` = centro horizontal, `y` = borde superior, `scale` desde la esquina. */
export const Phone: React.FC<{
  x: number;
  y: number;
  scale?: number;
  children: React.ReactNode;
}> = ({ x, y, scale = 1, children }) => (
  <div
    style={{
      position: "absolute",
      left: x - (PHONE.w * scale) / 2,
      top: y,
      width: PHONE.w,
      height: PHONE.h,
      transform: `scale(${scale})`,
      transformOrigin: "0 0",
      borderRadius: PHONE.r,
      background: brand.carbon,
      boxShadow: `0 40px 90px ${alpha(brand.carbon, 0.28)}, 0 8px 24px ${alpha(brand.carbon, 0.18)}`,
      padding: PHONE.bezel,
    }}
  >
    <div
      style={{
        position: "relative",
        width: SCREEN.w,
        height: SCREEN.h,
        borderRadius: PHONE.r - PHONE.bezel,
        overflow: "hidden",
        background: brand.blanco,
      }}
    >
      {children}
      <div
        style={{
          position: "absolute",
          top: 14,
          left: SCREEN.w / 2 - 70,
          width: 140,
          height: 34,
          borderRadius: 17,
          background: brand.carbon,
        }}
      />
    </div>
  </div>
);

/** Barra de estado del celular (hora fija de la escena). */
export const StatusBar: React.FC<{ time: string; dark?: boolean }> = ({
  time,
  dark = false,
}) => {
  const c = dark ? brand.blanco : brand.carbon;
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 60,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 46px",
        fontFamily: fontFamily.text,
        fontWeight: 700,
        fontSize: 24,
        color: c,
      }}
    >
      <span>{time}</span>
      <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <svg width={30} height={20} viewBox="0 0 30 20">
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={i * 8}
              y={14 - i * 4}
              width={5}
              height={6 + i * 4}
              rx={1.5}
              fill={c}
            />
          ))}
        </svg>
        <svg width={40} height={20} viewBox="0 0 40 20">
          <rect
            x={1}
            y={2}
            width={33}
            height={16}
            rx={5}
            fill="none"
            stroke={c}
            strokeWidth={2}
          />
          <rect x={4} y={5} width={22} height={10} rx={2.5} fill={c} />
          <rect x={36} y={7} width={3} height={6} rx={1} fill={c} />
        </svg>
      </span>
    </div>
  );
};

/** Cabecera de chat genérica. */
export const ChatHeader: React.FC<{
  initials: string;
  name: string;
  sub: string;
  avatarBg: string;
}> = ({ initials, name, sub, avatarBg }) => {
  const p = usePalette();
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 160,
        background: p.surface,
        borderBottom: `2px solid ${alpha(brand.carbon, 0.08)}`,
      }}
    >
      <StatusBar time="10:01" />
      <div
        style={{
          position: "absolute",
          top: 66,
          left: 22,
          right: 22,
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <svg width={22} height={36} viewBox="0 0 22 36">
          <path
            d="M18 4 L4 18 L18 32"
            fill="none"
            stroke={p.line}
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: 34,
            background: avatarBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: fontFamily.display,
            fontWeight: 700,
            fontSize: 28,
            color: brand.carbon,
          }}
        >
          {initials}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <span
            style={{
              fontFamily: fontFamily.display,
              fontWeight: 700,
              fontSize: 31,
              color: p.text,
            }}
          >
            {name}
          </span>
          <span
            style={{
              fontFamily: fontFamily.text,
              fontWeight: 500,
              fontSize: 24,
              color: mix(brand.carbon, "#FFFFFF", 0.4),
            }}
          >
            {sub}
          </span>
        </div>
      </div>
    </div>
  );
};

/** Barra para escribir (vacía). */
export const Composer: React.FC<{ placeholder?: string }> = ({
  placeholder = "Escribe un mensaje",
}) => {
  const p = usePalette();
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 120,
        background: p.surface,
        borderTop: `2px solid ${alpha(brand.carbon, 0.06)}`,
        display: "flex",
        alignItems: "center",
        padding: "0 20px 14px",
        gap: 14,
      }}
    >
      <div
        style={{
          flex: 1,
          height: 70,
          borderRadius: 35,
          background: mix(p.bg, "#FFFFFF", 0.2),
          border: `2px solid ${alpha(brand.carbon, 0.08)}`,
          display: "flex",
          alignItems: "center",
          padding: "0 26px",
          fontFamily: fontFamily.text,
          fontWeight: 500,
          fontSize: 26,
          color: mix(brand.carbon, "#FFFFFF", 0.5),
        }}
      >
        {placeholder}
      </div>
      <SendButton size={70} />
    </div>
  );
};

export const SendButton: React.FC<{ size: number; pulse?: number }> = ({
  size,
  pulse = 0,
}) => {
  const p = usePalette();
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        background: p.success,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${1 + pulse * 0.12})`,
        boxShadow: `0 0 0 ${pulse * 16}px ${alpha(p.success ?? "#1F8F5C", 0.22 * pulse)}`,
      }}
    >
      <svg width={size * 0.46} height={size * 0.46} viewBox="0 0 24 24">
        <path d="M3 11.5 L21 3 L14 21 L11.5 13 Z" fill={brand.blanco} />
      </svg>
    </div>
  );
};

/** Doble marca de «enviado». */
export const Ticks: React.FC<{ color: string }> = ({ color }) => (
  <svg width={30} height={16} viewBox="0 0 30 16">
    <path
      d="M2 9 L6 13 L15 3 M12 11 L14 13 L23 3"
      fill="none"
      stroke={color}
      strokeWidth={2.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Toque del dedo: punto + onda. */
export const Tap: React.FC<{ x: number; y: number; at: number }> = ({
  x,
  y,
  at,
}) => {
  const frame = useCurrentFrame();
  if (frame < at - 8 || frame > at + 18) return null;
  const press = interpolate(frame, [at - 8, at, at + 10], [0, 1, 0], clamp);
  const ring = prog(frame, at, 16);
  return (
    <div style={{ position: "absolute", left: x, top: y }}>
      <div
        style={{
          position: "absolute",
          left: -34,
          top: -34,
          width: 68,
          height: 68,
          borderRadius: 34,
          background: alpha(brand.carbon, 0.28 * press),
          transform: `scale(${0.7 + press * 0.3})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -60,
          top: -60,
          width: 120,
          height: 120,
          borderRadius: 60,
          border: `4px solid ${alpha(brand.carbon, 0.35 * (1 - ring))}`,
          transform: `scale(${0.4 + ring * 0.8})`,
          opacity: frame >= at ? 1 : 0,
        }}
      />
    </div>
  );
};

// ----------------------------------------------------------------------------- ilustraciones de trabajos
/** «Fotos» ilustradas de trabajos de carpintería del negocio ficticio (no son fotos reales ni de clientes). */
export type WorkKind = "cocina" | "closet" | "escritorio";
const WOOD = "#C9925B";
const WOOD_DARK = "#9C6B3E";
const WALL: Record<WorkKind, string> = {
  cocina: "#E9EEF0",
  closet: "#F1E9E1",
  escritorio: "#E7ECE4",
};

export const WorkPhoto: React.FC<{
  kind: WorkKind;
  w: number;
  h: number;
  radius?: number;
}> = ({ kind, w, h, radius = 18 }) => (
  <svg
    width={w}
    height={h}
    viewBox="0 0 300 220"
    preserveAspectRatio="xMidYMid slice"
    style={{ display: "block", borderRadius: radius }}
  >
    <rect width={300} height={220} fill={WALL[kind]} />
    <rect y={176} width={300} height={44} fill="#D9CDBE" />
    {kind === "cocina" ? (
      <g>
        {/* alacenas altas */}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect
              x={34 + i * 78}
              y={26}
              width={72}
              height={56}
              rx={4}
              fill={WOOD}
            />
            <rect
              x={64 + i * 78}
              y={66}
              width={12}
              height={4}
              rx={2}
              fill={WOOD_DARK}
            />
          </g>
        ))}
        {/* mesón y muebles bajos */}
        <rect x={26} y={116} width={248} height={10} rx={3} fill="#F7F4EE" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect
              x={34 + i * 78}
              y={128}
              width={72}
              height={48}
              rx={4}
              fill={WOOD}
            />
            <rect
              x={64 + i * 78}
              y={136}
              width={12}
              height={4}
              rx={2}
              fill={WOOD_DARK}
            />
          </g>
        ))}
        <rect x={130} y={100} width={40} height={16} rx={3} fill="#B8C3C8" />
        <circle cx={226} cy={104} r={11} fill="#8FB59B" />
      </g>
    ) : kind === "closet" ? (
      <g>
        <rect x={50} y={22} width={200} height={154} rx={6} fill={WOOD} />
        <rect x={58} y={30} width={88} height={138} rx={4} fill="#D7A877" />
        <rect x={154} y={30} width={88} height={138} rx={4} fill="#D7A877" />
        <rect x={138} y={86} width={4} height={26} rx={2} fill={WOOD_DARK} />
        <rect x={158} y={86} width={4} height={26} rx={2} fill={WOOD_DARK} />
        <circle cx={262} cy={60} r={12} fill="#E6C27A" opacity={0.8} />
      </g>
    ) : (
      <g>
        <rect x={40} y={34} width={220} height={8} rx={2} fill={WOOD} />
        <rect x={40} y={74} width={220} height={8} rx={2} fill={WOOD} />
        <rect x={70} y={18} width={14} height={16} rx={2} fill="#8FB59B" />
        <rect x={200} y={58} width={34} height={16} rx={2} fill="#B9A3D9" />
        <rect x={50} y={120} width={200} height={12} rx={3} fill={WOOD} />
        <rect x={58} y={132} width={10} height={44} fill={WOOD_DARK} />
        <rect x={232} y={132} width={10} height={44} fill={WOOD_DARK} />
        <rect x={180} y={132} width={52} height={34} rx={3} fill={WOOD} />
        <rect x={110} y={92} width={60} height={28} rx={3} fill="#3B3D46" />
      </g>
    )}
  </svg>
);
