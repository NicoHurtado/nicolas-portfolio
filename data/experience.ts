import type { Localized } from "@/lib/i18n";

export type Role = {
  title: string;
  period: string;
  highlights: string[];
};

export type Experience = {
  company: string;
  /** Short note about the company itself, e.g. what kind of business it is. */
  note?: string;
  period: string;
  location: string;
  summary: string;
  /** Single-role positions. */
  role?: string;
  highlights?: string[];
  /** Multi-role positions (a promotion inside the same company). */
  roles?: Role[];
  tags: string[];
  current?: boolean;
};

const en: Experience[] = [
  {
    company: "BTG Pactual",
    note: "Latin American investment bank",
    period: "Jan 2026 — Present",
    location: "Medellín, Colombia",
    summary:
      "Promoted from intern after six months; now building the platform the firm's trading areas open the day with, and the AI layer over its core systems.",
    roles: [
      {
        title: "Data Analyst & Software Developer",
        period: "Jul 2026 — Present",
        highlights: [
          "Built an MCP server over one of the bank's core applications, so technology and business teams across the firm can query its data in natural language with an LLM, without relying on the few specialists who know the system.",
          "Promoted from intern after six months to build from scratch the platform that consolidates the firm's proprietary trading position, used every morning by 10 internal areas, including trading desks, to open the day with an accurate view of exposure.",
          "Designed a Python microservices backend unifying 7+ sources (market and internal APIs, databases, stored procedures) into one source of truth, with a React front end replacing slow external applications; deployed on AWS ECS with Docker and CI/CD pipelines.",
        ],
      },
      {
        title: "IT Intern — Data Engineer & Developer",
        period: "Jan 2026 — Jul 2026",
        highlights: [
          "Automated financial reporting with an end-to-end pipeline: from 2 hours to under 10 minutes.",
          "Engineered ETL into an S3 + Apache Iceberg data lake processed with AWS Glue, Spark and Athena, ensuring integrity and auditability for regulatory reporting.",
          "Introduced agentic AI coding tools into the team's development and code-review workflow.",
        ],
      },
    ],
    tags: [
      "MCP",
      "LLMs",
      "Python",
      "Microservices",
      "React",
      "AWS ECS",
      "Iceberg",
      "Glue",
      "Spark",
      "CI/CD",
    ],
    current: true,
  },
  {
    company: "Medellín Travel Transportes (TMT)",
    note: "Transport & tourism agency",
    role: "Freelance Full-Stack & AI Engineer",
    period: "Jun 2025 — Present",
    location: "Medellín, Colombia",
    summary:
      "Built the agency's entire technology stack from zero, running operations for up to 1,000 bookings a month.",
    highlights: [
      "Built the agency's entire technology stack from zero — servers, corporate email, public booking site and internal admin platform — running operations for up to 1,000 bookings/month (medellintransportes.com).",
      "Designed the PostgreSQL data model and Next.js / TypeScript platform, integrated with online payments and government and invoicing systems; automated scheduling and notifications, cutting manual work by 40%.",
      "Built a WhatsApp AI agent (n8n, LLM tool calling against the CRM API) that quotes, books and collects payment end to end, resolving 80% of conversations without human intervention.",
    ],
    tags: ["Next.js", "TypeScript", "PostgreSQL", "n8n", "AI Agents", "Tool calling"],
    current: true,
  },
  {
    company: "Cursia for Enterprise",
    note: "AI training platform",
    role: "Co-Founder & AI Engineer",
    period: "Jun 2024 — Jan 2026",
    location: "Medellín, Colombia",
    summary: "Co-founded an AI corporate-training platform.",
    highlights: [
      "Co-founded an AI corporate-training platform that generates custom courses and evaluates with open-ended questions.",
      "Architected its LLM pipeline and per-learner AI assistant.",
      "Grew to 10+ enterprise clients and 100+ active users.",
    ],
    tags: ["LLMs", "AI Products", "SaaS", "Entrepreneurship"],
  },
  {
    company: "EAFIT University",
    role: "Data Engineering Assistant",
    period: "Sep 2022 — Feb 2023",
    location: "Medellín, Colombia",
    summary: "Database performance and data migration for university systems.",
    highlights: [
      "Optimized database queries for a 1,130+ user system.",
      "Migrated 20K+ records to a new architecture, eliminating recurring data inconsistencies.",
    ],
    tags: ["Databases", "Migrations", "Performance"],
  },
];

const es: Experience[] = [
  {
    company: "BTG Pactual",
    note: "Banco de inversión latinoamericano",
    period: "Ene 2026 — Actualidad",
    location: "Medellín, Colombia",
    summary:
      "Ascendido de practicante a los seis meses; hoy construyo la plataforma con la que las áreas de trading de la firma abren el día, y la capa de IA sobre sus sistemas core.",
    roles: [
      {
        title: "Analista de Datos y Desarrollador de Software",
        period: "Jul 2026 — Actualidad",
        highlights: [
          "Construí un servidor MCP sobre una de las aplicaciones core del banco, para que los equipos de tecnología y de negocio de toda la firma consulten su información en lenguaje natural con un LLM, sin depender de los pocos especialistas del sistema.",
          "Ascendido de practicante a los seis meses para construir desde cero la plataforma que consolida la posición propia de la firma, usada cada mañana por 10 áreas internas, incluidas las mesas de trading, para abrir el día con una visión precisa de la exposición.",
          "Diseñé un backend de microservicios en Python que unifica más de 7 fuentes (APIs de mercado e internas, bases de datos, procedimientos almacenados) en una sola fuente de verdad, con front end en React que reemplazó aplicaciones externas lentas; desplegado en AWS ECS con Docker y pipelines de CI/CD.",
        ],
      },
      {
        title: "Practicante de TI — Ingeniero de Datos y Desarrollador",
        period: "Ene 2026 — Jul 2026",
        highlights: [
          "Automaticé los reportes financieros con un pipeline de extremo a extremo: de 2 horas a menos de 10 minutos.",
          "Desarrollé procesos ETL hacia un data lake en S3 + Apache Iceberg, procesado con AWS Glue, Spark y Athena, garantizando integridad y trazabilidad para el reporte regulatorio.",
          "Introduje herramientas de programación con IA agéntica en el flujo de desarrollo y revisión de código del equipo.",
        ],
      },
    ],
    tags: [
      "MCP",
      "LLMs",
      "Python",
      "Microservicios",
      "React",
      "AWS ECS",
      "Iceberg",
      "Glue",
      "Spark",
      "CI/CD",
    ],
    current: true,
  },
  {
    company: "Medellín Travel Transportes (TMT)",
    note: "Agencia de transporte y turismo",
    role: "Ingeniero Full-Stack y de IA (freelance)",
    period: "Jun 2025 — Actualidad",
    location: "Medellín, Colombia",
    summary:
      "Construí desde cero toda la tecnología de la agencia, que soporta la operación de hasta 1.000 reservas al mes.",
    highlights: [
      "Construí desde cero toda la infraestructura tecnológica de la agencia — servidores, correo corporativo, sitio público de reservas y plataforma interna de administración — que soporta la operación de hasta 1.000 reservas al mes (medellintransportes.com).",
      "Diseñé el modelo de datos en PostgreSQL y la plataforma en Next.js / TypeScript, integrada con pagos en línea y sistemas de gobierno y facturación; automaticé agendamiento y notificaciones, reduciendo el trabajo manual en un 40%.",
      "Construí un agente de IA para WhatsApp (n8n, LLM con tool calling sobre la API del CRM) que cotiza, reserva y cobra de principio a fin, resolviendo el 80% de las conversaciones sin intervención humana.",
    ],
    tags: ["Next.js", "TypeScript", "PostgreSQL", "n8n", "Agentes de IA", "Tool calling"],
    current: true,
  },
  {
    company: "Cursia for Enterprise",
    note: "Plataforma de capacitación con IA",
    role: "Cofundador e Ingeniero de IA",
    period: "Jun 2024 — Ene 2026",
    location: "Medellín, Colombia",
    summary: "Cofundé una plataforma de capacitación corporativa con IA.",
    highlights: [
      "Cofundé una plataforma de capacitación corporativa con IA que genera cursos a la medida y evalúa con preguntas abiertas.",
      "Diseñé su pipeline de LLM y el asistente de IA por estudiante.",
      "Llegó a más de 10 clientes empresariales y más de 100 usuarios activos.",
    ],
    tags: ["LLMs", "Productos de IA", "SaaS", "Emprendimiento"],
  },
  {
    company: "Universidad EAFIT",
    role: "Auxiliar de Ingeniería de Datos",
    period: "Sep 2022 — Feb 2023",
    location: "Medellín, Colombia",
    summary:
      "Rendimiento de bases de datos y migración de datos para sistemas de la universidad.",
    highlights: [
      "Optimicé las consultas de base de datos de un sistema con más de 1.130 usuarios.",
      "Migré más de 20.000 registros a una nueva arquitectura, eliminando inconsistencias de datos recurrentes.",
    ],
    tags: ["Bases de datos", "Migraciones", "Rendimiento"],
  },
];

export const experience: Localized<Experience[]> = { en, es };
