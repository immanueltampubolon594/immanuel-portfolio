"use client";

import { useState } from "react";
import { Award, ZoomIn, X } from "lucide-react";

const GALLERY_PHOTOS = [
  {
    src: "/Sempro2.jpeg",
    tag: "",
    title: "Seminar Proposal",
    focus: "Penelitian Sistem Cerdas & Backend",
    position: "object-[center_30%]",
  },
  {
    src: "/Sempro1.jpeg",
    
    title: "Sesi Pengujian",
    focus: "Arsitektur Telemetri & Low Latency",
    position: "object-[center_30%]",
  },
  {
    src: "/Sempro3.jpeg",
    
    title: "Sesi Pengujian",
    focus: "Arsitektur Telemetri & Low Latency",
      position: "object-[center_80%]",
  },
];
const HIGHLIGHTS = [
  {
    name: "CyberGuard AI",
    tag: "THESIS",
    desc: "AI-generated speech & fraud detection in Indonesian voice messages (XLS-R + AASIST, Whisper, RAG). Earlier release: RAG chatbot, 16 learning modules with quizzes, URL verification.",
    metric: "1,292 docs · rated 4.3/5 by 16 users",
  },
  {
    name: "VeriClaim AI",
    tag: "RAG",
    desc: "Indonesian hoax fact-checker returning a true, misleading, or hoax verdict with sources.",
    metric: "1,500+ TurnBackHoax articles",
  },
  {
    name: "Prometheus",
    tag: "LLM",
    desc: "7B LLM (Qwen2.5-Coder) fine-tuned on ~488k examples, built into a copilot that tests its code first.",
    metric: "NVIDIA H200 · 9/9 tests passed",
  },
  {
    name: "OmniPresence-AI",
    tag: "VISION",
    desc: "Real-time desk occupancy and posture analytics from multiple CCTV cameras (YOLOv8 + ByteTrack).",
    metric: "~130 ms stream lag",
  },
];

export default function AboutSection() {
  const [modalImg, setModalImg] = useState<string | null>(null);

  return (
  <section id="about" className="w-full font-try-body animate-fadeIn -mt-10">
    <div className="flex flex-col xl:flex-row items-start justify-between gap-6 w-full">
        
        {/* ================= KARTU KIRI: PROFIL & NARASI ================= */}
        <div className="flex-1 px-8 pt-5 pb-8 sm:px-10 sm:pt-6 sm:pb-10 rounded-3xl bg-[#121F39]/90 backdrop-blur-2xl border border-cyan-500/20 flex flex-col justify-between gap-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)] relative overflow-hidden group hover:border-cyan-400/50 transition-all duration-300">
          
          {/* Ambient Glow Cyan di Sudut */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-5 relative z-10">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 font-try-mono text-xs tracking-wide">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#22d3ee]" />
              <span>About Me &bull; Profile</span>
            </div>

            {/* TIPOGRAFI */}
            <div className="space-y-2">
              <h1 className="font-try-title text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-tight">
                               Engineering AI
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300">
                  That Works in the Real World.
                </span>
              </h1>
              
              <p className="font-try-mono text-xs sm:text-sm text-slate-300 flex items-center gap-2 pt-1">
                <span className="text-cyan-400 font-bold">&gt;</span>
                <span className="text-white font-semibold">
                  Institut Teknologi Del
                </span>
                <span className="text-slate-500">&bull;</span>
                <span className="text-slate-300">Diploma in Computer Technology</span>
              </p>
            </div>

            {/* Teks Narasi */}
            <div className="space-y-4 max-w-2xl">
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-light">
                              I&apos;m Immanuel, a <strong className="text-white font-medium">final-year</strong>{" "}
                student (graduating 2027) focusing on{" "}
                <strong className="text-white font-medium">
                  AI Engineering, Software Engineering, and DevOps
                </strong>
                . I treat them as one workflow: training and testing AI models,
                turning them into applications, and running them on a server.
              </p>

              {/* Highlight Proyek */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {HIGHLIGHTS.map((h) => (
                  <div
                    key={h.name}
                    className="rounded-xl bg-[#0d162a]/70 border border-white/[0.08] px-4 py-3 hover:border-cyan-500/40 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-try-title text-white font-semibold text-sm">{h.name}</p>
                      <span className="font-try-mono text-[10px] text-cyan-400 tracking-wider">{h.tag}</span>
                    </div>
                    <p className="text-slate-300 text-xs mt-1 leading-relaxed">{h.desc}</p>
                    <p className="font-try-mono text-[11px] text-cyan-300 mt-1.5">{h.metric}</p>
                  </div>
                ))}
              </div>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-light">
                I run these systems with Docker and Nginx, including a 5-service
                microservices platform across 3 machines. I&apos;m open to
                opportunities where I can contribute end to end: testing models on
                real data, building the APIs and interfaces, and keeping the system
                stable in use.
              </p>
            </div>
          </div>

          {/* 3 Kolom Keahlian */}
          <div className="pt-5 border-t border-white/[0.08] relative z-10 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:divide-x sm:divide-white/[0.08]">
              <div>
                <p className="font-try-mono text-[10px] text-cyan-400 tracking-widest mb-0.5 font-semibold">
                  01 // MODEL
                </p>
                <h4 className="font-try-title text-white font-semibold text-sm">
                  AI Engineer
                </h4>
                
              </div>

              <div className="sm:pl-4">
                <p className="font-try-mono text-[10px] text-cyan-400 tracking-widest mb-0.5 font-semibold">
                  02 // APP
                </p>
                <h4 className="font-try-title text-white font-semibold text-sm">
                  Software Engineer
                </h4>
                
              </div>

              <div className="sm:pl-4">
                <p className="font-try-mono text-[10px] text-cyan-400 tracking-widest mb-0.5 font-semibold">
                  03 // SERVER
                </p>
                <h4 className="font-try-title text-white font-semibold text-sm">
                  DevOps Engineer
                </h4>
              
              </div>
            </div>

            {/* Quote Box */}
            <div className="font-try-mono bg-[#0d162a]/80 border border-white/[0.08] border-l-2 border-l-cyan-400 px-3.5 py-2.5 rounded-r-xl text-xs text-slate-200">
              <span className="text-cyan-400 mr-2 font-bold">&gt;</span>
              &ldquo;AI only matters when people actually use it.&rdquo;
            </div>
          </div>
        </div>

        {/* ================= KARTU KANAN: TINGGI FOTO & PADDING DISESUAIKAN AGAR PAS ================= */}
        <div className="w-full xl:w-92 rounded-3xl bg-[#121F39]/90 border border-cyan-500/20 backdrop-blur-2xl px-6 pt-4 pb-6 flex flex-col gap-5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex-shrink-0 hover:border-cyan-400/50 transition-all duration-300">
          
          <div className="flex items-center justify-between text-[11px] font-try-mono text-cyan-400 border-b border-white/[0.08] pb-3">
            <span className="flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-cyan-400" />
              ACADEMIC MILESTONE // GALLERY
            </span>
            <span className="text-slate-400 font-semibold">SEMPRO</span>
          </div>
          <div className="flex flex-col gap-3 -mt-2">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <div 
                key={idx} 
                className="relative w-full h-44 rounded-2xl overflow-hidden bg-slate-900 border border-white/[0.08] group cursor-pointer shadow-md"
                onClick={() => setModalImg(photo.src)}
              >
                {/* Foto dengan Efek Hitam Putih (Grayscale) yang Berwarna Saat Hover */}
                <img
                  src={photo.src}
                  alt={photo.title}
                  className={`w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 ${photo.position}`}
                />

                {/* Tag Nomor di Pojok Kiri Bawah */}
                {photo.tag && (
                  <div className="absolute bottom-3 left-3">
                    <span className="font-try-mono text-[10px] text-cyan-300 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-md border border-cyan-500/30">
                      {photo.tag}
                    </span>
                  </div>
                )}

                {/* Tombol [🔍 ZOOM] di Pojok Kanan Atas */}
                <div className="absolute top-3 right-3">
                  <button 
                    type="button"
                    className="flex items-center gap-1 font-try-mono text-[10px] text-slate-200 bg-black/60 hover:bg-cyan-500 hover:text-slate-950 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20 transition-all shadow-sm"
                  >
                    <ZoomIn className="w-3 h-3" />
                    <span>ZOOM</span>
                  </button>
                </div>

                {/* Gradient Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              </div>
            ))}
          </div>

          {/* Footer Kartu Kanan */}
                    <div className="mt-auto pt-3 border-t border-white/[0.08] relative text-center">
            <p className="text-sm font-bold text-white tracking-tight font-try-title">
              Immanuel Tampubolon
            </p>
            <p className="font-try-mono text-[10px] text-slate-300">
             AI Engineer  &amp;   Software ,Devops
            </p>
            <span className="absolute right-0 top-1/2 -translate-y-1/2 mt-1.5 text-xs text-cyan-400 font-try-mono font-bold bg-cyan-950/60 px-2.5 py-1 rounded-md border border-cyan-500/30">
              IDN
            </span>
          </div>

        </div>

      </div>

      {/* ================= LIGHTBOX MODAL UNTUK ZOOM FOTO ================= */}
      {modalImg && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setModalImg(null)}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] flex items-center justify-center">
            <button
              type="button"
              onClick={() => setModalImg(null)}
              className="absolute -top-12 right-0 p-2 text-white bg-white/10 hover:bg-cyan-500 hover:text-slate-950 rounded-full transition-all"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={modalImg}
              alt="Zoomed Sempro"
              className="max-w-full max-h-[85vh] object-contain rounded-2xl border border-white/20 shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}