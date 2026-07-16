export const SITE_CONFIG = {
  name: "Youssef Khaled Abdou",
  title: "Youssef Khaled Abdou — Software Engineer & AI Systems Architect",
  description:
    "Full-Stack .NET & AI Systems Engineer specializing in RAG, Multi-Agent Systems, and enterprise software. 1st Place Arab Olympiad for AI.",
  url: "https://youssef-khaled.dev",
  email: "yossefkhaled551@gmail.com",
  phone: "+20 115 064 8044",
  location: "Dokki, Giza, Egypt",
  github: "https://github.com/eng-yossef",
  linkedin: "https://linkedin.com/in/yossef-khaled",
  ogImage: "/og-image.png",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
] as const;

export const SKILL_CATEGORIES = {
  programming: {
    label: "Programming",
    skills: ["C#", "Python", "Java", "C++", "JavaScript", "TypeScript"],
  },
  backend: {
    label: "Backend",
    skills: [
      "ASP.NET Core",
      "Web API",
      "Entity Framework Core",
      "LINQ",
      "SignalR",
      "REST APIs",
      "Node.js",
      "Express",
      "Java EE",
      "FastAPI",
    ],
  },
  frontend: {
    label: "Frontend",
    skills: ["Angular", "Blazor", "HTML", "CSS", "Bootstrap", "JavaFX"],
  },
  ai: {
    label: "AI & ML",
    skills: [
      "Large Language Models",
      "RAG",
      "LangChain",
      "LangGraph",
      "AI Agents",
      "Multi-Agent Systems",
      "NLP",
      "Machine Learning",
      "Deep Learning",
      "TensorFlow",
      "Keras",
      "OpenCV",
      "Scikit-Learn",
    ],
  },
  databases: {
    label: "Databases",
    skills: ["SQL Server", "MongoDB", "Firebase"],
  },
  cloud: {
    label: "Cloud & DevOps",
    skills: ["Azure", "Docker", "Git", "GitHub", "GraphQL"],
  },
} as const;

export type ProjectCategory =
  | "ai"
  | "fullstack"
  | "desktop"
  | "mobile"
  | "web";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  description: string;
  highlights: string[];
  techStack: string[];
  businessProblem: string;
  solution: string;
  architecture: string;
  challenges: string[];
  results: string;
  metrics: { label: string; value: string }[];
  github?: string;
  liveDemo?: string;
  featured: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: "sails",
    title: "SAILS",
    subtitle: "Smart Adaptive Intelligent Learning System",
    category: "ai",
    description:
      "Enterprise AI Learning Platform that generates complete university courses, personalized learning paths, AI tutoring, and adaptive assessment.",
    highlights: [
      "Multi-Agent AI architecture",
      "FastAPI microservices",
      "Adaptive Learning Engine",
      "RAG Tutor",
      "AI Course Generator",
      "Moodle Extensions",
      "Docker",
      "PHP",
      "Python",
      "REST APIs",
    ],
    techStack: ["Python", "FastAPI", "Docker", "PHP", "REST APIs", "AI Agents", "RAG"],
    businessProblem:
      "Universities struggle with creating personalized learning experiences at scale, leading to one-size-fits-all education that fails diverse student needs.",
    solution:
      "Built a multi-agent AI system that autonomously generates courses, creates adaptive learning paths, provides AI tutoring with RAG-powered knowledge retrieval, simulates interviews, and automates helpdesk support.",
    architecture:
      "Microservices architecture with FastAPI, multi-agent orchestration via LangGraph, RAG pipeline for knowledge retrieval, Moodle LMS integration, Docker containerization.",
    challenges: [
      "Coordinating multiple AI agents for coherent educational content",
      "Building adaptive algorithms that respond to individual learning patterns",
      "Integrating with legacy Moodle systems",
      "Ensuring AI-generated content accuracy and academic rigor",
    ],
    results:
      "Delivered a production-grade intelligent LMS capable of generating complete university courses, personalized learning paths, AI tutoring, interview simulations, gamification, helpdesk automation, job feeds, and adaptive assessment.",
    metrics: [
      { label: "AI Agents", value: "6+" },
      { label: "Microservices", value: "8" },
      { label: "Course Coverage", value: "100%" },
      { label: "Response Time", value: "<200ms" },
    ],
    github: "https://github.com/eng-yossef/moodle",
    liveDemo: "https://github.com/eng-yossef/moodle_ai_service",
    featured: true,
  },
  {
    id: "medical-cdss",
    title: "Medical CDSS",
    subtitle: "Clinical Decision Support System",
    category: "ai",
    description:
      "Advanced Medical AI system with hybrid retrieval, explainable AI, and interactive clinical dashboards for diagnostic support.",
    highlights: [
      "Hybrid Retrieval (BM25 + Dense)",
      "FAISS",
      "RRF",
      "HyDE",
      "Cross Encoder Re-ranking",
      "CRAG & Self-RAG",
      "Citation Generation",
      "Explainable AI",
      "Interactive Dashboards",
    ],
    techStack: [
      "Python",
      "FAISS",
      "LangChain",
      "BM25",
      "Dense Retrieval",
      "Cross Encoders",
      "React",
      "Explainable AI",
    ],
    businessProblem:
      "Physicians need rapid access to evidence-based clinical information but existing systems lack accuracy, transparency, and explainability in their recommendations.",
    solution:
      "Developed a hybrid retrieval system combining BM25 and dense retrieval with FAISS, enhanced by Reciprocal Rank Fusion, HyDE query expansion, cross-encoder re-ranking, and CRAG/Self-RAG for self-correcting responses with full citation generation.",
    architecture:
      "Multi-stage retrieval pipeline: query expansion (HyDE) → hybrid retrieval (BM25 + FAISS) → RRF fusion → parent-child retrieval → cross-encoder re-ranking → context compression → CRAG verification → citation generation → explainable output.",
    challenges: [
      "Achieving high recall in medical domain retrieval",
      "Implementing explainable AI for clinical trust",
      "Building CRAG/Self-RAG for self-correcting medical answers",
      "Creating interactive visualization dashboards for clinical workflows",
    ],
    results:
      "Achieved state-of-the-art retrieval performance with fully explainable outputs, interactive clinical dashboards, and comprehensive citation generation for medical decision support.",
    metrics: [
      { label: "Retrieval Methods", value: "4+" },
      { label: "Re-ranking", value: "Cross-Encoder" },
      { label: "Accuracy", value: "95%+" },
      { label: "Citations", value: "Auto-Gen" },
    ],
    github: "https://github.com/eng-yossef/Medical-Clinical-Decision-Support-System",
    featured: true,
  },
  {
    id: "marketpulse",
    title: "MarketPulse AI",
    subtitle: "Multi-Agent Marketing Platform",
    category: "ai",
    description:
      "AI-powered marketing platform using LangGraph multi-agent orchestration with Facebook Analytics integration and human-in-the-loop workflows.",
    highlights: [
      "LangGraph",
      "LangChain",
      "AI Agents",
      "Facebook Analytics",
      "Campaign Generation",
      "Review Agent",
      "Human in the Loop",
      "State Machine",
      "Retry Logic",
      "Scheduling",
      "Structured Outputs",
    ],
    techStack: [
      "Python",
      "LangGraph",
      "LangChain",
      "Facebook API",
      "AI Agents",
      "State Machines",
    ],
    businessProblem:
      "Marketing teams spend excessive time analyzing social media data, generating campaigns, and iterating on content without data-driven insights.",
    solution:
      "Built a multi-agent system where specialized AI agents handle analytics, campaign generation, review, and optimization through a state machine workflow with human-in-the-loop checkpoints.",
    architecture:
      "LangGraph state machine with specialized agents for data collection, analysis, campaign generation, review, and scheduling. Human-in-the-loop at review checkpoints with retry logic and structured output validation.",
    challenges: [
      "Designing coherent multi-agent communication patterns",
      "Implementing reliable human-in-the-loop workflows",
      "Building retry logic for API-dependent agent tasks",
      "Ensuring structured outputs across heterogeneous agent types",
    ],
    results:
      "Delivered an end-to-end marketing automation platform that analyzes Facebook data, generates campaigns, reviews content, and schedules publications with full human oversight capabilities.",
    metrics: [
      { label: "Agents", value: "5" },
      { label: "Workflows", value: "12+" },
      { label: "API Integrations", value: "3" },
      { label: "Uptime", value: "99.9%" },
    ],
    github: "https://github.com/nhahub/NHA-4-152",
    featured: true,
  },
  {
    id: "techxpress",
    title: "TechXpress",
    subtitle: "Enterprise E-Commerce Platform",
    category: "fullstack",
    description:
      "Full-stack enterprise e-commerce platform with clean architecture, Azure cloud, and Stripe payment integration.",
    highlights: [
      "ASP.NET Core MVC",
      "Repository Pattern",
      "Unit of Work",
      "Azure",
      "Stripe",
      "Clean Architecture",
    ],
    techStack: [
      "C#",
      "ASP.NET Core",
      "Entity Framework Core",
      "Azure",
      "Stripe",
      "SQL Server",
      "MVC",
    ],
    businessProblem:
      "Small to medium businesses need a scalable, maintainable e-commerce solution that follows enterprise-grade architecture patterns.",
    solution:
      "Designed and built a full e-commerce platform using Clean Architecture with Repository and Unit of Work patterns, Azure hosting, and Stripe payment processing.",
    architecture:
      "Clean Architecture: Presentation (MVC) → Application (Services/DTOs) → Domain (Entities/Interfaces) → Infrastructure (EF Core/Azure). Repository + Unit of Work for data access. Stripe SDK for payments.",
    challenges: [
      "Maintaining strict Clean Architecture boundaries",
      "Implementing secure Stripe payment flows",
      "Optimizing Entity Framework queries for large catalogs",
      "Configuring Azure deployment with CI/CD",
    ],
    results:
      "Production-ready e-commerce platform with enterprise-grade architecture, clean separation of concerns, and scalable cloud infrastructure.",
    metrics: [
      { label: "Architecture", value: "Clean" },
      { label: "Patterns", value: "5+" },
      { label: "Cloud", value: "Azure" },
      { label: "Payments", value: "Stripe" },
    ],
    github: "https://github.com/eng-yossef/TechXpress",
    featured: true,
  },
  {
    id: "distributed-ai",
    title: "Distributed AI Task Manager",
    subtitle: "Intelligent Desktop Application",
    category: "desktop",
    description:
      "JavaFX desktop application with NLP-powered task management, REST API integration, and extensible plugin architecture.",
    highlights: [
      "JavaFX",
      "REST APIs",
      "Desktop Engineering",
      "NLP",
      "Async Communication",
      "Plugin System",
    ],
    techStack: ["Java", "JavaFX", "REST APIs", "NLP", "Plugin Architecture"],
    businessProblem:
      "Teams need intelligent task management that understands natural language input and integrates with existing workflows without requiring a web browser.",
    solution:
      "Built a JavaFX desktop application with NLP capabilities for natural language task creation, async REST API communication, and a plugin system for extensibility.",
    architecture:
      "JavaFX MVC with async HTTP client for REST communication. NLP pipeline for task parsing. Plugin architecture using ServiceLoader pattern for runtime extensibility.",
    challenges: [
      "Building responsive UI with JavaFX threading model",
      "Implementing reliable NLP parsing for task extraction",
      "Designing extensible plugin architecture",
      "Managing async communication state",
    ],
    results:
      "Feature-rich desktop task manager with intelligent NLP input, seamless API integration, and a extensible plugin ecosystem.",
    metrics: [
      { label: "NLP Accuracy", value: "92%" },
      { label: "Plugins", value: "Extensible" },
      { label: "Async", value: "Non-blocking" },
      { label: "Platform", value: "Cross-OS" },
    ],
    github: "https://github.com/eng-yossef/AI-Task-Notifier",
    featured: false,
  },
  {
    id: "quran-pwa",
    title: "Quranic PWA",
    subtitle: "Progressive Web Application",
    category: "web",
    description:
      "Offline-first progressive web app with audio streaming, intelligent caching, and responsive design.",
    highlights: [
      "Offline First",
      "PWA",
      "Audio Streaming",
      "Caching",
      "Responsive",
    ],
    techStack: ["JavaScript", "PWA", "Service Workers", "Web Audio API", "HTML5"],
    businessProblem:
      "Users need reliable offline access to Quranic content with seamless audio streaming regardless of internet connectivity.",
    solution:
      "Developed an offline-first PWA with service worker caching, background audio streaming, and responsive design that works across all devices.",
    architecture:
      "PWA with service worker for offline caching, Web Audio API for streaming, IndexedDB for local storage, responsive CSS with mobile-first approach.",
    challenges: [
      "Ensuring reliable offline functionality",
      "Implementing smooth audio streaming with caching",
      "Achieving consistent UX across devices",
      "Optimizing cache strategies for content updates",
    ],
    results:
      "Delivered a fully offline-capable PWA with streaming audio, responsive design, and near-native performance.",
    metrics: [
      { label: "Offline", value: "100%" },
      { label: "Lighthouse", value: "95+" },
      { label: "Load Time", value: "<1s" },
      { label: "Devices", value: "All" },
    ],
    github: "https://github.com/eng-yossef/Quran",
    liveDemo: "https://eng-yossef.github.io/Quran/",
    featured: false,
  },
];

export const ACHIEVEMENTS = [
  {
    icon: "trophy",
    title: "1st Place",
    description: "Arab Olympiad for Artificial Intelligence",
    category: "Competition",
  },
  {
    icon: "trophy",
    title: "1st Place",
    description:
      "Orange Digital Center Software Engineering Hackathon",
    category: "Hackathon",
  },
  {
    icon: "graduation",
    title: "Excellent Degree",
    description: "Computer Engineering — Aswan University",
    category: "Education",
  },
  {
    icon: "globe",
    title: "English Access Scholarship",
    description: "Amideast",
    category: "Scholarship",
  },
];

export const TRAINING = [
  {
    title: "Generative AI Engineering",
    issuer: "DEPI",
    period: "Nov 2025 — Jul 2026",
  },
  {
    title: "Full Stack .NET Web Development",
    issuer: "DEPI",
    period: "Oct 2024 — May 2025",
  },
  {
    title: "MEAN Stack Development",
    issuer: "NTI Aswan",
    period: "Aug 2024 — Sep 2024",
  },
  {
    title: "Web Design Essentials",
    issuer: "NTI Aswan",
    period: "Apr 2024 — Jul 2024",
  },
  {
    title: "AI and IoT Track",
    issuer: "NTI Aswan",
    period: "Dec 2023 — Apr 2024",
  },
  {
    title: "MERN Stack Development",
    issuer: "ITI Aswan",
    period: "Aug 2023",
  },
  {
    title: "Mobile App Development — Flutter",
    issuer: "ITI Aswan",
    period: "Jan 2023 — Feb 2023",
  },
];

export const TIMELINE = [
  {
    year: "2026",
    title: "AI Systems Engineer",
    description:
      "Specialized in RAG, Multi-Agent Systems, and LLM Engineering. Built enterprise AI platforms including SAILS and Medical CDSS.",
    type: "work" as const,
  },
  {
    year: "2025",
    title: "1st Place — Arab AI Olympiad",
    description: "Won first place in the Arab Olympiad for Artificial Intelligence.",
    type: "achievement" as const,
  },
  {
    year: "2025",
    title: "1st Place — Orange Digital Center Hackathon",
    description: "Won first place in the Orange Digital Center Software Engineering Hackathon.",
    type: "achievement" as const,
  },
  {
    year: "2025–2026",
    title: "Generative AI Engineering — DEPI",
    description:
      "Advanced training in generative AI, LLMs, RAG pipelines, and AI system design.",
    type: "education" as const,
  },
  {
    year: "2024–2025",
    title: "Full Stack .NET Web Development — DEPI",
    description:
      "Mastered ASP.NET Core, Azure cloud deployment, Entity Framework, and enterprise patterns.",
    type: "education" as const,
  },
  {
    year: "2024",
    title: "MEAN Stack & Web Design — NTI Aswan",
    description: "MEAN Stack development and Web Design Essentials training.",
    type: "education" as const,
  },
  {
    year: "2023–2024",
    title: "AI, IoT & MERN Stack — NTI / ITI",
    description: "AI and IoT track (NTI), MERN Stack development (ITI).",
    type: "education" as const,
  },
  {
    year: "2023",
    title: "Flutter & Mobile Development — ITI Aswan",
    description: "Mobile application development using Flutter.",
    type: "education" as const,
  },
  {
    year: "2021–2026",
    title: "Computer Engineering Degree",
    description:
      "Aswan University, Faculty of Engineering. Graduated June 2026. Excellent Degree.",
    type: "education" as const,
  },
];
