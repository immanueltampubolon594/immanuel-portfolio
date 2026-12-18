'use client';

import { useState } from 'react';
import {
  GitBranch,
  ArrowUpRight,
  Terminal,
  ZoomIn,
  X,
  Layers,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const projectsData = [
    {
    id: 'cyberguard',
    index: '01',
    title: 'CyberGuard AI',
    subtitle: 'AI Cybersecurity Platform + Voice Fraud Detection (TA)',
    category: 'AI SECURITY // RAG + VOICE AI',
    date: '2026',
    image: '/projects/cyberguard-1.png',
    images: [
      '/projects/cyberguard-1.png',
      '/projects/cyberguard-2.png',
      '/projects/cyberguard-3.png',
      '/projects/cyberguard-4.png',
      '/projects/cyberguard-5.png',
      '/projects/cyberguard-6.png',
      '/projects/cyberguard-7.png',
      '/projects/cyberguard-8.png',
      '/projects/cyberguard-9.png',
      '/projects/cyberguard-10.png',
      '/projects/cyberguard-11.png',
      '/projects/cyberguard-12.png',
      '/projects/cyberguard-13.png',
    ],
    description:
      'Platform keamanan siber berbasis AI yang memanfaatkan arsitektur Retrieval-Augmented Generation (RAG) untuk meningkatkan literasi keamanan siber lewat chatbot edukatif, verifikasi ancaman URL real-time, serta modul pembelajaran & kuis interaktif. Digabungkan dengan fokus Tugas Akhir: deteksi suara pada pesan suara berbahasa Indonesia yang mengklasifikasikan audio ke 4 kategori — asli/formal, asli/penipuan, palsu/formal, dan palsu/penipuan — untuk membedakan suara asli vs buatan AI sekaligus mengenali indikasi penipuan.',
    tech: ['Next.js', 'FastAPI', 'RAG / LangChain', 'XLS-R + AASIST', 'PyTorch', 'pgvector'],
    github: 'https://github.com',
    demo: 'https://demo.com',
    badge: 'Thesis Project',
  },
  {
    id: 'prometheus',
    index: '02',
    title: 'Prometheus',
    subtitle: 'Self Fine-Tuned 7B Developer Copilot with Verified Code',
    category: 'LLM FINE-TUNING // AI AGENT',
    date: '2026',
    image: '/projects/prometheus-1.png',
    images: [
      '/projects/prometheus-1.png',
      '/projects/prometheus-2.png',
      '/projects/prometheus-3.png',
      '/projects/prometheus-4.png',
      '/projects/prometheus-5.png',
      '/projects/prometheus-6.png',
      '/projects/prometheus-7.png',
      '/projects/prometheus-8.png',
      '/projects/prometheus-9.png',
      '/projects/prometheus-10.png',
      '/projects/prometheus-11.png',
    ],
    description:
      'Copilot developer berbasis LLM 7B (Qwen2.5-Coder-7B-Instruct) yang saya fine-tune sendiri dengan QLoRA di GPU NVIDIA H200 menggunakan ~488 ribu data: coding untuk menulis dan memperbaiki kode, penalaran bertahap untuk merancang sistem dan menganalisis error, serta pengetahuan umum agar penjelasannya mudah dipahami. Kode yang diminta pengguna diuji dulu sebelum diberikan: model penguji terpisah menulis tes tanpa melihat kode, model 7B menulis kode tanpa melihat tes, lalu hasilnya dijalankan di sandbox terisolasi (contoh: 9/9 tes lulus). Autonomous Integration Agent membaca dokumentasi API lewat RAG, menulis client integrasi, mengujinya ke mock API (BND Open Banking & KirimCepat Logistics), lalu memperbaiki error-nya sendiri sampai semua tes lulus. Dilengkapi analisis dokumen berbasis Qdrant untuk menjawab langsung dari PDF yang diunggah.',
    tech: ['Qwen2.5-Coder-7B', 'QLoRA', 'NVIDIA H200', 'FastAPI', 'Next.js', 'Qdrant / RAG'],
    github: 'https://github.com/immanueltampubolon594/prometheus-ai',
    demo: '',
    badge: 'Fine-Tuned LLM',
  },
   {
    id: 'vericlaim',
    index: '03',
    title: 'VeriClaim AI',
    subtitle: 'Multi-Source RAG Fact-Checker & Media Literacy Platform',
    category: 'MULTIMODAL RAG // FACT-CHECK',
    date: '2026',
    image: '/projects/vericlaim-1.png',
    images: [
      '/projects/vericlaim-1.png',
      '/projects/vericlaim-2.png',
      '/projects/vericlaim-3.png',
      '/projects/vericlaim-4.png',
      '/projects/vericlaim-5.png',
      '/projects/vericlaim-6.png',
    ],
    description:
      'Platform fact-checking berbasis RAG multi-sumber untuk mendeteksi hoaks & berita menyesatkan berbahasa Indonesia. Alih-alih label benar/salah sederhana, sistem memecah klaim majemuk menjadi sub-klaim atomik, menarik bukti lewat retrieval dua tahap (bi-encoder → cross-encoder reranking) dari korpus TurnBackHoax + pencarian web langsung, lalu menghasilkan verdict terstruktur (BENAR / MENYESATKAN / HOAX) lengkap dengan skor keyakinan, analisis taktik manipulasi, tips literasi digital, dan sitasi sumber. Mendukung input multimodal: teks, tangkapan layar (OCR), dan PDF, dengan ekspor laporan investigasi PDF.',
    tech: ['Next.js', 'FastAPI', 'LangChain', 'Groq', 'Sentence-Transformers', 'pgvector'],
    github: 'https://github.com/immanueltampubolon594',
    demo: '',
    badge: 'Production Ready',
  },
    {
    id: 'omnipresence',
    index: '04',
    title: 'OmniPresence-AI',
    subtitle: 'Workplace Spatial Intelligence & Vision Telemetry Platform',
    category: 'COMPUTER VISION // VMS',
    date: '2026',
    image: '/projects/omni-1.png',
    images: [
      '/projects/omni-1.png',
      '/projects/omni-2.png',
      '/projects/omni-3.png',
      '/projects/omni-4.png',
      '/projects/omni-5.png',
      '/projects/omni-6.png',
      '/projects/omni-7.png',
    ],
    description:
      'Platform computer vision untuk analitik okupansi meja kerja & pemantauan ergonomi secara real-time dari CCTV multi-kamera. Pipeline YOLOv8n-pose + ByteTrack melakukan deteksi, pelacakan identitas, lokalisasi zona, dan skoring postur (17 keypoint); inti vision-nya async 3-thread (capture/inference/broadcast) lewat Redis dengan antrian terbatas anti-lag, dilengkapi kalibrator zona interaktif dan laporan audit PDF eksekutif.',
    tech: ['YOLOv8-pose', 'ByteTrack', 'OpenCV', 'Redis', 'FastAPI', 'Next.js'],
    github: 'https://github.com/immanueltampubolon594/OmniPresence-AI',
    demo: '',
    badge: 'Multi-Camera VMS',
  },
    {
    id: 'anomalyguard',
    index: '05',
    title: 'AnomalyGuard',
    subtitle: 'Multi-Agent Network Anomaly Detection System',
    category: 'MULTI-AGENT // SECURITY',
    date: '2026',
    image: '/projects/anomalyguard-1.png',
    images: [
      '/projects/anomalyguard-1.png',
      '/projects/anomalyguard-2.png',
    ],
    description:
      'Sistem multi-agent untuk mendeteksi & merespons traffic jaringan anomali. Tiga agent yang saling bekerja sama — Detection (ensemble Isolation Forest + Random Forest), Decision (LLM Groq dengan tool-calling + circuit breaker saat rate-limit), dan Response (pelacakan insiden OPEN/RESOLVED) — berkomunikasi lewat Redis Streams, dipantau lewat dashboard Next.js real-time.',
    tech: ['Python', 'scikit-learn', 'Groq LLM', 'Redis Streams', 'Next.js', 'Recharts'],
    github: 'https://github.com/immanueltampubolon594/anomaly-detection-system',
    demo: '',
    badge: 'Multi-Agent AI',
  },
   {
    id: 'sentinel',
    index: '06',
    title: 'Sentinel Agent',
    subtitle: 'Autonomous Self-Correcting Coding Agent',
    category: 'AI AGENTS',
    date: '2026',
    image: '/projects/sentinel-1.png',
    images: [
      '/projects/sentinel-1.png',
      '/projects/sentinel-2.png',
      '/projects/sentinel-3.png',
      '/projects/sentinel-4.png',
      '/projects/sentinel-5.png',
      '/projects/sentinel-6.png',
    ],
    description:
      'AI coding agent yang membaca kode, menghasilkan perbaikan bug lewat LLM, lalu memverifikasinya sendiri dengan menjalankan pytest di sandbox Python terisolasi — mengulang otomatis hingga tes lolos. Dilengkapi RAG untuk menarik konteks dari file lain dalam project.',
    tech: ['Next.js', 'FastAPI', 'Gemini', 'RAG', 'pytest'],
    github: 'https://github.com/immanueltampubolon594',
    demo: '',
    badge: 'Self-Correcting AI',
  },
  {
    id: 'devpulse',
    index: '07',
    title: 'DevPulse AI',
    subtitle: 'Automated AI Code Reviewer for GitHub PRs',
    category: 'DEVOPS // AI AUTOMATION',
    date: '2026',
    image: '/projects/devpulse-1.png',
    images: [
      '/projects/devpulse-1.png',
      '/projects/devpulse-2.png',
      '/projects/devpulse-3.png',
      '/projects/devpulse-4.png',
      '/projects/devpulse-5.png',
      '/projects/devpulse-6.png',
      '/projects/devpulse-7.png',
    ],
    description:
      'Bot review kode otomatis yang menganalisis setiap Pull Request GitHub via webhook, menghasilkan ulasan AI dwibahasa (fokus keamanan & efisiensi) langsung sebagai komentar di PR, lalu menampilkannya di dashboard real-time.',
    tech: ['Go (Gin)', 'Next.js', 'Groq / Llama', 'GitHub Webhook', 'SQLite'],
    github: 'https://github.com/immanueltampubolon594/devpulse-ai',
    demo: '',
    badge: 'Deployed SaaS',
  },

    {
    id: 'campus-connect',
    index: '08',
    title: 'Connect+ (Campus Connect)',
    subtitle: 'Distributed Campus Management System',
    category: 'MICROSERVICES // BACKEND',
    date: '2025',
    image: '/projects/campus-connect-1.png',
    images: [
      '/projects/campus-connect-1.png',
      '/projects/campus-connect-2.png',
      '/projects/campus-connect-3.png',
      '/projects/campus-connect-4.png',
      '/projects/campus-connect-5.png',
    ],
    description:
      'Sistem manajemen kampus terdistribusi dengan arsitektur 5 microservices dan API Gateway, mencakup manajemen mahasiswa, event kampus, fasilitas, dan booking.',
    tech: ['React', 'Node.js', 'Docker', 'MongoDB', 'Nginx', 'Ubuntu Server'],
    github: 'https://github.com/immanueltampubolon594/campus-connect',
    demo: '',
    badge: 'Microservices',
  },

    {
    id: 'siperpus',
    index: '09',
    title: 'SiPerpus — Perpustakaan Digital',
    subtitle: 'Digital Library Management System',
    category: 'WEB // LARAVEL',
    date: '2025',
    image: '/projects/siperpus-1.png',
    images: ['/projects/siperpus-1.png'],
    description:
      'Sistem manajemen perpustakaan digital berbasis Laravel dengan fitur peminjaman buku, manajemen anggota, katalog rak buku, dan autentikasi pengguna.',
    tech: ['PHP', 'Laravel', 'MySQL', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/immanueltampubolon594/perpustakaan',
    demo: '',
    badge: 'Full-Stack App',
  },
    {
    id: 'neo-vanguard',
    index: '10',
    title: 'Neo-Vanguard',
    subtitle: 'Digital Education Platform for AI Literacy',
    category: 'WEB // EDUCATION',
    date: '2025',
    image: '/projects/neo-vanguard-1.png',
    images: [
      '/projects/neo-vanguard-1.png',
      '/projects/neo-vanguard-2.png',
      '/projects/neo-vanguard-3.png',
      '/projects/neo-vanguard-4.png',
      '/projects/neo-vanguard-5.png',
      '/projects/neo-vanguard-6.png',
      '/projects/neo-vanguard-7.png',
      '/projects/neo-vanguard-8.png',
    ],
    description:
      'Platform edukasi digital yang berfokus pada AI literacy, cybersecurity awareness, dan future-ready digital skills untuk generasi berikutnya.',
    tech: ['React', 'Tailwind CSS', 'TypeScript', 'Vercel'],
    github: 'https://github.com/immanueltampubolon594/neo-vanguard',
    demo: 'https://neo-vanguard.vercel.app',
    badge: 'Live Site',
  },
    {
    id: 'tanah-batak',
    index: '11',
    title: 'Tanah Batak',
    subtitle: 'Batak Culture & Heritage Website',
    category: 'WEB // CULTURE',
    date: '2025',
    image: '/projects/tanah-batak-1.png',
    images: [
      '/projects/tanah-batak-1.png',
      '/projects/tanah-batak-2.png',
      '/projects/tanah-batak-3.png',
      '/projects/tanah-batak-4.png',
      '/projects/tanah-batak-5.png',
      '/projects/tanah-batak-6.png',
      '/projects/tanah-batak-7.png',
    ],
    description:
      'Website budaya Batak yang menjelajahi kekayaan budaya, sejarah, kuliner, dan keindahan alam warisan leluhur Batak. Dilengkapi fitur autentikasi pengguna.',
    tech: ['React', 'TypeScript', 'Vite', 'Golang', 'Tailwind CSS', 'Vercel'],
    github: 'https://github.com/immanueltampubolon594/Tanah-Batak',
    demo: 'https://tanah-batak.vercel.app',
    badge: 'Live Site',
  },
    {
    id: 'unthopedine',
    index: '12',
    title: 'UNTHOPEDINE',
    subtitle: 'Modern Coffee Shop Website',
    category: 'WEB // FRONTEND',
    date: '2025',
    image: '/projects/unthopedine-1.png',
    images: [
      '/projects/unthopedine-1.png',
      '/projects/unthopedine-2.png',
      '/projects/unthopedine-3.png',
      '/projects/unthopedine-4.png',
      '/projects/unthopedine-5.png',
      '/projects/unthopedine-6.png',
    ],
    description:
      'Website coffee shop dengan tampilan modern menampilkan menu kopi, galeri, dan lokasi. Dilengkapi fitur pemesanan berbasis form dengan integrasi WhatsApp.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/immanueltampubolon594/coffee-website',
    demo: '',
    badge: 'Frontend',
  },
  
];

export default function ProjectsSection() {
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  const lbPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightbox((lb) => (lb ? { ...lb, index: (lb.index - 1 + lb.images.length) % lb.images.length } : lb));
  };
  const lbNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLightbox((lb) => (lb ? { ...lb, index: (lb.index + 1) % lb.images.length } : lb));
  };

  return (
    <section id="projects" className="w-full py-1 animate-fadeIn font-sans space-y-4 -mt-9">
      <div className="space-y-3 pb-2">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 border-b border-white/[0.08] pb-4">
          <h1 className="font-try-title text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Featured{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300">
              Projects
            </span>
          </h1>
          <p className="font-try-mono text-xs text-slate-400 font-light">
            Implementasi arsitektur sistem AI, backend, &amp; infrastructure
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-6 w-full">
        {projectsData.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onZoom={(images, index) => setLightbox({ images, index })}
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-xs font-try-mono text-slate-400 pt-2">
        <span className="flex items-center gap-2">
          <Terminal size={14} className="text-cyan-400" />
          ALL PROJECTS PRODUCTION READY &bull; OPEN REPOSITORIES
        </span>
        <span className="text-cyan-400 font-bold">TOTAL: {String(projectsData.length).padStart(2, '0')}</span>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 z-50 p-2.5 text-white bg-white/10 hover:bg-cyan-500 hover:text-slate-950 rounded-full transition-all shadow-lg"
          >
            <X className="w-6 h-6" />
          </button>

          {lightbox.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={lbPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-cyan-500 text-white hover:text-slate-950 flex items-center justify-center transition-all shadow-lg"
              >
                <ChevronLeft size={26} />
              </button>
              <button
                type="button"
                onClick={lbNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-cyan-500 text-white hover:text-slate-950 flex items-center justify-center transition-all shadow-lg"
              >
                <ChevronRight size={26} />
              </button>
            </>
          )}

          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <div className="p-3 rounded-2xl bg-[#121F39] border border-cyan-500/30 shadow-2xl overflow-hidden max-w-full">
              <img
                src={lightbox.images[lightbox.index]}
                alt="Project Full Preview"
                className="max-w-full max-h-[80vh] object-contain rounded-xl mx-auto"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <div className="p-3 text-center font-try-mono text-xs text-slate-300">
                <span>
                  // PROJECT_INTERFACE_PREVIEW &bull; {lightbox.index + 1} / {lightbox.images.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function ProjectCard({
  project,
  onZoom,
}: {
  project: any;
  onZoom: (images: string[], index: number) => void;
}) {
  const images: string[] =
    project.images && project.images.length > 0 ? project.images : [project.image];
  const [imgIndex, setImgIndex] = useState(0);
  const current = images[imgIndex];
  const hasMultiple = images.length > 1;

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((i) => (i - 1 + images.length) % images.length);
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((i) => (i + 1) % images.length);
  };

  return (
    <div className="w-full p-6 sm:p-8 rounded-3xl bg-[#121F39]/90 border border-cyan-500/20 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-1 group flex flex-col gap-6">
      <div
        className="relative w-full h-[68vh] rounded-2xl overflow-hidden border border-white/[0.1] bg-[#070b14] flex items-center justify-center cursor-pointer p-1 shadow-inner group-hover:border-cyan-400/60 group-hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] transition-all duration-500"
        onClick={() => onZoom(images, imgIndex)}
      >
        <img
          src={current}
          alt={project.title}
          onError={(e) => {
            const target = e.target as HTMLElement;
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent) {
              const fallback = parent.querySelector('.fallback-preview');
              if (fallback) (fallback as HTMLElement).style.display = 'flex';
            }
          }}
          className="relative z-10 w-full h-full object-cover object-center rounded-xl drop-shadow-2xl"
        />

        <div className="fallback-preview absolute inset-0 hidden flex-col items-center justify-center text-slate-400 space-y-2 p-4 pointer-events-none bg-[#070b14] z-20">
          <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-cyan-400 shadow-inner">
            <Layers size={20} />
          </div>
          <span className="font-try-mono text-xs text-slate-300 text-center font-semibold">
            {project.title} Interface Preview
          </span>
          <span className="font-try-mono text-[10px] text-slate-500">
            (Tambahkan file gambar ke folder public)
          </span>
        </div>

        <div className="absolute top-3.5 right-3.5 z-30">
          <span className="flex items-center gap-1.5 font-try-mono text-[11px] text-slate-200 bg-black/75 hover:bg-cyan-500 hover:text-slate-950 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 transition-all shadow-md">
            <ZoomIn className="w-3.5 h-3.5" />
            <span>ZOOM</span>
          </span>
        </div>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/60 hover:bg-cyan-500 text-white hover:text-slate-950 backdrop-blur-md border border-white/20 flex items-center justify-center transition-all shadow-md"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/60 hover:bg-cyan-500 text-white hover:text-slate-950 backdrop-blur-md border border-white/20 flex items-center justify-center transition-all shadow-md"
            >
              <ChevronRight size={20} />
            </button>
            <span className="absolute bottom-3.5 left-3.5 z-30 font-try-mono text-xs px-3 py-1 rounded-md bg-black/80 backdrop-blur-md border border-cyan-500/30 text-cyan-300 shadow-md">
              {imgIndex + 1} / {images.length}
            </span>
          </>
        )}

        <span className="absolute bottom-3.5 right-3.5 font-try-mono text-sm font-bold text-slate-200 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-md border border-white/15 shadow-md z-30">
          {project.index}
        </span>
      </div>
      <div className="flex flex-col gap-4 pt-2">
        <div className="flex items-center gap-3 text-xs font-try-mono text-slate-300">
          <span className="text-cyan-400 font-semibold">{project.category}</span>
          <span>&bull;</span>
          <span>{project.date}</span>
        </div>

        <div>
          <h3 className="font-try-title text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
            {project.title}
          </h3>
          <p className="font-try-mono text-xs text-slate-300 mt-0.5">{project.subtitle}</p>
        </div>

                <p className="font-try-body text-sm sm:text-base text-slate-200 leading-relaxed font-light text-justify">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t: string) => (
            <span
              key={t}
              className="font-try-mono text-xs px-3 py-1 rounded-md bg-[#0d162a]/90 border border-cyan-500/20 text-slate-200"
            >
              {t}
            </span>
          ))}
        </div>

                <div className="flex items-center justify-between gap-4 pt-4 mt-1 border-t border-white/[0.08]">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="font-try-mono text-xs text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
          >
            <GitBranch size={15} /> Source Code
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-try-mono text-xs transition-all shadow-md shadow-cyan-500/20 active:scale-95"
            >
              Live Demo <ArrowUpRight size={15} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}