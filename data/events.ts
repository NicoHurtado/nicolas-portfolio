import type { EventImage } from "@/lib/eventImages";
import type { Localized } from "@/lib/i18n";

export type EventItem = {
  title: string;
  organizer: string;
  date: Localized<string>;
  description: Localized<string>;
  certificate?: string;
  /** Filename prefix in `public/events`; every image starting with it is
   *  collected automatically, so adding photos never touches this file. */
  slug: string;
};

/** An event with its photos resolved from disk (see `lib/eventImages`). */
export type EventWithImages = EventItem & { images: EventImage[] };

export const events: EventItem[] = [
  {
    title: "MongoDB Office",
    organizer: "MongoDB",
    date: { en: "2025", es: "2025" },
    description: {
      en: "Invited to visit the MongoDB headquarters in Austin, Texas.",
      es: "Invitado a visitar las oficinas de MongoDB en Austin, Texas.",
    },
    slug: "mongodb",
  },
  {
    title: "EXPOgerenciar",
    organizer: "EAFIT",
    date: { en: "2024 & 2025", es: "2024 y 2025" },
    description: {
      en: "Innovation and entrepreneurship talks and workshops with major companies and CEOs.",
      es: "Charlas y talleres de innovación y emprendimiento con grandes empresas y CEOs.",
    },
    certificate:
      "https://wallet.xertify.co/certificates/9770B48DA004?viewMode=regular",
    slug: "expogerenciar",
  },
  {
    title: "Racing to the Cloud",
    organizer: "Oracle & EAFIT",
    date: { en: "2023", es: "2023" },
    description: {
      en: "Cloud development competition focused on data and innovative solutions.",
      es: "Competencia de desarrollo en la nube enfocada en datos y soluciones innovadoras.",
    },
    certificate:
      "https://www.linkedin.com/in/nicohurtado/details/certifications/1722389216242/single-media-viewer/?profileId=ACoAAESVOFIBY09FpZc8zyLTHOV4bqIfJUBfCNc",
    slug: "racing-cloud",
  },
  {
    title: "BancoLab 2025",
    organizer: "Bancolombia",
    date: { en: "2025", es: "2025" },
    description: {
      en: "Fintech and banking innovation event exploring digital transformation.",
      es: "Evento de innovación fintech y bancaria sobre transformación digital.",
    },
    slug: "bancolab",
  },
  {
    title: "Bintec",
    organizer: "Bintec",
    date: { en: "2025", es: "2025" },
    description: {
      en: "Technology and innovation conference featuring robotics, AI demos, and networking.",
      es: "Conferencia de tecnología e innovación con robótica, demos de IA y networking.",
    },
    slug: "bintec",
  },
];
