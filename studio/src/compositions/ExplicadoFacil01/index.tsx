/**
 * Explicado fácil 01 — «¿Qué es una API?» (registro C · educativo · serie Explicado fácil).
 * La línea de tiempo NO está fijada a mano: sale del manifiesto de narración (npm run voice), así que la
 * voz puede cambiar de proveedor o de toma y las escenas se reajustan solas.
 */
import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  type CalculateMetadataFunction,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import { LogoSvg } from "../../brand";
import { SafeAreaGuide, SoundLayer, type SfxCue } from "../../components";
import { Captions } from "../../components/typography/Captions";
import {
  alpha,
  brand,
  creative,
  FPS,
  mix,
  PaletteProvider,
  seriesPalettes,
  usePalette,
} from "../../theme";
import { Bowl, HookScene } from "./HookScene";
import {
  AppCard,
  Chip,
  IconBag,
  IconCheck,
  IconSun,
  Kitchen,
  Phone,
  PhoneIcon,
  Server,
  Table,
  Tray,
  Wall,
} from "./illustrations";
import {
  narrationSchema,
  scenesFrom,
  TAIL,
  wordAt,
  type Narration,
  type SceneSlot,
} from "./narration";

export const explicadoFacil01Schema = z.object({
  showSafeArea: z.boolean(),
  showCaptions: z.boolean(),
  /** Manifiesto de voz en public/voice/ExplicadoFacil01/<voz>.json (cambiar de voz o proveedor = cambiar esto). */
  voiceManifest: z.string(),
  /** Música en public/ (null = sin música hasta elegir pista con licencia verificada). */
  musicSrc: z.string().nullable(),
  narration: narrationSchema.nullable(),
  /** Paleta de la serie (theme/series.tsx). La paleta corporativa no cambia: el cierre usa siempre la oficial. */
  palette: z.enum(["base", "A", "B", "C", "D", "E", "MA", "MB", "MC"]),
});
type Props = z.infer<typeof explicadoFacil01Schema>;

export const calculateExplicadoFacil01Metadata: CalculateMetadataFunction<
  Props
> = async ({ props }) => {
  const res = await fetch(
    staticFile(`voice/ExplicadoFacil01/${props.voiceManifest}.json`),
  );
  const narration = narrationSchema.parse(await res.json());
  return {
    durationInFrames: Math.ceil((narration.duration + TAIL) * FPS),
    props: { ...props, narration },
  };
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Pop con resorte amable (registro C: se permite un leve rebote). */
const usePop = (at: number, damping = 13) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: frame - at,
    fps,
    config: { damping, stiffness: 170, mass: 0.7 },
  });
};

export const Background: React.FC = () => {
  const p = usePalette();
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${p.bg} 0%, ${p.bgEnd} 100%)`,
      }}
    >
      {p.glows ? (
        <AbsoluteFill
          style={{
            background: `radial-gradient(60% 38% at 8% 30%, ${alpha(p.glows[0], 0.22)} 0%, transparent 100%), radial-gradient(55% 35% at 100% 88%, ${alpha(p.glows[1], 0.14)} 0%, transparent 100%)`,
          }}
        />
      ) : null}
      <svg
        width={1080}
        height={1920}
        style={{ position: "absolute", opacity: 0.5 }}
      >
        {Array.from({ length: 12 }, (_, i) =>
          Array.from({ length: 22 }, (_, j) => (
            <circle
              key={`${i}-${j}`}
              cx={45 + i * 90}
              cy={45 + j * 90}
              r={3}
              fill={p.dots}
            />
          )),
        )}
      </svg>
    </AbsoluteFill>
  );
};

/** Marco de serie (arriba, dentro de la zona segura). */
const SeriesTag: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const o = interpolate(
    frame,
    [from, from + 10, to - 6, to],
    [0, 1, 1, 0],
    clamp,
  );
  const y = interpolate(frame, [from, from + 12], [-30, 0], {
    ...clamp,
    easing: (t) => 1 - (1 - t) ** 3,
  });
  if (p.header === "title") {
    return (
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          opacity: o,
          transform: `translateY(${y}px)`,
        }}
      >
        <span
          style={{
            fontFamily: "Sora",
            fontWeight: 800,
            fontSize: 30,
            letterSpacing: "0.14em",
            background: p.chip,
            color: p.onChip,
            borderRadius: 999,
            padding: "8px 26px",
          }}
        >
          EXPLICADO FÁCIL
        </span>
        <span
          style={{
            fontFamily: "Sora",
            fontWeight: 800,
            fontSize: 66,
            letterSpacing: "-0.02em",
            color: p.text,
          }}
        >
          ¿Qué es una API?
        </span>
      </div>
    );
  }
  return (
    <div
      style={{
        position: "absolute",
        top: 270,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity: o,
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          background: p.chip,
          color: p.onChip,
          borderRadius: 999,
          padding: "14px 30px",
        }}
      >
        <span
          style={{
            fontFamily: "Sora",
            fontWeight: 700,
            fontSize: 28,
            letterSpacing: "0.16em",
          }}
        >
          EXPLICADO FÁCIL
        </span>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 5,
            background: p.accent,
          }}
        />
        <span
          style={{
            fontFamily: "Sora",
            fontWeight: 600,
            fontSize: 28,
            color: mix(p.onChip, p.accent, 0.5),
          }}
        >
          ¿Qué es una API?
        </span>
      </div>
    </div>
  );
};

/** Ejemplos cotidianos: el celular con apps que usan APIs (retoma el gancho). */
const Examples: React.FC<{
  tPagas: number;
  tClima: number;
  tCocina: number;
}> = ({ tPagas, tClima, tCocina }) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const c1 = usePop(tPagas - 4);
  const c2 = usePop(tClima - 4);
  const c3 = usePop(tClima + 12);
  const api = usePop(tCocina - 30, 10);
  const zoomOut = interpolate(frame, [0, 60], [1.08, 1], { ...clamp });
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g
          transform={`translate(540 900) scale(${zoomOut * 0.84}) translate(-540 -960)`}
        >
          <Phone x={540} y={960}>
            <AppCard
              y={-220}
              s={c1}
              tint={p.success ?? p.cool}
              icon={<IconCheck />}
              title="Pago aprobado"
              detail="•••• 4821"
            />
            <AppCard
              y={-30}
              s={c2}
              tint={p.info ?? p.accentSoft}
              icon={<IconSun />}
              title="Cuenca 18 °C"
              detail="Nublado"
            />
            <AppCard
              y={160}
              s={c3}
              tint={p.warm}
              icon={<IconBag />}
              title="Tu pedido"
              detail="Llega en 12 min"
            />
          </Phone>
        </g>
        <g
          transform={`translate(800 525) scale(${api * 0.62}) rotate(${8 + (1 - api) * -12})`}
          opacity={Math.min(1, api * 2)}
        >
          <rect
            x={-190}
            y={-96}
            width={380}
            height={192}
            rx={40}
            fill={p.accent}
            stroke={p.line}
            strokeWidth={8}
          />
          <text
            x={0}
            y={52}
            textAnchor="middle"
            fontFamily="Sora"
            fontWeight={800}
            fontSize={150}
            fill={p.onAccent}
          >
            API
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const FLOOR = 1180;
/** Los planos del restaurante se agrandan alrededor de su centro para llenar el cuadro vertical. */
const Room: React.FC = () => {
  const p = usePalette();
  return (
    <g stroke={p.rule} strokeWidth={6} strokeLinecap="round" fill="none">
      <line x1={60} y1={FLOOR} x2={1020} y2={FLOOR} />
      <line x1={60} y1={520} x2={1020} y2={520} />
      <line x1={250} y1={520} x2={250} y2={740} strokeWidth={4} />
      <path d="M196 772 a54 32 0 0 1 108 0 z" fill={p.accent} />
    </g>
  );
};
const STAGE = "translate(540 930) scale(1.18) translate(-540 -930)";

/** Restaurante: la imagen se arma al ritmo de la voz; la flecha anticipa, choca y rebota (gag). */
export type RestaurantTimes = { tTu: number; tCocina: number; tPero: number };
const Restaurant: React.FC<RestaurantTimes> = ({ tTu, tCocina, tPero }) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const inTable = usePop(tTu - 4);
  const inKitchen = usePop(tCocina - 4);
  const inWall = usePop(0, 16);
  // Transición desde el gancho: el bowl baja a la ventanilla de pase (se ve, pero no se alcanza).
  const land = interpolate(frame, [0, 16], [0, 1], {
    ...clamp,
    easing: (t) => 1 - (1 - t) ** 3,
  });
  const bx = 540;
  const by = 930 + (690 - 930) * land - Math.sin(land * Math.PI) * 40;
  const bs = 0.97 + (0.34 - 0.97) * land;
  // Flecha: anticipación (retrocede), arranque, choque, rebote.
  const hit = tPero + 16;
  const pull = interpolate(frame, [tPero, tPero + 6], [0, 1], {
    ...clamp,
    easing: (t) => 1 - (1 - t) ** 2,
  });
  const dash = interpolate(frame, [tPero + 6, hit], [0, 1], {
    ...clamp,
    easing: (t) => t * t * t,
  });
  const back = interpolate(frame, [hit, hit + 14], [0, 1], {
    ...clamp,
    easing: (t) => 1 - (1 - t) ** 2,
  });
  const arrowX = 380 - pull * 30 + dash * 140 - back * 80;
  const shake =
    frame > hit && frame < hit + 12
      ? Math.sin(frame * 3) * (hit + 12 - frame)
      : 0;
  const squash =
    frame > hit && frame < hit + 10
      ? 1 - 0.12 * Math.sin(((frame - hit) / 10) * Math.PI)
      : 1;
  const no = usePop(hit + 1, 9);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={STAGE}>
          <Room />
          <g opacity={inWall}>
            <Wall x={540} top={520} floor={FLOOR} shake={shake} />
          </g>
          <Bowl x={bx} y={by} s={bs} steam={frame} />
          <g opacity={inTable} transform={`translate(0 ${(1 - inTable) * 60})`}>
            <Table x={250} y={990} />
            <g
              transform={`translate(250 640) scale(1 ${squash}) translate(-250 -640)`}
            >
              <Chip
                x={250}
                y={640}
                text="TÚ"
                fill={p.accent}
                color={p.onAccent}
              />
            </g>
          </g>
          <g
            opacity={inKitchen}
            transform={`translate(0 ${(1 - inKitchen) * 60})`}
          >
            <Kitchen x={800} y={990} steam={frame} />
            <Chip x={830} y={640} text="COCINA" />
          </g>
          {frame >= tPero - 2 ? (
            <g
              opacity={interpolate(
                frame,
                [tPero - 2, tPero + 2, hit + 26, hit + 34],
                [0, 1, 1, 0],
                clamp,
              )}
            >
              <path
                d={`M260 900 Q ${(260 + arrowX) / 2} 820 ${arrowX} 880`}
                fill="none"
                stroke={p.accent}
                strokeWidth={10}
                strokeDasharray="4 22"
                strokeLinecap="round"
              />
              <path
                d={`M${arrowX - 26} 862 L${arrowX + 4} 880 L${arrowX - 22} 904`}
                fill="none"
                stroke={p.accent}
                strokeWidth={10}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ) : null}
          <g
            transform={`translate(540 900) scale(${no})`}
            opacity={interpolate(
              frame,
              [hit, hit + 4, hit + 30, hit + 40],
              [0, 1, 1, 0],
              clamp,
            )}
          >
            <circle r={58} fill={p.surface} stroke={p.line} strokeWidth={8} />
            <path
              d="M-22 -22 L22 22 M22 -22 L-22 22"
              stroke={p.error ?? p.alert}
              strokeWidth={12}
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Trayecto de la bandeja: mesa → ventanilla → cocina → ventanilla → mesa. */
const trayPath = (t: number) => {
  const pts = [
    [250, 900],
    [540, 660],
    [790, 800],
  ];
  const leg = t < 0.5 ? t * 2 : (1 - t) * 2; // ida y vuelta
  const p = leg < 0.5 ? leg * 2 : (leg - 0.5) * 2;
  const [a, b] = leg < 0.5 ? [pts[0], pts[1]] : [pts[1], pts[2]];
  return {
    x: a[0] + (b[0] - a[0]) * p,
    y: a[1] + (b[1] - a[1]) * p - Math.sin(p * Math.PI) * 50,
  };
};

/** Tiempos del mesero (frames de escena) derivados de la voz: ida, campana, vuelta y plato servido. */
export type WaiterBeats = {
  goFrom: number;
  bellAt: number;
  backFrom: number;
  servedAt: number;
};
export const waiterBeats = (
  tLleva: number,
  tTrae: number,
  tRespuesta: number,
): WaiterBeats => {
  const bellAt = Math.max(tLleva + 18, tTrae - 10);
  return {
    goFrom: Math.max(6, tLleva - 8),
    bellAt,
    backFrom: bellAt + 6,
    servedAt: Math.max(bellAt + 22, tRespuesta + 6),
  };
};
const Waiter: React.FC<WaiterBeats> = ({
  goFrom,
  bellAt,
  backFrom,
  servedAt,
}) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const appear = usePop(0);
  const go = interpolate(frame, [goFrom, bellAt], [0, 0.5], {
    ...clamp,
    easing: (t) => 0.5 - Math.cos(t * Math.PI) / 2,
  });
  const back = interpolate(frame, [backFrom, servedAt - 2], [0.5, 1], {
    ...clamp,
    easing: (t) => 0.5 - Math.cos(t * Math.PI) / 2,
  });
  const t = frame < backFrom ? go : back;
  const pos = trayPath(t);
  const bell = interpolate(
    frame,
    [bellAt, bellAt + 5, bellAt + 14],
    [0, 1, 0],
    clamp,
  );
  const served = interpolate(
    frame,
    [servedAt - 2, servedAt + 8],
    [0, 1],
    clamp,
  );
  const label = usePop(6);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g transform={STAGE}>
          <Room />
          <Table x={250} y={990} plate={served} />
          <Chip x={250} y={640} text="TÚ" fill={p.accent} color={p.onAccent} />
          <Kitchen x={800} y={990} steam={frame} bell={bell} />
          <Chip x={830} y={640} text="COCINA" />
          <Wall x={540} top={520} floor={FLOOR} />
          <path
            d="M250 900 Q 360 660 540 660 Q 720 660 790 800"
            fill="none"
            stroke={mix(p.accent, p.bg, 0.4)}
            strokeWidth={6}
            strokeDasharray="2 18"
            strokeLinecap="round"
          />
          <g opacity={appear * (1 - served)}>
            <Tray
              x={pos.x}
              y={pos.y}
              ticket={frame < bellAt + 5}
              dish={frame >= bellAt + 5}
              tilt={Math.sin(frame / 5) * 4}
              scale={0.9}
            />
            <Chip
              x={pos.x}
              y={pos.y + 70}
              text="MESERO"
              fill={p.accent}
              size={26}
              scale={label}
            />
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** La etiqueta «API = el mesero» entra en la pausa que sigue a «servidor», con tiempo para leerla. */
const API_DELAY = 16;
/** Etiquetas sincronizadas con la voz: «app», «servidor» y, tras la pausa, la API (el mesero). */
const Mapping: React.FC<{
  tApp: number;
  tServidor: number;
  tApi: number;
}> = ({ tApp, tServidor, tApi }) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const m = interpolate(frame, [4, 34], [0, 1], {
    ...clamp,
    easing: (t) => 1 - (1 - t) ** 3,
  });
  const lApp = usePop(tApp - 4);
  const lServer = usePop(tServidor - 4);
  const lApi = usePop(tApi, 10);
  const line = interpolate(frame, [tApi - 12, tApi + 13], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g opacity={1 - m}>
          <Table x={250} y={990} />
          <Kitchen x={800} y={990} steam={frame} />
        </g>
        <g opacity={m}>
          <PhoneIcon x={250} y={930} s={0.6 + m * 0.4} />
          <Server x={830} y={930} blink={frame} s={0.6 + m * 0.4} />
        </g>
        <Chip
          x={250}
          y={1230}
          text="Tu app = la mesa"
          fill={p.surface}
          color={p.line}
          size={30}
          scale={lApp}
          opacity={Math.min(1, lApp * 2)}
        />
        <Chip
          x={830}
          y={1230}
          text="Servidor = la cocina"
          fill={p.surface}
          color={p.line}
          size={30}
          scale={lServer}
          opacity={Math.min(1, lServer * 2)}
        />
        <line
          x1={380}
          y1={930}
          x2={380 + 300 * line}
          y2={930}
          stroke={p.accent}
          strokeWidth={14}
          strokeLinecap="round"
          opacity={line > 0 ? 1 : 0}
        />
        <g
          transform={`translate(540 930) scale(${lApi})`}
          opacity={Math.min(1, lApi * 2)}
        >
          <Tray x={0} y={-90} ticket={false} scale={0.55} />
          <Chip
            x={0}
            y={0}
            text="API = el mesero"
            fill={p.accent}
            color={p.onAccent}
            size={36}
          />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** La carta: solo se puede pedir lo que está en ella y como ella dice (precisión: la API define pedidos y respuestas). */
const STAMP_DELAY = 10; // el sello cae tras «la carta» y deja ≈ 1,8 s para leer el chiste
const Menu: React.FC<{ tSello: number }> = ({ tSello }) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const card = usePop(0, 14);
  const items = ["Encebollado", "Seco de pollo", "Jugo de mora"];
  const ticket = interpolate(frame, [tSello - 26, tSello - 8], [0, 1], {
    ...clamp,
    easing: (t) => 1 - (1 - t) ** 3,
  });
  const stamp = usePop(tSello, 9);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <g
          transform={`translate(540 820) scale(${card}) rotate(${(1 - card) * 8 - 2})`}
        >
          <rect
            x={-250}
            y={-330}
            width={500}
            height={600}
            rx={30}
            fill={p.surfaceAlt}
            stroke={p.line}
            strokeWidth={8}
          />
          <text
            x={0}
            y={-230}
            textAnchor="middle"
            fontFamily="Sora"
            fontWeight={800}
            fontSize={64}
            fill={p.line}
          >
            CARTA
          </text>
          <line
            x1={-170}
            y1={-190}
            x2={170}
            y2={-190}
            stroke={p.accent}
            strokeWidth={8}
            strokeLinecap="round"
          />
          {items.map((it, i) => {
            const o = interpolate(
              frame,
              [8 + i * 6, 16 + i * 6],
              [0, 1],
              clamp,
            );
            return (
              <g
                key={it}
                opacity={o}
                transform={`translate(${(1 - o) * -30} ${-90 + i * 110})`}
              >
                <circle
                  cx={-170}
                  cy={-12}
                  r={22}
                  fill={p.success ?? p.cool}
                  stroke={p.line}
                  strokeWidth={5}
                />
                <path
                  d="M-181 -12 l8 8 l15 -16"
                  fill="none"
                  stroke={p.line}
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x={-130}
                  y={0}
                  fontFamily="Sora"
                  fontWeight={700}
                  fontSize={42}
                  fill={p.line}
                >
                  {it}
                </text>
              </g>
            );
          })}
        </g>
        <g
          transform={`translate(${-300 + ticket * 840} ${1240 - ticket * 50}) rotate(${-6 + ticket * 4})`}
        >
          <rect
            x={-250}
            y={-60}
            width={500}
            height={120}
            rx={18}
            fill={p.surface}
            stroke={p.line}
            strokeWidth={6}
          />
          <text
            x={0}
            y={14}
            textAnchor="middle"
            fontFamily="Sora"
            fontWeight={700}
            fontSize={36}
            fill={p.line}
          >
            1 × pizza de encebollado
          </text>
          <g
            transform={`translate(120 -96) scale(${stamp}) rotate(-8)`}
            opacity={Math.min(1, stamp * 2)}
          >
            <rect
              x={-150}
              y={-36}
              width={300}
              height={72}
              rx={12}
              fill={p.surface}
              stroke={p.error ?? p.alert}
              strokeWidth={7}
            />
            <text
              x={0}
              y={13}
              textAnchor="middle"
              fontFamily="Sora"
              fontWeight={800}
              fontSize={32}
              fill={p.error ?? p.alert}
            >
              NO DISPONIBLE
            </text>
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const Tip: React.FC<{ tCobra: number }> = ({ tCobra }) => {
  const p = usePalette();
  const frame = useCurrentFrame();
  const txt = usePop(0);
  const coinY = interpolate(frame, [tCobra - 6, tCobra + 18], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <Tray x={540} y={1000} ticket={false} tilt={-18 * coinY} />
        <g
          transform={`translate(${600 + coinY * 160} ${940 - Math.sin(coinY * Math.PI) * 160 + coinY * 220})`}
        >
          <circle r={34} fill={p.warm} stroke={p.line} strokeWidth={6} />
          <text
            y={13}
            textAnchor="middle"
            fontFamily="Sora"
            fontWeight={800}
            fontSize={36}
            fill={p.line}
          >
            $
          </text>
        </g>
        <g
          transform={`translate(540 680) scale(${txt})`}
          opacity={Math.min(1, txt * 2)}
        >
          <text
            x={0}
            y={-30}
            textAnchor="middle"
            fontFamily="Sora"
            fontWeight={700}
            fontSize={66}
            fill={p.text}
          >
            Este mesero
          </text>
          <text
            x={0}
            y={60}
            textAnchor="middle"
            fontFamily="Sora"
            fontWeight={800}
            fontSize={78}
            fill={p.accentText}
          >
            no cobra propina
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const a = usePop(0);
  const b = usePop(14);
  const o = interpolate(frame, [0, 8], [0, 1], clamp);
  return (
    <AbsoluteFill
      style={{
        background: brand.carbon,
        opacity: o,
        alignItems: "center",
        justifyContent: "center",
        gap: 56,
      }}
    >
      <div style={{ transform: `scale(${a})`, textAlign: "center" }}>
        <div
          style={{
            fontFamily: "Sora",
            fontWeight: 700,
            fontSize: 34,
            letterSpacing: "0.2em",
            color: creative.lavandaSuave,
          }}
        >
          EXPLICADO FÁCIL
        </div>
        <div
          style={{
            fontFamily: "Sora",
            fontWeight: 700,
            fontSize: 84,
            color: brand.blanco,
            marginTop: 18,
          }}
        >
          ¿Qué es una API?
        </div>
      </div>
      <div
        style={{
          transform: `translateY(${(1 - b) * 30}px)`,
          opacity: b,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
        }}
      >
        <LogoSvg layout="horizontal" variant="oscuro" width={520} />
        <div
          style={{
            fontFamily: "Montserrat",
            fontWeight: 600,
            fontSize: 36,
            color: brand.plata,
          }}
        >
          @egora.tech
        </div>
      </div>
    </AbsoluteFill>
  );
};

const beatsFor = (n: Narration, sc: Record<string, SceneSlot>) =>
  waiterBeats(
    wordAt(n, sc.mesero, "lleva"),
    wordAt(n, sc.mesero, "trae"),
    wordAt(n, sc.mesero, "respuesta"),
  );

/** Efectos sincronizados con la voz y con las acciones (frames absolutos). */
const buildSfx = (n: Narration, sc: Record<string, SceneSlot>): SfxCue[] => {
  const abs = (id: string, needle: string, off = 0, nth = 0) =>
    sc[id].from + wordAt(n, sc[id], needle, nth) + off;
  const at = (id: string, off: number) => sc[id].from + off;
  const c = (frame: number, name: string, volume: number): SfxCue => ({
    at: Math.max(0, frame),
    src: `audio/sfx/${name}.wav`,
    volume,
  });
  const pero = abs("restaurante", "pero");
  const wb = beatsFor(n, sc);
  return [
    c(abs("gancho", "si", -2), "pop", 0.35),
    c(abs("gancho", "comida", -1), "plato", 0.4),
    c(abs("gancho", "restaurante"), "campana", 0.32),
    c(abs("gancho", "ya", -2), "swish", 0.3),
    c(abs("gancho", "api", -1), "impacto", 0.6),
    c(at("restaurante", 0), "whoosh", 0.4),
    c(at("restaurante", 14), "plato", 0.3),
    c(abs("restaurante", "tú", -4), "pop", 0.35),
    c(abs("restaurante", "cocina", -4), "pop", 0.35),
    c(pero + 6, "swish", 0.35),
    c(pero + 16, "golpe", 0.55),
    c(pero + 18, "rebote", 0.3),
    c(at("mesero", 4), "papel", 0.4),
    c(at("mesero", wb.goFrom + 2), "swish", 0.3),
    c(at("mesero", wb.bellAt), "campana", 0.3),
    c(at("mesero", wb.backFrom + 2), "swish", 0.3),
    c(at("mesero", wb.servedAt - 2), "plato", 0.35),
    c(at("carta", 0), "whoosh", 0.35),
    c(abs("carta", "carta", STAMP_DELAY), "golpe", 0.5),
    c(at("definicion", 4), "whoosh", 0.35),
    c(abs("definicion", "app", -4), "clic", 0.4),
    c(abs("definicion", "servidor", -4), "clic", 0.4),
    c(abs("definicion", "servidor", API_DELAY), "chime", 0.35),
    c(abs("ejemplos", "pagas", -4), "pop", 0.3),
    c(abs("ejemplos", "clima", -4), "pop", 0.3),
    c(abs("ejemplos", "clima", 12), "pop", 0.3),
    c(abs("propina", "cobra", -6), "moneda", 0.4),
    c(at("firma", 0), "firma", 0.5),
  ];
};

export const ExplicadoFacil01: React.FC<Props> = ({
  showSafeArea,
  showCaptions,
  musicSrc,
  narration,
  palette,
}) => {
  const pal = seriesPalettes.explicadoFacil[palette];
  const { durationInFrames } = useVideoConfig();
  if (!narration) return <AbsoluteFill style={{ background: pal.bg }} />;
  const slots = scenesFrom(narration, durationInFrames);
  const sc = Object.fromEntries(slots.map((s) => [s.id, s])) as Record<
    string,
    SceneSlot
  >;
  const hookWords = narration.lines[0].words.map((w) => ({
    text: w.text,
    at: Math.round(w.start * FPS),
  }));
  const capWords = narration.lines
    .filter((l) => l.id !== "gancho" && l.id !== "firma")
    .flatMap((l) =>
      l.words.map((w) => ({
        text: w.text,
        from: Math.round(w.start * FPS),
        to: Math.round(w.end * FPS),
      })),
    );
  const voiceSpans = narration.lines.map(
    (l) => [Math.round(l.start * FPS), Math.round(l.end * FPS)] as const,
  );
  const seq = (id: string, node: React.ReactNode) => (
    <Sequence
      key={id}
      from={sc[id].from}
      durationInFrames={sc[id].dur}
      name={id}
    >
      {node}
    </Sequence>
  );
  return (
    <PaletteProvider palette={pal}>
      <AbsoluteFill style={{ background: pal.bg }}>
        <Background />
        {seq("gancho", <HookScene words={hookWords} dur={sc.gancho.dur} />)}
        {seq(
          "restaurante",
          <Restaurant
            tTu={wordAt(narration, sc.restaurante, "tú")}
            tCocina={wordAt(narration, sc.restaurante, "cocina")}
            tPero={wordAt(narration, sc.restaurante, "pero")}
          />,
        )}
        {seq("mesero", <Waiter {...beatsFor(narration, sc)} />)}
        {seq(
          "carta",
          <Menu tSello={wordAt(narration, sc.carta, "carta") + STAMP_DELAY} />,
        )}
        {seq(
          "definicion",
          <Mapping
            tApp={wordAt(narration, sc.definicion, "app")}
            tServidor={wordAt(narration, sc.definicion, "servidor")}
            tApi={wordAt(narration, sc.definicion, "servidor") + API_DELAY}
          />,
        )}
        {seq(
          "ejemplos",
          <Examples
            tPagas={wordAt(narration, sc.ejemplos, "pagas")}
            tClima={wordAt(narration, sc.ejemplos, "clima")}
            tCocina={wordAt(narration, sc.ejemplos, "cocina")}
          />,
        )}
        {seq(
          "propina",
          <Tip tCobra={wordAt(narration, sc.propina, "cobra")} />,
        )}
        <SeriesTag from={sc.restaurante.from} to={sc.firma.from} />
        {seq("firma", <Outro />)}
        {showCaptions ? (
          <Captions
            words={capWords}
            y={pal.captions === "karaoke" ? 1365 : 1440}
            fontSize={pal.captions === "karaoke" ? 68 : 62}
            maxWords={pal.captions === "karaoke" ? 5 : 4}
            variant={pal.captions ?? "pill"}
            color={pal.capText}
            accent={pal.capActive}
            pill={pal.capBg}
            onAccent={pal.onCapActive}
          />
        ) : null}
        <Audio src={staticFile(narration.audio)} />
        <SoundLayer
          musicSrc={musicSrc}
          musicVolume={0.55}
          duck={voiceSpans}
          duckTo={0.35}
          sfx={buildSfx(narration, sc)}
        />
        {showSafeArea ? <SafeAreaGuide /> : null}
      </AbsoluteFill>
    </PaletteProvider>
  );
};
