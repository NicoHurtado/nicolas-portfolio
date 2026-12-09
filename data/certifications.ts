import type { Localized } from "@/lib/i18n";

export type Certification = {
  title: string;
  provider: string;
  year: number;
  topics: Localized<string>;
  certificate: string;
  category: CertCategory;
};

export type CertCategory =
  | "AI & ML"
  | "Data Science"
  | "Backend & Cloud"
  | "Computer Science";

export const certCategories: CertCategory[] = [
  "AI & ML",
  "Data Science",
  "Backend & Cloud",
  "Computer Science",
];

export const certCategoryLabels: Localized<Record<CertCategory, string>> = {
  en: {
    "AI & ML": "AI & ML",
    "Data Science": "Data Science",
    "Backend & Cloud": "Backend & Cloud",
    "Computer Science": "Computer Science",
  },
  es: {
    "AI & ML": "IA y ML",
    "Data Science": "Ciencia de datos",
    "Backend & Cloud": "Backend y nube",
    "Computer Science": "Ciencias de la computación",
  },
};

export const certifications: Certification[] = [
  {
    title: "Generative AI Language Modeling with Transformers",
    provider: "IBM",
    year: 2025,
    topics: { en: "PyTorch, positional encoding, GPT, BERT", es: "PyTorch, codificación posicional, GPT, BERT" },
    certificate: "https://coursera.org/share/e2c2bd4538b8f145a05a5bda27b7ae44",
    category: "AI & ML",
  },
  {
    title: "Applied Machine Learning in Python",
    provider: "University of Michigan",
    year: 2025,
    topics: { en: "Scikit-Learn, regression, ML algorithms", es: "Scikit-Learn, regresión, algoritmos de ML" },
    certificate: "https://coursera.org/share/7b8c12957f493b9e02a50c8ada32f9b8",
    category: "AI & ML",
  },
  {
    title: "AI Workflow: Enterprise Model Deployment",
    provider: "IBM",
    year: 2025,
    topics: { en: "AI, machine learning, Python, information engineering", es: "IA, machine learning, Python, ingeniería de información" },
    certificate: "https://coursera.org/share/5398863c15cb7b710b22581b38aebeae",
    category: "AI & ML",
  },
  {
    title: "Predictive Modeling & Regression Analysis",
    provider: "UC Irvine",
    year: 2025,
    topics: { en: "Decision trees, random forests, SVMs", es: "Árboles de decisión, random forests, SVM" },
    certificate: "https://coursera.org/share/65f980f95671f0b277f5268a68ba08be",
    category: "AI & ML",
  },
  {
    title: "Machine Learning with Python",
    provider: "IBM",
    year: 2024,
    topics: { en: "Regression, clustering, classification, scikit-learn", es: "Regresión, clustering, clasificación, scikit-learn" },
    certificate: "https://coursera.org/share/86f6b72e9481c60d6ea413374c234156",
    category: "AI & ML",
  },
  {
    title: "Data Scientist with Python",
    provider: "Datacamp",
    year: 2024,
    topics: { en: "Comprehensive data science career track", es: "Ruta completa de carrera en ciencia de datos" },
    certificate:
      "https://www.datacamp.com/completed/statement-of-accomplishment/track/1f0f37ce99a5f1aa509209dab06758920a5d578a",
    category: "Data Science",
  },
  {
    title: "Data Science for Agile Decision-Making",
    provider: "Duke University",
    year: 2025,
    topics: { en: "Turning data into insights, decision-making with AI", es: "Convertir datos en insights, toma de decisiones con IA" },
    certificate: "https://coursera.org/share/afb415199338d5afdca91137db5e4231",
    category: "Data Science",
  },
  {
    title: "Python & Statistics for Financial Analysis",
    provider: "HKUST",
    year: 2025,
    topics: { en: "Financial analysis, data visualization, statistics", es: "Análisis financiero, visualización de datos, estadística" },
    certificate: "https://coursera.org/share/a59bb3001a8cc7cd0451ae03dfef9a8b",
    category: "Data Science",
  },
  {
    title: "Data Visualization with Python",
    provider: "IBM",
    year: 2024,
    topics: { en: "Matplotlib, Dash, dashboards and charts", es: "Matplotlib, Dash, dashboards y gráficos" },
    certificate: "https://coursera.org/share/a9f14de86b5d9c5fa60af33e0c4757b0",
    category: "Data Science",
  },
  {
    title: "Business Analytics",
    provider: "Campus BBVA",
    year: 2025,
    topics: { en: "Data-driven project phases and job profiles", es: "Fases de proyectos basados en datos y perfiles de cargo" },
    certificate: "https://coursera.org/share/32471d9bfc6428968d07bc8439d4a32e",
    category: "Data Science",
  },
  {
    title: "Architecting Solutions on AWS",
    provider: "AWS",
    year: 2025,
    topics: { en: "Software architecture, data management, cloud computing", es: "Arquitectura de software, gestión de datos, computación en la nube" },
    certificate: "https://coursera.org/share/e7203379e21e65576ba987e2cad35cc3",
    category: "Backend & Cloud",
  },
  {
    title: "Cloud Data Engineering",
    provider: "Duke University",
    year: 2025,
    topics: { en: "Data management, DevOps, AWS, big data", es: "Gestión de datos, DevOps, AWS, big data" },
    certificate: "https://coursera.org/share/d790b3546ac9b46cd9e1bb9dff033aaa",
    category: "Backend & Cloud",
  },
  {
    title: "Serverless Architectures on AWS",
    provider: "AWS",
    year: 2025,
    topics: { en: "EventBridge, SNS, event-driven architectures, CloudFormation", es: "EventBridge, SNS, arquitecturas orientadas a eventos, CloudFormation" },
    certificate: "https://coursera.org/share/a3787115f66d8d60a0fe0f82ca6e8267",
    category: "Backend & Cloud",
  },
  {
    title: "Mastering REST APIs with FastAPI",
    provider: "Packt",
    year: 2025,
    topics: { en: "FastAPI, deployment, CI, authentication, logging", es: "FastAPI, despliegue, CI, autenticación, logging" },
    certificate: "https://coursera.org/share/2d9bbf21e48a3e6bed518b3a327469f4",
    category: "Backend & Cloud",
  },
  {
    title: "APIs",
    provider: "Meta",
    year: 2025,
    topics: { en: "REST APIs, filtering, authentication, serializers", es: "APIs REST, filtrado, autenticación, serializadores" },
    certificate: "https://coursera.org/share/4169660d9e1e20d0e4074d70af428464",
    category: "Backend & Cloud",
  },
  {
    title: "MongoDB Schema Design Patterns",
    provider: "MongoDB",
    year: 2025,
    topics: { en: "Schema design patterns, antipatterns, performance optimization", es: "Patrones de diseño de esquemas, antipatrones, optimización de rendimiento" },
    certificate:
      "https://www.credly.com/badges/fc8db647-d1ae-4eff-9016-17458d4b1f46/linked_in_profile",
    category: "Backend & Cloud",
  },
  {
    title: "Docker Fundamentals",
    provider: "LearnKartS",
    year: 2025,
    topics: { en: "Containerization, Docker, Mirantis, microservices", es: "Contenedores, Docker, Mirantis, microservicios" },
    certificate: "https://coursera.org/share/897a1f168e7544bc706194a0f845f287",
    category: "Backend & Cloud",
  },
  {
    title: "MongoDB Data Modeling Path",
    provider: "MongoDB",
    year: 2024,
    topics: { en: "MongoDB data modeling best practices", es: "Buenas prácticas de modelado de datos en MongoDB" },
    certificate: "https://learn.mongodb.com/c/bF4yYciaTwWXOufuA-fvZg",
    category: "Backend & Cloud",
  },
  {
    title: "Databases & SQL for Data Science",
    provider: "IBM",
    year: 2024,
    topics: { en: "RDBMS, cloud databases, Jupyter, SQL", es: "RDBMS, bases de datos en la nube, Jupyter, SQL" },
    certificate: "https://coursera.org/share/2521be15e1f3be2bbcde1519d4ba742b",
    category: "Backend & Cloud",
  },
  {
    title: "Java: Algorithms",
    provider: "Codio",
    year: 2025,
    topics: { en: "Searching, sorting, recursion, dynamic programming", es: "Búsqueda, ordenamiento, recursión, programación dinámica" },
    certificate: "https://coursera.org/share/42d73c6157472f1bb52d61697236644d",
    category: "Computer Science",
  },
  {
    title: "Java: Linear Data Structures and Trees",
    provider: "Codio",
    year: 2025,
    topics: { en: "Binary trees, linked lists, priority queues", es: "Árboles binarios, listas enlazadas, colas de prioridad" },
    certificate: "https://coursera.org/share/cfe5e1db2f660b8feecc608c2671351d",
    category: "Computer Science",
  },
];
