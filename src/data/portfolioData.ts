// src/data/portfolioData.ts

export const PERSONAL_INFO = {
  name: "Immanuel Tampubolon",
  role: "Software Engineer & AI Enthusiast",
  subRole: "DevOps & Cloud Practitioner",
  status: "Open for Internship & Full-time Roles",
  location: "Indonesia",
  bio: "Mahasiswa / Fresh Graduate yang berfokus pada pengembangan perangkat lunak modern, integrasi model AI/LLM ke aplikasi web, dan otomasi deployment menggunakan Docker & CI/CD.",
  resumeUrl: "/resume.pdf", // Taruh file CV kamu di folder public/resume.pdf nanti
  socials: {
    github: "https://github.com/immanueltampubolon594",
    linkedin: "https://linkedin.com/in/immanueltampubolon594",
    email: "mailto:immanueltampubolon594@gmail.com",
  },
};

export const NAV_ITEMS = [
  { id: "about", label: "About", icon: "User" },
  { id: "projects", label: "Projects", icon: "FolderGit2" },
  { id: "skills", label: "Skills", icon: "Cpu" },
  { id: "experience", label: "Experience", icon: "Briefcase" },
  { id: "contact", label: "Contact", icon: "Mail" },
];

export const SKILLS_DATA = [
  {
    category: "AI & Machine Learning",
    description: "Model integration, prompt engineering, vector search",
    items: ["Python", "FastAPI", "LangChain", "Qdrant Vector DB", "HuggingFace", "PyTorch Basics"],
  },
  {
    category: "Software Engineering",
    description: "Modern web apps, state management, REST API",
    items: ["Next.js (App Router)", "TypeScript", "React", "Tailwind CSS", "Node.js", "PostgreSQL"],
  },
  {
    category: "DevOps & Infrastructure",
    description: "Containerization, pipeline automation, web server",
    items: ["Docker", "Kubernetes Basics", "GitHub Actions CI/CD", "Linux/Bash", "Nginx", "Vercel / Cloud Deploy"],
  },
];

export const PROJECTS_DATA = [
  {
    title: "CyberGuard AI (Thesis Project)",
    category: "AI & Speech Processing • Jan 2026 – Present",
    description: "AI-generated speech and fraud detection in Indonesian voice messages using PyTorch, XLS-R 300M, AASIST, Whisper, and Cohere embeddings with pgvector retrieval.",
    tech: ["PyTorch", "XLS-R 300M", "FastAPI", "LangChain", "Supabase", "Next.js"],
    github: "https://github.com/immanueltampubolon594",
    demo: "https://github.com/immanueltampubolon594",
  },
  {
    title: "VeriClaim AI",
    category: "Multimodal RAG Fact-Checker • Nov 2026",
    description: "Fact-checker for Indonesian hoaxes that splits compound claims into atomic sub-claims under Pydantic v2 schema with two-stage retrieval (bi-encoder & cross-encoder).",
    tech: ["Python", "FastAPI", "LangChain", "Groq LLM", "Qdrant", "EasyOCR"],
    github: "https://github.com/immanueltampubolon594",
    demo: "https://github.com/immanueltampubolon594",
  },
  {
    title: "OmniPresence-AI",
    category: "Real-time CCTV Analytics • Oct 2026",
    description: "Decoupled capture, inference, and broadcast using Redis Streams across multiple CCTV feeds with YOLOv8n-pose and ByteTrack for desk occupancy and posture scoring.",
    tech: ["Python", "FastAPI", "YOLOv8", "OpenCV", "Redis", "SQLite"],
    github: "https://github.com/immanueltampubolon594",
    demo: "https://github.com/immanueltampubolon594",
  },
  {
    title: "Sentinel",
    category: "Autonomous Self-Correcting Agent • Feb 2026",
    description: "AI coding agent that reads code, generates bug fixes via an LLM, then verifies them by running pytest in an isolated Python sandbox — retrying automatically until tests pass, with RAG for cross-file context.",
    tech: ["Python", "FastAPI", "Gemini", "RAG", "pytest", "Next.js"],
    github: "https://github.com/immanueltampubolon594",
    demo: "https://github.com/immanueltampubolon594",
  },
];

export const JOURNEY_DATA = [
  {
    period: "2021 - Sekarang",
    role: "Mahasiswa Teknik Informatika / Ilmu Komputer",
    institution: "Universitas Kamu",
    description: "Fokus mendalami arsitektur software, kecerdasan buatan, dan komputasi awan. Aktif dalam berbagai proyek mandiri dan lab.",
  },
  // Tambahkan sertifikasi atau magang kamu di sini
];

export interface PipelineStep {
  step: string;
  name: string;
  detail: string;
}

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    step: "01",
    name: "Design & Prototype",
    detail: "Menentukan arsitektur, skema data, dan alur AI sebelum menulis kode.",
  },
  {
    step: "02",
    name: "Build & Integrate",
    detail: "Membangun backend FastAPI dan frontend Next.js, mengintegrasikan model LLM/RAG.",
  },
  {
    step: "03",
    name: "Containerize & Deploy",
    detail: "Mengemas dengan Docker lalu deploy via CI/CD ke cloud (Vercel / Railway).",
  },
  {
    step: "04",
    name: "Monitor & Evaluate",
    detail: "Memantau performa dan kualitas output dengan tracing serta evaluasi otomatis.",
  },
];

export interface SystemStackPillar {
  layer: string;
  techs: string[];
}

export const SYSTEM_STACK: SystemStackPillar[] = [
  {
    layer: "AI / ML Layer",
    techs: ["Python", "FastAPI", "LangChain", "HuggingFace", "Qdrant"],
  },
  {
    layer: "Application Layer",
    techs: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Node.js"],
  },
  {
    layer: "Infra / DevOps Layer",
    techs: ["Docker", "GitHub Actions", "Nginx", "Linux", "Vercel"],
  },
];