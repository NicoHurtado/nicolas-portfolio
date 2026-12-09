import type { Localized } from "@/lib/i18n";

export type Education = {
  school: string;
  degree: string;
  detail: string;
  period: string;
  location: string;
  gpa: string;
  graduation: string;
  coursework: string[];
};

export const education: Localized<Education> = {
  en: {
    school: "EAFIT University",
    degree: "B.Eng. in Systems Engineering (Computer Science)",
    detail: "emphasis in Data Science & AI",
    period: "Jan 2022 — Dec 2026",
    location: "Medellín, Colombia",
    gpa: "4.7",
    graduation: "Dec 2026",
    coursework: [
      "Data Structures & Algorithms",
      "Databases",
      "Big Data Storage & Processing",
      "Statistics",
      "Information Systems",
      "Operating Systems",
      "Computer Networks",
    ],
  },
  es: {
    school: "Universidad EAFIT",
    degree: "Ingeniería de Sistemas",
    detail: "énfasis en Ciencia de Datos e Inteligencia Artificial",
    period: "Ene 2022 — Dic 2026",
    location: "Medellín, Colombia",
    gpa: "4.7",
    graduation: "Dic 2026",
    coursework: [
      "Estructuras de datos y algoritmos",
      "Bases de datos",
      "Almacenamiento y procesamiento de grandes datos",
      "Estadística",
      "Sistemas de información",
      "Sistemas operativos",
      "Redes de computadores",
    ],
  },
};
