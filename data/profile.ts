import type { Localized } from "@/lib/i18n";

export const profile = {
  fullName: "Nicolas Hurtado Amezquita",
  shortName: "Nicolas Hurtado A.",
  initials: "NH",
  location: "Medellín, Colombia",
  english: "C1",
  email: "nicolashamezquita@gmail.com",
  github: "https://github.com/NicoHurtado",
  githubUser: "NicoHurtado",
  linkedin: "https://www.linkedin.com/in/nicohurtado/",
  tiktok: "https://www.tiktok.com/@nicolashurtadoa_",
  tiktokHandle: "@nicolashurtadoa_",
  currentCompany: "BTG Pactual",
};

/** The CV is served from `public/cv`, one PDF per language. */
export const cv: Localized<string> = {
  en: "/cv/CV_Nicolas_Hurtado_EN.pdf",
  es: "/cv/CV_Nicolas_Hurtado_ES.pdf",
};

export type ProfileText = {
  role: string;
  bio: string;
  tiktokFollowers: string;
  interests: string;
};

export const profileText: Localized<ProfileText> = {
  en: {
    role: "AI Engineer · Data & Backend Engineer",
    bio: "I build production systems in Python: LLM agents and MCP servers, data pipelines on AWS, machine learning models and the APIs that serve them — from the data model to deployment. I turn ambiguous requirements into software people rely on every day, pairing engineering rigor with a design-driven approach to architecture and experience, and I build AI-native workflows where LLMs and agents are part of both the product and the way it gets shipped.",
    tiktokFollowers: "90,000+",
    interests:
      "I care about technology and AI applied to everyday things — any field where they can genuinely add something.",
  },
  es: {
    role: "Ingeniero de IA · Ingeniero de Datos y Backend",
    bio: "Construyo sistemas en producción con Python: agentes de IA con LLM y servidores MCP, pipelines de datos en AWS, modelos de machine learning y las APIs que los sirven — desde el modelo de datos hasta el despliegue. Convierto requerimientos ambiguos en software del que la gente depende todos los días, combinando rigor de ingeniería con un enfoque de diseño en la arquitectura y la experiencia, y construyo flujos nativos de IA donde los LLM y los agentes son parte tanto del producto como de la forma en que se entrega.",
    tiktokFollowers: "90.000+",
    interests:
      "Me importa la tecnología y la IA aplicadas a lo cotidiano — cualquier campo donde puedan aportar algo de verdad.",
  },
};

/** Section anchors, in page order. Labels come from `data/ui.ts`. */
export const navSections = [
  "experience",
  "education",
  "projects",
  "skills",
  "certifications",
  "events",
] as const;
