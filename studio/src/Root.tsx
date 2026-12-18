import React from "react";
import { Composition, Folder, Still } from "remotion";
import { LOGO_REVEAL_FRAMES } from "./brand/LogoReveal";
import { BrandFilm001 } from "./compositions/BrandFilm001";
import {
  calculateExplicadoFacil01Metadata,
  ExplicadoFacil01,
  explicadoFacil01Schema,
} from "./compositions/ExplicadoFacil01";
import {
  brandFilm001Defaults,
  brandFilm001Schema,
} from "./compositions/BrandFilm001/schema";
import { TOTAL_FRAMES } from "./compositions/BrandFilm001/timeline";
import {
  calculateEgoraPresentacionMetadata,
  EgoraPresentacion,
  egoraPresentacionSchema,
} from "./compositions/EgoraPresentacion";
import { ExplicadoFacil01Portada } from "./compositions/ExplicadoFacil01/Cover";
import { BrandCheck, brandCheckSchema } from "./compositions/Lab/BrandCheck";
import {
  ComponentLab,
  componentLabSchema,
} from "./compositions/Lab/ComponentLab";
import {
  Diorama3DTest,
  DIORAMA_TEST_FRAMES,
  diorama3DTestSchema,
} from "./compositions/Lab/Diorama3DTest";
import {
  RIGGED_TEST_FRAMES,
  RiggedCharacterTest,
  riggedCharacterTestSchema,
} from "./compositions/Lab/RiggedCharacterTest";
import {
  Pilot001Looks,
  pilotLooksSchema,
} from "./compositions/Lab/Pilot001Looks";
import { FPS, formats } from "./theme";
import "./theme/fonts";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Piezas">
        <Composition
          id="EgoraPresentacion"
          component={EgoraPresentacion}
          schema={egoraPresentacionSchema}
          defaultProps={{
            showSafeArea: false,
            showCaptions: true,
            voiceManifest: "narracion",
            musicSrc: "audio/music/presentacion-v1.wav",
            narration: null,
          }}
          calculateMetadata={calculateEgoraPresentacionMetadata}
          durationInFrames={900}
          fps={FPS}
          {...formats.vertical}
        />
        <Composition
          id="BrandFilm001"
          component={BrandFilm001}
          schema={brandFilm001Schema}
          defaultProps={brandFilm001Defaults}
          durationInFrames={TOTAL_FRAMES}
          fps={FPS}
          {...formats.vertical}
        />
        <Composition
          id="ExplicadoFacil01"
          component={ExplicadoFacil01}
          schema={explicadoFacil01Schema}
          defaultProps={{
            showSafeArea: false,
            showCaptions: true,
            voiceManifest: "narracion",
            musicSrc: "audio/music/curioso-ef01.wav",
            narration: null,
            palette: "MC",
          }}
          calculateMetadata={calculateExplicadoFacil01Metadata}
          durationInFrames={900}
          fps={FPS}
          {...formats.vertical}
        />
        <Still
          id="ExplicadoFacil01Portada"
          component={ExplicadoFacil01Portada}
          {...formats.vertical}
        />
      </Folder>
      <Folder name="Lab">
        <Composition
          id="ComponentLab"
          component={ComponentLab}
          schema={componentLabSchema}
          defaultProps={{ showSafeArea: false }}
          durationInFrames={90 + 100 + 110 - 2 * 18}
          fps={FPS}
          {...formats.vertical}
        />
        <Composition
          id="BrandCheck"
          component={BrandCheck}
          schema={brandCheckSchema}
          defaultProps={{
            layout: "horizontal" as const,
            variant: "oscuro" as const,
            mode: "reveal" as const,
          }}
          durationInFrames={LOGO_REVEAL_FRAMES + 1}
          fps={FPS}
          width={1080}
          height={1080}
        />
        <Composition
          id="Pilot001Looks"
          component={Pilot001Looks}
          schema={pilotLooksSchema}
          defaultProps={{
            look: "diorama" as const,
            beat: "gancho" as const,
            showTag: true,
          }}
          durationInFrames={1}
          fps={FPS}
          {...formats.vertical}
        />
        <Composition
          id="Diorama3DTest"
          component={Diorama3DTest}
          schema={diorama3DTestSchema}
          defaultProps={{
            fx: ["ao", "dof", "bloom", "vig", "tone"] as (
              | "ao"
              | "dof"
              | "bloom"
              | "vig"
              | "tone"
            )[],
            showTag: true,
          }}
          durationInFrames={DIORAMA_TEST_FRAMES}
          fps={FPS}
          {...formats.vertical}
        />
        <Composition
          id="RiggedCharacterTest"
          component={RiggedCharacterTest}
          schema={riggedCharacterTestSchema}
          defaultProps={{
            materials: "ficha" as const,
            light: "estudio" as const,
            fx: true,
            audio: true,
            showTag: true,
          }}
          durationInFrames={RIGGED_TEST_FRAMES}
          fps={FPS}
          {...formats.vertical}
        />
      </Folder>
    </>
  );
};
