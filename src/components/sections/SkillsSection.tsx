"use client";

import React from "react";
import { Terminal, Server, Cloud, Brain } from "lucide-react";

// ================= MAP URL LOGO ASLI (100% VALID & BEBAS PATAH) =================
const TECH_LOGOS: Record<string, string> = {
  // AI & Machine Learning
  "Python": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  "PyTorch": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
  "LangChain": "data:image/svg+xml,%3Csvg%20height%3D%2224%22%20style%3D%22flex%3Anone%3Bline-height%3A1%22%20viewBox%3D%220%200%2024%2024%22%20width%3D%2224%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Ctitle%3ELangChain%3C/title%3E%3Cpath%20d%3D%22M7.531%2015.976a7.534%207.534%200%20000-10.651L2.206%200A7.537%207.537%200%20000%205.326c0%201.996.794%203.913%202.206%205.325l5.325%205.325zM18.674%2016.469a7.535%207.535%200%2000-10.65%200l5.325%205.325a7.536%207.536%200%200010.651%200l-5.326-5.325zM2.218%2021.782a7.536%207.536%200%20005.326%202.206v-7.531H.012c0%201.996.795%203.914%202.206%205.325zM20.73%208.595a7.534%207.534%200%2000-10.651.001l5.325%205.326%205.326-5.327z%22%20fill%3D%22%237FC8FF%22%3E%3C/path%3E%3C/svg%3E",
  "Hugging Face": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/huggingface/huggingface-original.svg",
  "YOLOv8": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
  "OpenCV": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
  "Gemini API": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
  "Groq API": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20width%3D%2224%22%20height%3D%2224%22%20rx%3D%225%22%20fill%3D%22%23F55036%22/%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%280.75%29%22%20fill%3D%22%23fff%22%20fill-rule%3D%22evenodd%22%3E%3Ctitle%3EGroq%3C/title%3E%3Cpath%20d%3D%22M12.036%202c-3.853-.035-7%203-7.036%206.781-.035%203.782%203.055%206.872%206.908%206.907h2.42v-2.566h-2.292c-2.407.028-4.38-1.866-4.408-4.23-.029-2.362%201.901-4.298%204.308-4.326h.1c2.407%200%204.358%201.915%204.365%204.278v6.305c0%202.342-1.944%204.25-4.323%204.279a4.375%204.375%200%2001-3.033-1.252l-1.851%201.818A7%207%200%200012.029%2022h.092c3.803-.056%206.858-3.083%206.879-6.816v-6.5C18.907%204.963%2015.817%202%2012.036%202z%22%3E%3C/path%3E%3C/g%3E%3C/svg%3E",
  "Cohere": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20width%3D%2224%22%20height%3D%2224%22%20rx%3D%225%22%20fill%3D%22%23fff%22/%3E%3Cg%20transform%3D%22translate%283%203%29%20scale%280.75%29%22%3E%3Ctitle%3ECohere%3C/title%3E%3Cpath%20clip-rule%3D%22evenodd%22%20d%3D%22M8.128%2014.099c.592%200%201.77-.033%203.398-.703%201.897-.781%205.672-2.2%208.395-3.656%201.905-1.018%202.74-2.366%202.74-4.18A4.56%204.56%200%200018.1%201H7.549A6.55%206.55%200%20001%207.55c0%203.617%202.745%206.549%207.128%206.549z%22%20fill%3D%22%2339594D%22%20fill-rule%3D%22evenodd%22%3E%3C/path%3E%3Cpath%20clip-rule%3D%22evenodd%22%20d%3D%22M9.912%2018.61a4.387%204.387%200%20012.705-4.052l3.323-1.38c3.361-1.394%207.06%201.076%207.06%204.715a5.104%205.104%200%2001-5.105%205.104l-3.597-.001a4.386%204.386%200%2001-4.386-4.387z%22%20fill%3D%22%23D18EE2%22%20fill-rule%3D%22evenodd%22%3E%3C/path%3E%3Cpath%20d%3D%22M4.776%2014.962A3.775%203.775%200%20001%2018.738v.489a3.776%203.776%200%20007.551%200v-.49a3.775%203.775%200%2000-3.775-3.775z%22%20fill%3D%22%23FF7759%22%3E%3C/path%3E%3C/g%3E%3C/svg%3E",
  "Supabase": "https://cdn.simpleicons.org/supabase/3ECF8E",
    "scikit-learn": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",

  // Backend & Systems
  "FastAPI": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  "TypeScript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  "JavaScript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  "Golang (Go)": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
  "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "PHP": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
  "React": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  "Tailwind CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  "Laravel": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",

  // Databases, DevOps & Cloud
  "PostgreSQL": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  "MySQL": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  "MongoDB": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  "Redis": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
  "Docker": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  "Linux": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  "Nginx": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg",
  "Git": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  "GitHub": "https://cdn.simpleicons.org/github/FFFFFF",
  "Vercel": "https://cdn.simpleicons.org/vercel/FFFFFF",
};

// ================= DATA KATEGORI KEAHLIAN UTAMA =================
const SKILL_SECTIONS = [
  {
    title: "AI, Deep Learning & Machine Learning",
    tag: "MODULE // 01",
    description: "Deep learning dengan PyTorch, fine-tuning model (LLM dan speech), computer vision, RAG, dan integrasi API cerdas.",
    icon: <Brain className="w-5 h-5 text-cyan-400" />,
    items: [
      "Python", "PyTorch", "LangChain", "Hugging Face", 
      "YOLOv8", "OpenCV", "Gemini API", "Groq API", "Cohere", "scikit-learn"
    ],
  },
  {
    title: "Backend & Fullstack Development",
    tag: "MODULE // 02",
    description: "Pengembangan layanan API berkecepatan tinggi, sistem mikroservis, dan antarmuka web modern.",
    icon: <Server className="w-5 h-5 text-sky-400" />,
    items: [
      "FastAPI", "TypeScript", "JavaScript", "Golang (Go)", 
      "Node.js", "React", "Next.js", "Tailwind CSS", "PHP", "Laravel"
    ],
  },
  {
    title: "Databases, DevOps & Cloud",
    tag: "MODULE // 03",
    description: "Pengelolaan basis data relasional/NoSQL, kontainerisasi aplikasi, dan manajemen server Linux.",
    icon: <Cloud className="w-5 h-5 text-indigo-400" />,
    items: [
      "PostgreSQL", "MySQL", "MongoDB", "Redis", 
      "Docker", "Linux", "Nginx", "Git", "GitHub", "Vercel"
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="w-full font-try-body animate-fadeIn space-y-10 -mt-14">
      
      {/* KODE CSS CUSTOM UNTUK ANIMASI BERPUTAR KELILING DI DALAM KARTU */}
      <style jsx global>{`
        @keyframes orbitSpin {
          0% {
            transform: rotate(0deg) translate(6px) rotate(0deg);
          }
          100% {
            transform: rotate(360deg) translate(6px) rotate(-360deg);
          }
        }
        .animate-orbit {
          animation: orbitSpin 6s linear infinite;
        }
        .animate-orbit:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* HEADER SECTION */}
      <div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 font-try-mono text-xs tracking-wider uppercase mb-3">
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span>// TECHNICAL_STACK_MATRIX</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-try-title">
          Technical Skills &amp;{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300">
            Tech Stack
          </span>
        </h2>
        <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-3xl font-light">
          Teknologi, framework, dan tools produksi yang teruji nyata dalam pengembangan sistem AI dan infrastruktur backend.
        </p>
      </div>

      {/* KARTU KATEGORI BESAR DENGAN WARNA LATAR #121F39 */}
      <div className="flex flex-col gap-6 w-full">
        {SKILL_SECTIONS.map((sec, idx) => (
          <div
            key={idx}
            className="w-full p-7 sm:p-8 rounded-3xl bg-[#121F39]/90 border border-cyan-500/20 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:border-cyan-400/50 transition-all duration-300 flex flex-col gap-6 group"
          >
            {/* BAGIAN ATAS: JUDUL & DESKRIPSI */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-cyan-400 shadow-inner">
                  {sec.icon}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors font-try-title">
                    {sec.title}
                  </h3>
                  <p className="text-xs text-slate-300 font-light mt-0.5">
                    {sec.description}
                  </p>
                </div>
              </div>

              <span className="self-start sm:self-center font-try-mono text-[10px] text-cyan-300 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-500/30">
                {sec.tag}
              </span>
            </div>

            {/* BAGIAN BAWAH: GRID KOTAK LOGO */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 pt-1">
              {sec.items.map((tech) => (
                <div
                  key={tech}
                  className="p-4 rounded-2xl bg-[#0d162a]/80 border border-white/[0.06] hover:border-cyan-400/50 hover:bg-[#162544] transition-all duration-200 flex flex-col items-center justify-center gap-3 text-center group/card shadow-sm"
                >
                  {/* LOGO DENGAN ANIMASI ORBIT */}
                  <div className="w-10 h-10 flex items-center justify-center animate-orbit">
                    <img
                      src={TECH_LOGOS[tech]}
                      alt={tech}
                      className="w-8 h-8 object-contain drop-shadow-[0_4px_12px_rgba(56,189,248,0.3)] transition-transform duration-300 group-hover/card:scale-125"
                    />
                  </div>

                  {/* NAMA TEKNOLOGI */}
                  <span className="text-xs sm:text-sm font-semibold text-slate-200 group-hover/card:text-cyan-300 transition-colors font-try-title line-clamp-1">
                    {tech}
                  </span>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}