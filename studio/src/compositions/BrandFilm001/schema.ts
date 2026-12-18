import { z } from "zod";
import { contact } from "../../brand/contact";

export const brandFilm001Schema = z.object({
  hook: z.tuple([z.string(), z.string()]).describe("Escena 1 — gancho (2 líneas)"),
  slogan: z.tuple([z.string(), z.string(), z.string()]).describe("Escena 2 — eslogan (3 líneas)"),
  servicesEyebrow: z.string(),
  services: z
    .array(z.object({ title: z.string(), support: z.string() }))
    .length(3)
    .describe("Escena 3 — servicios"),
  benefitsTitle: z.tuple([z.string(), z.string()]),
  benefits: z.array(z.string()).min(1).max(3).describe("Escena 4 — 1 a 3 beneficios"),
  closing: z.tuple([z.string(), z.string(), z.string()]).describe("Escena 5 — cierre (3 líneas)"),
  cta: z.enum(contact.ctas),
  showSafeArea: z.boolean().describe("Solo revisión: superpone zonas seguras"),
  soundtrack: z.object({
    musicSrc: z.string().nullable().describe("Ruta en public/ (p. ej. audio/musica.mp3) o null"),
    musicVolume: z.number().min(0).max(1),
    sfx: z.array(z.object({ at: z.number().int().min(0), src: z.string(), volume: z.number().min(0).max(1).optional() })),
  }),
});

export type BrandFilm001Props = z.infer<typeof brandFilm001Schema>;

export const brandFilm001Defaults: BrandFilm001Props = {
  hook: ["Todo comienza", "con una idea."],
  slogan: ["Las ideas", "construyen", "el futuro."],
  servicesEyebrow: "Lo que desarrollamos",
  services: [
    { title: "Web.", support: "Sitios y plataformas web" },
    { title: "Apps.", support: "Apps iOS y Android" },
    { title: "Software.", support: "Software a medida para tu negocio" },
  ],
  benefitsTitle: ["Tecnología que", "impulsa tu negocio."],
  benefits: ["Procesos más eficientes", "Experiencias digitales intuitivas", "Soluciones que crecen contigo"],
  closing: ["Tu idea.", "Nuestro próximo", "desafío."],
  cta: "Hablemos de tu proyecto",
  showSafeArea: false,
  soundtrack: { musicSrc: null, musicVolume: 0.8, sfx: [] },
};
