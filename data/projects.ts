import type { Lang, Localized } from "@/lib/i18n";

export type ProjectStat = { value: Localized<string>; label: Localized<string> };

export type Project = {
  name: string;
  /** Short tagline shown next to the name. */
  kind: Localized<string>;
  description: Localized<string>;
  technologies: string[];
  code?: string;
  live?: string;
  /** Headline numbers, shown as small stat cards. */
  stats?: ProjectStat[];
};

export const highlightedProjects: Project[] = [
  {
    name: "ContrataMatch",
    kind: {
      en: "Public procurement recommender",
      es: "Recomendador de contratación pública",
    },
    description: {
      en: "Production ML system (5-person team) that every morning ranks Colombia's open public tenders for ~37,400 companies by likelihood of winning. A lakehouse on S3 + Iceberg built with AWS Glue from 9.4M records feeds a learning-to-rank model and a calibrated win-probability model, served by a nightly pipeline on ECS Fargate + Step Functions, an MLflow model registry and FastAPI on Lambda (~100 ms), with GitHub Actions CI/CD and drift monitoring — live web app and public API.",
      es: "Sistema de ML en producción (equipo de 5) que cada mañana ordena los procesos abiertos de contratación pública de Colombia para ~37.400 empresas según su probabilidad de ganar. Un lakehouse en S3 + Iceberg construido con AWS Glue a partir de 9,4 millones de registros alimenta un modelo de learning-to-rank y un modelo calibrado de probabilidad de ganar, servidos por un pipeline nocturno en ECS Fargate + Step Functions, registro de modelos en MLflow y FastAPI en Lambda (~100 ms), con CI/CD en GitHub Actions y monitoreo de drift — aplicación web y API pública en línea.",
    },
    technologies: [
      "PySpark",
      "AWS Glue",
      "Iceberg",
      "LightGBM",
      "MLflow",
      "FastAPI",
      "Step Functions",
    ],
    code: "https://github.com/NicoHurtado/recomendador-secop",
    live: "https://main.d360gidrarcxt9.amplifyapp.com",
    stats: [
      { value: { en: "~37.4K", es: "~37,4 mil" }, label: { en: "companies ranked daily", es: "empresas rankeadas al día" } },
      { value: { en: "0.36 → 0.46", es: "0,36 → 0,46" }, label: { en: "NDCG@10", es: "NDCG@10" } },
      { value: { en: "0.88", es: "0,88" }, label: { en: "AUC, win probability", es: "AUC, prob. de ganar" } },
      { value: { en: "~$1.6", es: "~$1,6" }, label: { en: "USD per nightly run", es: "USD por corrida" } },
    ],
  },
  {
    name: "Agentics Architecture",
    kind: { en: "AI assistant for SMBs", es: "Asistente de IA para pymes" },
    description: {
      en: "Self-hosted AI agent operated over Telegram (voice and text), with an MCP tool layer for email, documents, spreadsheets and calendars — it knows the business and acts on its tools. Multi-tenant deployment with isolated per-client instances.",
      es: "Agente de IA autoalojado que se opera por Telegram (voz y texto), con una capa de herramientas MCP para correo, documentos, hojas de cálculo y calendarios — conoce el negocio y actúa sobre sus herramientas. Despliegue multi-tenant con instancias aisladas por cliente.",
    },
    technologies: ["AI Agents", "MCP", "Telegram Bot API", "Docker", "Multi-tenant"],
    live: "https://agentsarch.com",
  },
  {
    name: "Medellín Travel Transportes",
    kind: { en: "Booking platform & CRM", es: "Plataforma de reservas y CRM" },
    description: {
      en: "The full digital operation of a transport & tourism agency handling up to 1,000 bookings a month: public booking site with online payments, co-branded partner pages, an admin CRM for reservations, drivers and partners, automated notifications, and a WhatsApp AI agent that quotes, books and collects payment end to end.",
      es: "Toda la operación digital de una agencia de transporte y turismo con hasta 1.000 reservas al mes: sitio público de reservas con pagos en línea, páginas co-branded para aliados, un CRM administrativo para reservas, conductores y aliados, notificaciones automáticas y un agente de IA en WhatsApp que cotiza, reserva y cobra de principio a fin.",
    },
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "n8n", "AI Agent"],
    code: "https://github.com/NicoHurtado/tmt-crm-platform",
    live: "https://www.medellintransportes.com/",
  },
  {
    name: "Cursia Enterprise",
    kind: { en: "AI corporate training", es: "Capacitación corporativa con IA" },
    description: {
      en: "B2B corporate training platform with AI-generated custom courses, open-ended AI evaluation, an admin panel, client dashboard, and an employee view with quizzes and certificates.",
      es: "Plataforma B2B de capacitación corporativa con cursos a la medida generados con IA, evaluación abierta con IA, panel de administración, dashboard para clientes y una vista para empleados con quizzes y certificados.",
    },
    technologies: ["Next.js 15", "TypeScript", "Prisma", "PostgreSQL", "NextAuth", "LLMs"],
    code: "https://github.com/saldaf10/cursia-enterprise",
    live: "https://cursia-enterprise.vercel.app",
  },
  {
    name: "Fleet Compliance App",
    kind: { en: "FUEC contract management", es: "Gestión de contratos FUEC" },
    description: {
      en: "Internal web app that keeps a transport fleet legally compliant: issues digitally signed FUEC contracts as PDFs, tracks driver and vehicle documents with automated expiry alerts, with access-code authentication and an admin panel. In daily use, 100% adherence to standards.",
      es: "Aplicación interna que mantiene una flota de transporte al día con la normativa: genera contratos FUEC firmados digitalmente en PDF, controla los documentos de conductores y vehículos con alertas automáticas de vencimiento, con autenticación por código de acceso y panel de administración. En uso diario, 100% de cumplimiento.",
    },
    technologies: ["Python", "FastAPI", "PostgreSQL", "PDF signing"],
    code: "https://github.com/NicoHurtado/FUEC_TMT",
    live: "https://fuec-tmt.onrender.com/auth/login",
  },
  {
    name: "Finance Manager",
    kind: { en: "Personal finance PWA", es: "PWA de finanzas personales" },
    description: {
      en: "Personal finance PWA to track expenses, income and accounts (debit, credit, fixed income & investments), with savings goals, net-worth tracking, quick keypad entry and visual analytics.",
      es: "PWA de finanzas personales para registrar gastos, ingresos y cuentas (débito, crédito, renta fija e inversiones), con metas de ahorro, patrimonio neto, registro rápido con teclado numérico y análisis visual.",
    },
    technologies: ["Next.js", "TypeScript", "MongoDB", "PWA"],
    code: "https://github.com/NicoHurtado/Finance",
    live: "https://coffee-liart-one.vercel.app/",
  },
];

// Local description overrides for live GitHub repos, in both languages.
// Keyed by repo name (lower-case). Fills in or improves missing/weak GitHub
// descriptions so the projects feed reads clearly in either language.
export const repoDescriptions: Record<string, Localized<string>> = {
  "diabetes-risk-prediction": {
    en: "Screening model that estimates prediabetes/diabetes risk from 21 self-reported health indicators (CDC BRFSS, 253K people) — ROC-AUC 0.82, recall 0.75.",
    es: "Modelo de tamizaje que estima el riesgo de prediabetes/diabetes a partir de 21 indicadores de salud auto-reportados (CDC BRFSS, 253 mil personas) — ROC-AUC 0,82, recall 0,75.",
  },
  "alm-proc-g-datos": {
    en: "Medallion lakehouse (bronze, silver, gold) on Athena + Iceberg over 1.29M SECOP II records, plus a streaming pipeline: IoT Core → SQS → Lambda → DynamoDB.",
    es: "Lakehouse medallón (bronce, plata, oro) en Athena + Iceberg sobre 1,29 millones de registros de SECOP II, más un pipeline de streaming: IoT Core → SQS → Lambda → DynamoDB.",
  },
  tacticos: {
    en: "Website for Tácticos, built with React and TypeScript on Cloudflare Workers.",
    es: "Sitio web de Tácticos, construido con React y TypeScript sobre Cloudflare Workers.",
  },
  document_management_crm: {
    en: "Academic platform to manage an institute's students and teachers: schedules, class lists, records and grades.",
    es: "Plataforma académica para gestionar estudiantes y profesores de un instituto: horarios, listas, información y notas.",
  },
  "proyecto-etl-bigdata": {
    en: "Big data ETL pipeline that ingests, cleans, and transforms large datasets for downstream analytics.",
    es: "Pipeline ETL de big data que ingiere, limpia y transforma grandes volúmenes de datos para análisis posteriores.",
  },
  grpc_gateway_client: {
    en: "gRPC gateway and client demonstrating service-to-service communication with Protocol Buffers.",
    es: "Gateway y cliente gRPC que muestran comunicación entre servicios con Protocol Buffers.",
  },
  "satellite-tracker": {
    en: "Real-time satellite tracking service that computes orbital positions and passes, built in Go.",
    es: "Servicio de seguimiento de satélites en tiempo real que calcula posiciones orbitales y pasos, hecho en Go.",
  },
  data_sandbox: {
    en: "Collection of data analysis and exploration experiments in Python.",
    es: "Colección de experimentos de análisis y exploración de datos en Python.",
  },
  route_optimizer: {
    en: "Route optimization tool that computes efficient delivery and travel paths over a set of stops.",
    es: "Herramienta de optimización de rutas que calcula recorridos eficientes de entrega y viaje entre varias paradas.",
  },
  "spotify-analysis": {
    en: "Data analysis of personal Spotify listening history, surfacing trends in artists, genres, and habits.",
    es: "Análisis del historial personal de Spotify que revela tendencias de artistas, géneros y hábitos.",
  },
  nlp_api: {
    en: "REST API exposing natural language processing tasks such as text classification and analysis.",
    es: "API REST que expone tareas de procesamiento de lenguaje natural como clasificación y análisis de texto.",
  },
  ds_salary_prediction: {
    en: "Machine learning model that predicts data science salaries from role and experience features.",
    es: "Modelo de machine learning que predice salarios en ciencia de datos a partir del cargo y la experiencia.",
  },
  deep_reinforcement_learning: {
    en: "Deep reinforcement learning agents trained to solve control and game environments.",
    es: "Agentes de aprendizaje por refuerzo profundo entrenados para resolver entornos de control y juegos.",
  },
  ai_chatbot: {
    en: "Conversational AI chatbot built in Python with natural language understanding.",
    es: "Chatbot conversacional de IA en Python con comprensión de lenguaje natural.",
  },
  knn_from_scratch: {
    en: "K-Nearest Neighbors classifier implemented from scratch to illustrate the algorithm's internals.",
    es: "Clasificador K-Nearest Neighbors implementado desde cero para mostrar cómo funciona el algoritmo por dentro.",
  },
  live_face_recognition: {
    en: "Real-time face recognition from a live webcam feed using computer vision.",
    es: "Reconocimiento facial en tiempo real desde la cámara web con visión por computador.",
  },
  ai_text_generation: {
    en: "Neural text generation model that produces coherent text from a trained language model.",
    es: "Modelo neuronal de generación de texto que produce texto coherente a partir de un modelo de lenguaje entrenado.",
  },
  ai_car_simulation: {
    en: "Self-driving car simulation where an AI agent learns to navigate a track.",
    es: "Simulación de un carro autónomo donde un agente de IA aprende a recorrer una pista.",
  },
  fake_news_classification: {
    en: "NLP classifier that labels news articles as real or fake using machine learning.",
    es: "Clasificador de NLP que etiqueta noticias como reales o falsas con machine learning.",
  },
  object_localization_tf: {
    en: "TensorFlow model that detects and localizes objects within images via bounding boxes.",
    es: "Modelo en TensorFlow que detecta y localiza objetos en imágenes con cajas delimitadoras.",
  },
  nn_from_scratch: {
    en: "Neural network built from scratch in NumPy to demonstrate forward and backpropagation.",
    es: "Red neuronal construida desde cero en NumPy para mostrar la propagación hacia adelante y hacia atrás.",
  },
  brain_tumor_detector: {
    en: "Deep learning app that classifies brain X-ray images as healthy or tumorous via a neural network.",
    es: "Aplicación de deep learning que clasifica imágenes de rayos X del cerebro como sanas o con tumor usando una red neuronal.",
  },
};

/** The feed description for a repo in the given language. */
export function repoDescription(
  name: string,
  fallback: string | null,
  lang: Lang
): string | null {
  return repoDescriptions[name.toLowerCase()]?.[lang] ?? fallback;
}

// Repos excluded from the live GitHub feed (already highlighted or hidden).
// Old names are kept so a rename back never makes a duplicate appear.
export const excludedRepos: string[] = [
  "wisemotors",
  "NicoHurtado",
  "Portfolio",
  "portfolio-v2",
  "nicolas-portfolio",
  "Concurrency",
  "price-byte",
  "recomendador-secop",
  "agentsarch-landing",
  "tmt-crm-platform",
  "MedellinTravelTransportes",
  "FUEC_TMT",
  "cursia-enterprise",
  "Finance",
  "coffee",
];
