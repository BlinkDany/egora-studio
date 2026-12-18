/**
 * Posprocesado determinista para <ThreeCanvas>.
 *
 * Problema 1: <EffectComposer> (@react-three/postprocessing) crea su compositor en un efecto diferido
 * pero registra su render prioritario desde el primer momento. Durante el render, Remotion reparte los
 * frames entre pestañas y el PRIMER frame de cada pestaña salía vacío → parpadeos en el MP4.
 * Solución: retener el render (delayRender) hasta que el compositor y sus efectos estén montados y
 * entonces pintar el frame una vez más.
 *
 * Problema 2: si un hermano suspende (p. ej. un GLB cargando), React descarta el primer montaje y vuelve
 * a ejecutar los inicializadores de estado: un delayRender creado en `useState` quedaba huérfano y el
 * render expiraba a los 28 s. Solución: abrir el delayRender en `useLayoutEffect` (solo en montajes reales).
 */
import { EffectComposer } from "@react-three/postprocessing";
import { useThree } from "@react-three/fiber";
import React, { useCallback, useLayoutEffect, useRef } from "react";
import { continueRender, delayRender } from "remotion";

type ComposerProps = React.ComponentProps<typeof EffectComposer>;

export const StableEffectComposer: React.FC<Omit<ComposerProps, "ref">> = (props) => {
  const advance = useThree((s) => s.advance);
  const handle = useRef<number | null>(null);
  const ready = useRef(false);

  const release = useCallback(() => {
    if (handle.current !== null) {
      continueRender(handle.current);
      handle.current = null;
    }
  }, []);

  useLayoutEffect(() => {
    if (!ready.current) handle.current = delayRender("Esperando a <EffectComposer>");
    return release;
  }, [release]);

  const onReady = useCallback(
    (composer: unknown) => {
      if (!composer || ready.current) return;
      ready.current = true;
      // Tras montar los efectos hijos (mismo ciclo), pintar el frame con el compositor listo.
      setTimeout(() => {
        advance(performance.now());
        release();
      }, 0);
    },
    [advance, release],
  );
  return <EffectComposer {...props} ref={onReady} />;
};
