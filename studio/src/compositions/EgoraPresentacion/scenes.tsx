/**
 * Escenas del reel «Tu próximo cliente ya te escribió». Todas usan frames ABSOLUTOS de la composición y los
 * tiempos (`Beats`) que salen del manifiesto de voz: si cambia la toma, la imagen se reajusta sola.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { LogoSvg } from "../../brand";
import { alpha, brand, fontFamily, mix, usePalette } from "../../theme";
import {
  ChatHeader,
  clamp,
  Composer,
  easeInOut,
  easeOut,
  Phone,
  popIn,
  prog,
  SCREEN,
  SendButton,
  StatusBar,
  Tap,
  Ticks,
  typed,
  WorkPhoto,
  type WorkKind,
} from "./ui";

export type Beats = {
  foto: number;
  interrog: number;
  q: [number, number, number];
  ahora: number;
  vio: number;
  escribe: number;
  rows: [number, number, number];
  imaginaEnd: number;
  somos: number;
  egora: number;
  web: number;
  apps: number;
  sistemas: number;
  facil: number;
  manejar: number;
  cierre: number;
  cierreWords: { text: string; at: number }[];
  cierreEnd: number;
};

/** Momentos derivados (frames absolutos). */
export const derive = (b: Beats) => {
  const morph = b.ahora - 4;
  const tap = b.escribe - 2;
  const switchAt = tap + 6;
  const send = b.imaginaEnd + 10;
  return {
    morph,
    valuesAt: morph + 24,
    tap,
    switchAt,
    send,
    dStart: b.somos - 10,
    appSwap: b.apps - 4,
    closeAt: b.cierre - 10,
    lampOn: b.interrog - 4,
    lampOff: b.ahora - 6,
  };
};

const SUBTLE = mix(brand.carbon, "#FFFFFF", 0.45);
const ui = (size: number, weight = 600, color: string = brand.carbon) => ({
  fontFamily: fontFamily.text,
  fontWeight: weight,
  fontSize: size,
  color,
});

// ----------------------------------------------------------------------------- fondo y lámpara
export const Backdrop: React.FC = () => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 70) * 30;
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${p.bg} 0%, ${p.bgEnd} 100%)`,
      }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(42% 26% at ${18 + drift / 20}% 22%, ${alpha(p.warm, 0.32)} 0%, transparent 100%), radial-gradient(46% 30% at 92% ${78 + drift / 30}%, ${alpha("#8585D9", 0.24)} 0%, transparent 100%)`,
        }}
      />
      <svg
        width={1080}
        height={1920}
        style={{ position: "absolute", opacity: 0.55 }}
      >
        {Array.from({ length: 12 }, (_, i) =>
          Array.from({ length: 22 }, (_, j) => (
            <circle
              key={`${i}-${j}`}
              cx={45 + i * 90}
              cy={45 + j * 90}
              r={2.6}
              fill={p.dots}
            />
          )),
        )}
      </svg>
    </AbsoluteFill>
  );
};

/** Gag del «interrogatorio»: baja una lámpara, todo se oscurece salvo el cono de luz sobre el celular. */
export const InterrogationLamp: React.FC<{ on: number; off: number }> = ({
  on,
  off,
}) => {
  const frame = useCurrentFrame();
  if (frame < on - 2 || frame > off + 12) return null;
  const drop = prog(frame, on - 2, 10, easeOut);
  const light =
    interpolate(frame, [on + 6, on + 8, on + 10, on + 12], [0, 1, 0.55, 1], clamp) *
    interpolate(frame, [off, off + 6], [1, 0], clamp);
  const lift = prog(frame, off + 4, 8, (t) => t * t);
  const swing =
    Math.sin((frame - on) / 7) * 5 * Math.exp(-(frame - on) / 60);
  const cx = 520;
  const len = 150 * drop - 200 * lift;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <mask id="cono">
            <rect width={1080} height={1920} fill="white" />
            <g transform={`rotate(${swing} ${cx} 0)`}>
              <polygon
                points={`${cx - 58},${len + 70} ${cx + 58},${len + 70} ${cx + 420},1480 ${cx - 420},1480`}
                fill="black"
                filter="url(#blur)"
              />
            </g>
          </mask>
          <filter id="blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={26} />
          </filter>
          <linearGradient id="haz" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFE6B8" stopOpacity={0.55} />
            <stop offset="1" stopColor="#FFE6B8" stopOpacity={0} />
          </linearGradient>
        </defs>
        <rect
          width={1080}
          height={1920}
          fill={brand.carbon}
          opacity={0.42 * light}
          mask="url(#cono)"
        />
        <g transform={`rotate(${swing} ${cx} 0)`}>
          <polygon
            points={`${cx - 58},${len + 70} ${cx + 58},${len + 70} ${cx + 380},1420 ${cx - 380},1420`}
            fill="url(#haz)"
            opacity={0.55 * light}
            filter="url(#blur)"
          />
          <line
            x1={cx}
            y1={-10}
            x2={cx}
            y2={len}
            stroke={brand.carbon}
            strokeWidth={6}
          />
          <path
            d={`M${cx - 26} ${len} L${cx + 26} ${len} L${cx + 70} ${len + 72} L${cx - 70} ${len + 72} Z`}
            fill={brand.carbon}
          />
          <ellipse
            cx={cx}
            cy={len + 72}
            rx={52}
            ry={12}
            fill="#FFE6B8"
            opacity={light}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------- pantalla A/B: chat → formulario web
const QUESTIONS = ["¿Qué necesitas?", "¿En qué sector?", "¿Para cuándo?"];
const VALUES = ["Cocina a medida", "El Vergel", "Marzo"];
const FIELD_TOP = [548, 664, 780];
const Q_TOP = [626, 714, 802];
const qWidth = (t: string) => Math.round(t.length * 16.6 + 56);

const Bubble: React.FC<{
  left?: number;
  right?: number;
  top: number;
  width?: number;
  s: number;
  out?: boolean;
  children: React.ReactNode;
}> = ({ left, right, top, width, s, out = false, children }) => {
  const p = usePalette();
  return (
    <div
      style={{
        position: "absolute",
        left,
        right,
        top,
        width,
        padding: 12,
        borderRadius: 26,
        borderTopLeftRadius: out ? 26 : 8,
        borderTopRightRadius: out ? 8 : 26,
        background: out ? p.accent : p.surface,
        boxShadow: `0 6px 18px ${alpha(brand.carbon, 0.08)}`,
        transform: `scale(${s})`,
        transformOrigin: out ? "100% 0" : "0 0",
        opacity: Math.min(1, s * 2),
      }}
    >
      {children}
    </div>
  );
};

const TypingDots: React.FC<{ at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const s = popIn(frame, at);
  return (
    <Bubble left={22} top={892} s={s}>
      <div style={{ display: "flex", gap: 10, padding: "10px 14px" }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              background: SUBTLE,
              transform: `translateY(${Math.sin((frame - i * 4) / 3.5) * 5}px)`,
            }}
          />
        ))}
      </div>
    </Bubble>
  );
};

const ChatA: React.FC<{ b: Beats; o: number }> = ({ b, o }) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const photo = popIn(frame, 3);
  const msg = popIn(frame, 10);
  const fotoPulse = interpolate(
    frame,
    [b.foto - 2, b.foto + 4, b.foto + 12],
    [0, 1, 0],
    clamp,
  );
  const typing =
    (frame > b.q[0] + 8 && frame < b.q[1] - 4) ||
    (frame > b.q[1] + 8 && frame < b.q[2] - 4) ||
    frame > b.q[2] + 8;
  return (
    <AbsoluteFill style={{ background: mix(p.bg, "#FFFFFF", 0.35), opacity: o }}>
      <ChatHeader
        initials="CN"
        name="Cliente nuevo"
        sub={typing ? "escribiendo…" : "en línea"}
        avatarBg={p.accentSoft}
      />
      <Bubble left={22} top={184} s={photo}>
        <div style={{ transform: `scale(${1 + fotoPulse * 0.04})` }}>
          <WorkPhoto kind="cocina" w={360} h={262} radius={18} />
        </div>
      </Bubble>
      <Bubble left={22} top={486} width={430} s={msg}>
        <div style={{ ...ui(29, 600), padding: "4px 10px", lineHeight: 1.3 }}>
          Hola, ¿cuánto me costaría un trabajo así?
        </div>
      </Bubble>
      {frame > b.q[2] + 12 ? <TypingDots at={b.q[2] + 12} /> : null}
      <Composer />
    </AbsoluteFill>
  );
};

const WebChrome: React.FC<{ b: Beats; o: number; pressAt: number }> = ({
  b,
  o,
  pressAt,
}) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const press = interpolate(
    frame,
    [pressAt - 4, pressAt, pressAt + 6],
    [1, 0.95, 1],
    clamp,
  );
  const kinds: WorkKind[] = ["cocina", "closet", "escritorio"];
  return (
    <AbsoluteFill style={{ background: p.surface, opacity: o }}>
      <StatusBar time="10:01" />
      <div
        style={{
          position: "absolute",
          top: 62,
          left: 24,
          right: 24,
          height: 56,
          borderRadius: 28,
          background: mix(p.bg, "#FFFFFF", 0.2),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          ...ui(24, 600, SUBTLE),
        }}
      >
        <svg width={16} height={20} viewBox="0 0 16 20">
          <rect x={1} y={8} width={14} height={11} rx={3} fill={SUBTLE} />
          <path
            d="M4 8 V5 a4 4 0 0 1 8 0 V8"
            fill="none"
            stroke={SUBTLE}
            strokeWidth={2.4}
          />
        </svg>
        nogal.demo
      </div>
      <div
        style={{
          position: "absolute",
          top: 140,
          left: 26,
          display: "flex",
          alignItems: "baseline",
          gap: 14,
        }}
      >
        <span
          style={{
            fontFamily: fontFamily.display,
            fontWeight: 800,
            fontSize: 46,
            color: "#7A4E31",
            letterSpacing: "-0.02em",
          }}
        >
          Nogal
        </span>
        <span style={ui(25, 600, SUBTLE)}>Muebles a medida</span>
      </div>
      <div style={{ position: "absolute", top: 214, left: 26, ...ui(26, 700) }}>
        Nuestros trabajos
      </div>
      {kinds.map((k, i) => {
        const s = popIn(frame, b.vio - 6 + i * 4);
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              top: 258,
              left: 26 + i * 176,
              transform: `scale(${s})`,
              opacity: Math.min(1, s * 2),
              borderRadius: 16,
              boxShadow: `0 6px 16px ${alpha(brand.carbon, 0.12)}`,
            }}
          >
            <WorkPhoto kind={k} w={164} h={190} radius={16} />
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          top: 486,
          left: 26,
          fontFamily: fontFamily.display,
          fontWeight: 700,
          fontSize: 32,
          color: p.text,
        }}
      >
        Solicita tu cotización
      </div>
      <div
        style={{
          position: "absolute",
          top: 910,
          left: 26,
          right: 26,
          height: 96,
          borderRadius: 48,
          background: p.accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: fontFamily.display,
          fontWeight: 700,
          fontSize: 33,
          color: p.onAccent,
          transform: `scale(${press})`,
          boxShadow: `0 10px 24px ${alpha(p.accent, 0.35)}`,
        }}
      >
        Solicitar cotización
      </div>
    </AbsoluteFill>
  );
};

/** Las preguntas del dueño: burbujas que se transforman en los campos del formulario. */
const QuestionFields: React.FC<{ b: Beats; morph: number; valuesAt: number }> = ({
  b,
  morph,
  valuesAt,
}) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  return (
    <>
      {QUESTIONS.map((q, i) => {
        const s = popIn(frame, b.q[i] - 3);
        if (s <= 0) return null;
        const m = prog(frame, morph + i * 3, 22, easeInOut);
        const bw = qWidth(q);
        const from = { left: SCREEN.w - 22 - bw, top: Q_TOP[i], w: bw, h: 76 };
        const to = { left: 26, top: FIELD_TOP[i], w: SCREEN.w - 52, h: 104 };
        const lerp = (a: number, c: number) => a + (c - a) * m;
        const value = typed(VALUES[i], frame, valuesAt + i * 9, 30);
        const filled = value.length === VALUES[i].length;
        return (
          <div
            key={q}
            style={{
              position: "absolute",
              left: lerp(from.left, to.left),
              top: lerp(from.top, to.top),
              width: lerp(from.w, to.w),
              height: lerp(from.h, to.h),
              borderRadius: lerp(26, 18),
              borderTopRightRadius: lerp(8, 18),
              background: mix(p.accent, "#FFFFFF", m),
              border: `2px solid ${alpha(filled ? (p.success ?? p.accent) : brand.carbon, 0.16 * m + (filled ? 0.5 : 0))}`,
              boxShadow: `0 6px 18px ${alpha(brand.carbon, 0.08 * (1 - m))}`,
              transform: `scale(${s})`,
              transformOrigin: "100% 0",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: lerp(24, 24),
                top: lerp(19, 12),
                fontFamily: fontFamily.text,
                fontWeight: 600,
                fontSize: lerp(30, 23),
                color: mix(p.onAccent, SUBTLE, m),
                whiteSpace: "nowrap",
              }}
            >
              {q}
            </div>
            {frame >= valuesAt + i * 9 ? (
              <div
                style={{
                  position: "absolute",
                  left: 24,
                  top: 46,
                  ...ui(31, 700),
                  whiteSpace: "nowrap",
                }}
              >
                {value}
                {!filled ? (
                  <span
                    style={{
                      display: "inline-block",
                      width: 3,
                      height: 32,
                      marginLeft: 3,
                      background: p.accent,
                      verticalAlign: "middle",
                    }}
                  />
                ) : null}
              </div>
            ) : null}
            {filled ? (
              <svg
                width={30}
                height={30}
                viewBox="0 0 30 30"
                style={{ position: "absolute", right: 20, top: 37 }}
              >
                <circle cx={15} cy={15} r={14} fill={p.success} />
                <path
                  d="M9 15 l4 4 l8 -9"
                  fill="none"
                  stroke="#FFF"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : null}
          </div>
        );
      })}
    </>
  );
};

// ----------------------------------------------------------------------------- pantalla C: chat con el negocio
const REQUEST_ROWS: [string, string][] = [
  ["Trabajo", "Cocina a medida"],
  ["Sector", "El Vergel"],
  ["Para", "Marzo"],
];

const ChatBusiness: React.FC<{ b: Beats; switchAt: number; send: number }> = ({
  b,
  switchAt,
  send,
}) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const sent = prog(frame, send + 2, 16, easeInOut);
  const cardW = SCREEN.w - 104;
  const cardH = 330;
  const card = {
    left: 18 + (SCREEN.w - 22 - cardW - 18) * sent,
    top: SCREEN.h - 22 - cardH + (236 - (SCREEN.h - 22 - cardH)) * sent,
  };
  const ready = popIn(frame, switchAt + 14) * (1 - sent);
  const pulse =
    frame > b.rows[2] + 10 && frame < send
      ? 0.5 + 0.5 * Math.sin((frame - b.rows[2]) / 3)
      : 0;
  return (
    <AbsoluteFill style={{ background: mix(p.bg, "#FFFFFF", 0.35) }}>
      <ChatHeader
        initials="N"
        name="Nogal Muebles"
        sub="en línea"
        avatarBg={mix(p.warm, "#FFFFFF", 0.3)}
      />
      <div
        style={{
          position: "absolute",
          top: 178,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            ...ui(23, 600, SUBTLE),
            background: alpha(brand.carbon, 0.06),
            borderRadius: 14,
            padding: "6px 16px",
          }}
        >
          Abriste este chat desde nogal.demo
        </span>
      </div>
      <Composer />
      {/* El mensaje listo: ocupa el cuadro de texto y, al enviarse, sube como burbuja. */}
      <div
        style={{
          position: "absolute",
          left: card.left,
          top: card.top,
          width: cardW,
          height: cardH,
          borderRadius: 26,
          borderTopRightRadius: interpolate(sent, [0, 1], [26, 8]),
          background: mix("#FFFFFF", p.accentSoft, sent),
          border: `2px solid ${alpha(p.accent, 0.35 * (1 - sent))}`,
          boxShadow: `0 10px 26px ${alpha(brand.carbon, 0.1)}`,
          padding: "22px 24px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <span
          style={{
            fontFamily: fontFamily.display,
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: "0.08em",
            color: p.accentText,
          }}
        >
          SOLICITUD DE PRESUPUESTO
        </span>
        <span style={ui(28, 500)}>Hola, quiero cotizar:</span>
        {REQUEST_ROWS.map(([k, v], i) => {
          const hl = interpolate(
            frame,
            [b.rows[i] - 3, b.rows[i] + 3, b.rows[i] + 26, b.rows[i] + 36],
            [0, 1, 1, 0.35],
            clamp,
          );
          return (
            <div
              key={k}
              style={{
                display: "flex",
                gap: 10,
                alignItems: "center",
                padding: "6px 12px",
                borderRadius: 12,
                background: alpha("#8585D9", 0.2 * hl),
                borderLeft: `6px solid ${alpha(p.accent, hl)}`,
              }}
            >
              <span style={{ ...ui(27, 500, SUBTLE), whiteSpace: "nowrap" }}>{k}:</span>
              <span style={{ ...ui(28, 700), whiteSpace: "nowrap" }}>{v}</span>
            </div>
          );
        })}
        <div
          style={{
            position: "absolute",
            right: 18,
            bottom: 12,
            display: "flex",
            gap: 6,
            alignItems: "center",
            opacity: sent,
            ...ui(20, 600, SUBTLE),
          }}
        >
          10:02 <Ticks color={p.info ?? p.accent} />
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 12,
          bottom: 30,
          opacity: 1 - sent,
        }}
      >
        <SendButton size={74} pulse={pulse} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 18,
          top: SCREEN.h - 22 - cardH - 60,
          transform: `scale(${ready})`,
          transformOrigin: "0 100%",
          opacity: Math.min(1, ready * 2),
          ...ui(24, 700, p.success),
          background: alpha(p.success ?? "#1F8F5C", 0.12),
          borderRadius: 16,
          padding: "6px 16px",
        }}
      >
        Mensaje listo para enviar
      </div>
      <Tap x={SCREEN.w - 49} y={SCREEN.h - 67} at={send} />
    </AbsoluteFill>
  );
};

// ----------------------------------------------------------------------------- pantalla de app (escena D)
const AppScreen: React.FC<{ o: number }> = ({ o }) => {
  const p = usePalette();
  return (
    <AbsoluteFill style={{ background: mix(p.bg, "#FFFFFF", 0.3), opacity: o }}>
      <StatusBar time="10:05" />
      <div
        style={{
          position: "absolute",
          top: 90,
          left: 40,
          fontFamily: fontFamily.display,
          fontWeight: 800,
          fontSize: 64,
          color: "#7A4E31",
        }}
      >
        Nogal
      </div>
      <div
        style={{
          position: "absolute",
          top: 210,
          left: 34,
          right: 34,
          borderRadius: 36,
          background: p.surface,
          padding: 34,
          boxShadow: `0 10px 30px ${alpha(brand.carbon, 0.1)}`,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <span style={ui(36, 600, SUBTLE)}>Tu pedido</span>
        <span
          style={{
            fontFamily: fontFamily.display,
            fontWeight: 700,
            fontSize: 50,
            color: p.text,
          }}
        >
          Cocina a medida
        </span>
        <div
          style={{
            height: 26,
            borderRadius: 13,
            background: alpha(brand.carbon, 0.08),
          }}
        >
          <div
            style={{
              width: "60%",
              height: "100%",
              borderRadius: 13,
              background: p.success,
            }}
          />
        </div>
        <span style={ui(36, 700, p.success)}>En producción · 60 %</span>
      </div>
      <div style={{ position: "absolute", top: 620, left: 34 }}>
        <WorkPhoto kind="cocina" w={SCREEN.w - 68} h={300} radius={30} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 34,
          right: 34,
          bottom: 50,
          height: 110,
          borderRadius: 55,
          background: p.accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: fontFamily.display,
          fontWeight: 700,
          fontSize: 42,
          color: p.onAccent,
        }}
      >
        Ver avances
      </div>
    </AbsoluteFill>
  );
};

/** El celular de principio a fin: chat → formulario web → chat con la solicitud → app (escena D). */
export const PhoneStory: React.FC<{ b: Beats }> = ({ b }) => {
  const frame = useCurrentFrame();
  const t = derive(b);
  const chatOut = prog(frame, t.morph, 14);
  const webIn = prog(frame, t.morph + 6, 14);
  const sw = prog(frame, t.switchAt, 12, easeInOut);
  const d = prog(frame, t.dStart, 26, easeInOut);
  const app = prog(frame, t.appSwap, 10);
  const out = prog(frame, t.closeAt, 10);
  const x = 520 + (800 - 520) * d;
  const y = 300 + (602 - 300) * d + out * 60;
  const scale = 0.95 - 0.51 * d;
  return (
    <div style={{ opacity: 1 - out }}>
      <Phone x={x} y={y} scale={scale}>
        {sw < 1 ? (
          <AbsoluteFill style={{ transform: `translateX(${-sw * 0.35 * SCREEN.w}px)` }}>
            {chatOut < 1 ? <ChatA b={b} o={1 - chatOut} /> : null}
            {webIn > 0 ? (
              <WebChrome b={b} o={webIn} pressAt={t.tap} />
            ) : null}
            <QuestionFields b={b} morph={t.morph} valuesAt={t.valuesAt} />
            <Tap x={SCREEN.w / 2 + 80} y={958} at={t.tap} />
            <AbsoluteFill
              style={{ background: brand.carbon, opacity: sw * 0.3 }}
            />
          </AbsoluteFill>
        ) : null}
        {sw > 0 ? (
          <AbsoluteFill
            style={{ transform: `translateX(${(1 - sw) * SCREEN.w}px)` }}
          >
            <ChatBusiness b={b} switchAt={t.switchAt} send={t.send} />
          </AbsoluteFill>
        ) : null}
        {app > 0 ? <AppScreen o={app} /> : null}
      </Phone>
    </div>
  );
};

/** Etiqueta «DEMO · negocio ficticio» (identifica la demostración, CLAUDE.md §6). */
export const DemoTag: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [from, from + 10, to - 8, to], [0, 1, 1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        top: 254,
        left: 0,
        width: 1040,
        display: "flex",
        justifyContent: "center",
        opacity: o,
      }}
    >
      <span
        style={{
          ...ui(24, 700, mix(brand.carbon, "#FFFFFF", 0.35)),
          letterSpacing: "0.12em",
        }}
      >
        DEMO · NEGOCIO FICTICIO
      </span>
    </div>
  );
};

// ----------------------------------------------------------------------------- escena D: web, app y sistema
const Card: React.FC<{
  left: number;
  top: number;
  w: number;
  h: number;
  at: number;
  out: number;
  children: React.ReactNode;
}> = ({ left, top, w, h, at, out, children }) => {
  const frame = useCurrentFrame();
  const s = popIn(frame, at, 14);
  if (s <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: w,
        height: h,
        borderRadius: 30,
        background: brand.blanco,
        overflow: "hidden",
        boxShadow: `0 30px 70px ${alpha(brand.carbon, 0.18)}, 0 6px 16px ${alpha(brand.carbon, 0.1)}`,
        transform: `translateY(${(1 - s) * 40 + out * 60}px) scale(${0.9 + 0.1 * s})`,
        opacity: Math.min(1, s * 2) * (1 - out),
      }}
    >
      {children}
    </div>
  );
};

const Label: React.FC<{ x: number; y: number; at: number; text: string; out: number }> = ({
  x,
  y,
  at,
  text,
  out,
}) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const s = popIn(frame, at + 4, 12);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `scale(${s})`,
        opacity: Math.min(1, s * 2) * (1 - out),
        background: p.chip,
        color: p.onChip,
        fontFamily: fontFamily.display,
        fontWeight: 700,
        fontSize: 30,
        borderRadius: 999,
        padding: "10px 26px",
        boxShadow: `0 8px 20px ${alpha(brand.carbon, 0.2)}`,
      }}
    >
      {text}
    </div>
  );
};

export const ThreeScreens: React.FC<{ b: Beats }> = ({ b }) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const t = derive(b);
  if (frame < t.dStart || frame > t.closeAt + 12) return null;
  const out = prog(frame, t.closeAt, 10);
  const logo = prog(frame, b.egora - 6, 18);
  const arrive = b.facil + 14;
  const newRow = popIn(frame, arrive, 12);
  const packet = prog(frame, b.facil - 2, 16, easeInOut);
  const bars = prog(frame, b.manejar - 4, 20);
  const count = frame >= arrive ? 13 : 12;
  const kinds: WorkKind[] = ["cocina", "closet", "escritorio"];
  const rows = [
    ["Clóset · Totoracocha", "En curso", p.info],
    ["Escritorio · Centro", "Entregado", SUBTLE],
  ] as const;
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 0,
          width: 1012,
          display: "flex",
          justifyContent: "center",
          opacity: logo * (1 - out),
          transform: `translateY(${(1 - logo) * 24}px)`,
        }}
      >
        <LogoSvg layout="horizontal" variant="claro" width={440} />
      </div>
      {/* WEB */}
      <Card left={72} top={474} w={566} h={384} at={b.web - 6} out={out}>
        <div
          style={{
            height: 46,
            background: mix(p.bg, "#FFFFFF", 0.1),
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "0 18px",
          }}
        >
          {["#F08F83", "#F3C65D", "#8FC9A0"].map((c) => (
            <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />
          ))}
          <div
            style={{
              marginLeft: 16,
              flex: 1,
              height: 28,
              borderRadius: 14,
              background: brand.blanco,
              ...ui(18, 600, SUBTLE),
              display: "flex",
              alignItems: "center",
              padding: "0 14px",
            }}
          >
            nogal.demo
          </div>
        </div>
        <div style={{ padding: "18px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
            <span style={{ fontFamily: fontFamily.display, fontWeight: 800, fontSize: 40, color: "#7A4E31" }}>
              Nogal
            </span>
            <span style={ui(22, 600, SUBTLE)}>Muebles a medida</span>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            {kinds.map((k) => (
              <WorkPhoto key={k} kind={k} w={164} h={132} radius={14} />
            ))}
          </div>
          <div
            style={{
              alignSelf: "flex-start",
              background: p.accent,
              color: p.onAccent,
              borderRadius: 999,
              padding: "12px 28px",
              fontFamily: fontFamily.display,
              fontWeight: 700,
              fontSize: 24,
            }}
          >
            Solicitar cotización
          </div>
        </div>
      </Card>
      <Label x={72 + 566 - 120} y={474 - 26} at={b.web} text="Web" out={out} />
      {/* SISTEMA */}
      <Card left={72} top={900} w={566} h={446} at={b.sistemas - 6} out={out}>
        <div style={{ display: "flex", height: "100%" }}>
          <div
            style={{
              width: 74,
              background: brand.carbon,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 22,
              paddingTop: 26,
            }}
          >
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  background: i === 1 ? "#8585D9" : alpha(brand.blanco, 0.25),
                }}
              />
            ))}
          </div>
          <div style={{ flex: 1, padding: "22px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: fontFamily.display, fontWeight: 700, fontSize: 30, color: p.text }}>
                Solicitudes
              </span>
              <svg width={130} height={50} viewBox="0 0 130 50">
                {[18, 26, 22, 34, 30, 44].map((h, i) => (
                  <rect
                    key={i}
                    x={i * 22}
                    y={50 - h * (0.35 + 0.65 * bars)}
                    width={14}
                    height={h * (0.35 + 0.65 * bars)}
                    rx={3}
                    fill={i === 5 ? p.accent : alpha("#8585D9", 0.4)}
                  />
                ))}
              </svg>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              {[
                ["Nuevas", String(count)],
                ["En curso", "5"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  style={{
                    flex: 1,
                    borderRadius: 16,
                    background: mix(p.bg, "#FFFFFF", 0.2),
                    padding: "10px 16px",
                  }}
                >
                  <div style={ui(20, 600, SUBTLE)}>{k}</div>
                  <div style={{ fontFamily: fontFamily.display, fontWeight: 800, fontSize: 38, color: p.text }}>
                    {v}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 8 }}>
              <div
                style={{
                  height: 54 * newRow,
                  overflow: "hidden",
                  opacity: Math.min(1, newRow * 2),
                }}
              >
                <Row text="Cocina a medida · El Vergel" tag="Nueva" color={p.success ?? p.accent} strong />
              </div>
              {rows.map(([txt, tag, c]) => (
                <Row key={txt} text={txt} tag={tag} color={c ?? SUBTLE} />
              ))}
            </div>
          </div>
        </div>
      </Card>
      <Label x={72 + 566 - 160} y={900 - 26} at={b.sistemas} text="Sistema" out={out} />
      <Label x={672} y={566} at={b.apps} text="App" out={out} />
      {/* La solicitud viaja del celular al panel. */}
      {packet > 0 && packet < 1 ? (
        <div
          style={{
            position: "absolute",
            left: 690 + (330 - 690) * packet,
            top: 900 + (1130 - 900) * packet - Math.sin(packet * Math.PI) * 120,
            width: 54,
            height: 40,
            borderRadius: 10,
            background: p.accent,
            boxShadow: `0 8px 20px ${alpha(p.accent, 0.45)}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width={30} height={20} viewBox="0 0 30 20">
            <path d="M2 2 H28 V18 H2 Z M2 2 L15 11 L28 2" fill="none" stroke="#FFF" strokeWidth={2.6} strokeLinejoin="round" />
          </svg>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Row: React.FC<{ text: string; tag: string; color: string; strong?: boolean }> = ({
  text,
  tag,
  color,
  strong = false,
}) => (
  <div
    style={{
      height: 48,
      borderRadius: 12,
      background: strong ? alpha(color, 0.1) : "transparent",
      border: `2px solid ${alpha(brand.carbon, 0.06)}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 14px",
    }}
  >
    <span style={ui(21, strong ? 700 : 600)}>{text}</span>
    <span
      style={{
        ...ui(18, 700, color),
        background: alpha(color, 0.14),
        borderRadius: 999,
        padding: "3px 12px",
      }}
    >
      {tag}
    </span>
  </div>
);

// ----------------------------------------------------------------------------- escena E: cierre
export const Closing: React.FC<{ b: Beats }> = ({ b }) => {
  const frame = useCurrentFrame();
  const t = derive(b);
  if (frame < t.closeAt) return null;
  const r = prog(frame, t.closeAt, 18, easeInOut) * 1400;
  const logo = prog(frame, t.closeAt + 8, 20);
  const handle = prog(frame, b.cierreEnd - 4, 14);
  return (
    <AbsoluteFill
      style={{
        background: brand.blanco,
        clipPath: `circle(${r}px at 506px 960px)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 640,
          left: 0,
          width: 1012,
          display: "flex",
          justifyContent: "center",
          opacity: logo,
          transform: `translateY(${(1 - logo) * 30}px)`,
        }}
      >
        <LogoSvg layout="horizontal" variant="claro" width={620} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 900,
          left: 110,
          width: 792,
          textAlign: "center",
          fontFamily: fontFamily.display,
          fontWeight: 700,
          fontSize: 70,
          lineHeight: 1.14,
          letterSpacing: "-0.02em",
          color: brand.carbon,
        }}
      >
        {b.cierreWords.map((w, i) => {
          const o = prog(frame, w.at - 3, 8);
          const accent = /mejorar/i.test(w.text);
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                marginRight: "0.26em",
                opacity: o,
                transform: `translateY(${(1 - o) * 18}px)`,
                color: accent ? "#5145A9" : brand.carbon,
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          top: 1150,
          left: 0,
          width: 1012,
          textAlign: "center",
          fontFamily: fontFamily.text,
          fontWeight: 600,
          fontSize: 42,
          color: brand.carbon,
          opacity: handle,
        }}
      >
        @egora.tech
      </div>
    </AbsoluteFill>
  );
};
