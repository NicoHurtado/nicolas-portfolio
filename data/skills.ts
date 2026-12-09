import type { Localized } from "@/lib/i18n";

export type SkillGroup = {
  title: string;
  items: string[];
};

/** Technical skills — the same four groups as the CV. */
export const skillGroups: Localized<SkillGroup[]> = {
  en: [
    {
      title: "Languages",
      items: ["Python", "SQL", "TypeScript", "JavaScript"],
    },
    {
      title: "GenAI & Agents",
      items: [
        "LLM applications",
        "AI agents",
        "Model Context Protocol (MCP)",
        "RAG",
        "Tool calling",
        "Prompt engineering",
        "Fine-tuning",
        "n8n",
        "OpenAI API",
        "Claude API",
      ],
    },
    {
      title: "Data & ML",
      items: [
        "Apache Spark (PySpark)",
        "Apache Iceberg",
        "AWS Glue",
        "Athena",
        "ETL pipelines",
        "Lakehouse / star-schema modeling",
        "scikit-learn",
        "LightGBM",
        "Learning-to-rank",
        "MLflow",
      ],
    },
    {
      title: "Backend & Cloud",
      items: [
        "FastAPI",
        "Next.js",
        "Node.js",
        "React",
        "REST APIs",
        "Microservices",
        "PostgreSQL",
        "MongoDB",
        "AWS (S3, ECS, Lambda, RDS, Step Functions)",
        "Docker",
        "CI/CD (GitHub Actions)",
        "pytest",
        "Playwright",
      ],
    },
  ],
  es: [
    {
      title: "Lenguajes",
      items: ["Python", "SQL", "TypeScript", "JavaScript"],
    },
    {
      title: "GenAI y agentes",
      items: [
        "Aplicaciones con LLM",
        "Agentes de IA",
        "Model Context Protocol (MCP)",
        "RAG",
        "Tool calling",
        "Prompt engineering",
        "Fine-tuning",
        "n8n",
        "OpenAI API",
        "Claude API",
      ],
    },
    {
      title: "Datos y ML",
      items: [
        "Apache Spark (PySpark)",
        "Apache Iceberg",
        "AWS Glue",
        "Athena",
        "Pipelines ETL",
        "Lakehouse / modelado estrella",
        "scikit-learn",
        "LightGBM",
        "Learning-to-rank",
        "MLflow",
      ],
    },
    {
      title: "Backend y nube",
      items: [
        "FastAPI",
        "Next.js",
        "Node.js",
        "React",
        "APIs REST",
        "Microservicios",
        "PostgreSQL",
        "MongoDB",
        "AWS (S3, ECS, Lambda, RDS, Step Functions)",
        "Docker",
        "CI/CD (GitHub Actions)",
        "pytest",
        "Playwright",
      ],
    },
  ],
};

export const personGroups: Localized<SkillGroup[]> = {
  en: [
    {
      title: "Analytical",
      items: [
        "Data Science",
        "Statistics",
        "Predictive Modeling",
        "Data Modeling",
        "Data Visualization & BI",
        "System Design",
        "Monitoring & Maintenance",
      ],
    },
    {
      title: "Soft Skills",
      items: [
        "Problem Solving",
        "Communication",
        "Teamwork",
        "Adaptability",
        "Critical Thinking",
        "Leadership",
        "Ownership",
        "Curiosity",
        "Time Management",
        "Continuous Learning",
        "Bilingual (ES/EN)",
      ],
    },
  ],
  es: [
    {
      title: "Analíticas",
      items: [
        "Ciencia de datos",
        "Estadística",
        "Modelado predictivo",
        "Modelado de datos",
        "Visualización de datos y BI",
        "Diseño de sistemas",
        "Monitoreo y mantenimiento",
      ],
    },
    {
      title: "Habilidades blandas",
      items: [
        "Resolución de problemas",
        "Comunicación",
        "Trabajo en equipo",
        "Adaptabilidad",
        "Pensamiento crítico",
        "Liderazgo",
        "Sentido de pertenencia",
        "Curiosidad",
        "Gestión del tiempo",
        "Aprendizaje continuo",
        "Bilingüe (ES/EN)",
      ],
    },
  ],
};
