"use client";

import { useState } from "react";
import { Briefcase, GraduationCap, Calendar, MapPin, Terminal, ZoomIn, X, Users } from "lucide-react";

const CAREER_DATA = [
  {
    id: "edu-1",
    role: "Mahasiswa D3 Teknologi Komputer",
    company: "Institut Teknologi Del",
    period: "2024 - September 2027 (Expected)",
    location: "Laguboti, Sumatera Utara",
    type: "Education",
    description: "Menempuh pendidikan Program Diploma III (D3) Teknologi Komputer, dengan fokus mendalam pada software development, jaringan komputer, sistem berbasis mikrokontroler, dan arsitektur backend.",
    skills: ["Software Development", "Computer Networks", "Embedded Systems", "Programming"],
  },
  {
    id: "org-1",
    role: "Staff Divisi Sarana dan Prasarana",
    company: "Himpunan Mahasiswa Teknologi Komputer",
    period: "2025 - Sekarang",
    location: "Institut Teknologi Del",
    type: "Experience",
    description: "Berperan aktif di divisi Sarana dan Prasarana, bertanggung jawab dalam mengelola, merawat, dan mendukung ketersediaan fasilitas serta logistik untuk seluruh kegiatan operasional dan acara himpunan.",
    skills: ["Manajemen Aset", "Logistik", "Teamwork", "Problem Solving"],
  },
  {
    id: "virt-1",
    role: "Artificial Intelligence Intern (Virtual)",
    company: "CodeAlpha",
    period: "Oct 2026",
    location: "Remote",
    type: "Virtual Internship",
    description: "Selected for a 1-month remote program building practical AI assignments and projects.",
    skills: ["Artificial Intelligence", "Python", "Machine Learning"],
  },
  {
    id: "virt-2",
    role: "Python Programming Intern (Virtual)",
    company: "Oasis Infobyte",
    period: "Oct 2026",
    location: "Remote",
    type: "Virtual Internship",
    description: "Selected for a 1-month remote program focused on hands-on Python projects.",
    skills: ["Python", "Problem Solving", "Scripting"],
  },
];

const EDUCATION_DATA = [
  {
    id: "virt-3",
    role: "C/C++ Development Intern (Virtual)",
    company: "Codveda Technologies",
    period: "Feb 2026",
    location: "Remote",
    type: "Virtual Internship",
    description: "Selected for a remote program on C/C++ development, testing and optimisation.",
    skills: ["C/C++", "Software Testing", "Optimisation"],
  },
];

// Ganti path ini sesuai nama file foto prodi Anda di dalam folder public
const PRODI_PHOTO_SRC = "/prodi.jpg"; 

export default function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<"all" | "experience" | "education">("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const getData = () => {
    if (activeTab === "experience") return CAREER_DATA;
    if (activeTab === "education") return EDUCATION_DATA;
    return [...CAREER_DATA, ...EDUCATION_DATA];
  };

  return (
    <section id="experience" className="w-full font-try-body animate-fadeIn space-y-6 pt-4 -mt-6">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/[0.08] pb-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 font-try-mono text-xs tracking-wider uppercase">
            <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
            <span>// ACADEMIC &amp; PROFESSIONAL TIMELINE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-try-title">
            Career &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300">
              Education
            </span>
          </h2>
        </div>

        {/* SWITCHER TAB */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#0d162a]/90 border border-white/10 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`font-try-mono text-xs px-3.5 py-1.5 rounded-lg transition-all ${
              activeTab === "all"
                ? "bg-cyan-500 text-slate-950 font-bold shadow-[0_0_10px_#22d3ee]"
                : "text-slate-300 hover:text-white"
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("experience")}
            className={`font-try-mono text-xs px-3.5 py-1.5 rounded-lg transition-all ${
              activeTab === "experience"
                ? "bg-cyan-500 text-slate-950 font-bold shadow-[0_0_10px_#22d3ee]"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("education")}
            className={`font-try-mono text-xs px-3.5 py-1.5 rounded-lg transition-all ${
              activeTab === "education"
                ? "bg-cyan-500 text-slate-950 font-bold shadow-[0_0_10px_#22d3ee]"
                : "text-slate-300 hover:text-white"
            }`}
          >
            Education
          </button>
        </div>
      </div>

      {/* ================= BANNER COVER FOTO SATU PRODI YANG BESAR & MEGAH ================= */}
      <div 
        className="relative w-full h-80 sm:h-[420px] rounded-3xl overflow-hidden border border-cyan-500/30 group cursor-pointer shadow-[0_12px_40px_rgba(0,0,0,0.6)] flex items-end p-6 sm:p-8"
        onClick={() => setSelectedImage(PRODI_PHOTO_SRC)}
      >
        {/* Gambar Latar Belakang Cover */}
        <img
          src={PRODI_PHOTO_SRC}
          alt="Mahasiswa Teknologi Komputer IT Del"
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-700"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />

        {/* Gradient Gelap di atas Foto agar Teks Terbaca Jelas */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070a12] via-[#070a12]/20 to-transparent pointer-events-none" />

        {/* Informasi di atas Banner */}
        <div className="relative z-10 space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-black/70 backdrop-blur-md border border-cyan-500/30 text-cyan-300 font-try-mono text-xs">
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            <span>KOHORT &amp; PRODI // D3 TEKNOLOGI KOMPUTER IT DEL</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-try-title drop-shadow-md">
            Solidarity &amp; Academic Journey Together
          </h3>
          <p className="text-xs sm:text-sm text-slate-200 font-light drop-shadow">
            Kebersamaan bersama rekan-rekan se-prodi di Institut Teknologi Del. Klik banner untuk melihat foto secara penuh.
          </p>
        </div>

        {/* Tombol Zoom Pojok Kanan Atas */}
        <div className="absolute top-4 right-4 z-20">
          <span className="flex items-center gap-1.5 font-try-mono text-xs text-slate-200 bg-black/75 hover:bg-cyan-500 hover:text-slate-950 backdrop-blur-md px-3.5 py-2 rounded-full border border-white/20 transition-all shadow-lg">
            <ZoomIn className="w-4 h-4" />
            <span>ZOOM COVER</span>
          </span>
        </div>
      </div>

      {/* TIMELINE / LIST KARTU */}
      <div className="grid grid-cols-1 gap-5 w-full">
        {getData().map((item) => (
          <div
            key={item.id}
            className="w-full p-8 sm:p-9 rounded-3xl bg-[#121F39]/90 border border-cyan-500/20 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:border-cyan-400/50 transition-all duration-300 flex flex-col md:flex-row md:items-start justify-between gap-8 group"
          >
            {/* KIRI: ROLE, COMPANY & DESC */}
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-2 font-try-mono text-xs text-cyan-400">
                {item.type === "Education" ? (
                  <GraduationCap className="w-4 h-4 text-cyan-400" />
                ) : (
                  <Briefcase className="w-4 h-4 text-cyan-400" />
                )}
                <span className="font-semibold uppercase tracking-wider">{item.type}</span>
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors font-try-title">
                  {item.role}
                </h3>
                <p className="text-sm font-semibold text-slate-300 font-try-mono">
                  {item.company}
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light pt-1">
                {item.description}
              </p>

              {/* SKILLS TAGS */}
              <div className="pt-2 flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-try-mono text-xs px-3 py-1 rounded-lg bg-[#0d162a]/90 border border-cyan-500/20 text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* KANAN: PERIOD & LOCATION */}
            <div className="flex md:flex-col items-center md:items-end justify-between md:justify-start gap-2.5 pt-4 md:pt-0 border-t md:border-t-0 border-white/[0.08] flex-shrink-0 font-try-mono text-xs">
              <span className="inline-flex items-center gap-1.5 text-cyan-300 bg-cyan-950/60 px-3.5 py-1.5 rounded-full border border-cyan-500/30">
                <Calendar className="w-3.5 h-3.5" />
                {item.period}
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-400 mt-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                {item.location}
              </span>
            </div>

          </div>
        ))}
      </div>

      {/* FOOTER KECIL */}
      <div className="flex items-center justify-between text-xs font-try-mono text-slate-400 pt-1">
        <span className="flex items-center gap-2">
          <Terminal size={14} className="text-cyan-400" />
          CHRONOLOGICAL_TIMELINE &bull; ACADEMIC &amp; PROFESSIONAL
        </span>
        <span className="text-cyan-400 font-bold">STATUS: ACTIVE</span>
      </div>

      {/* ================= LIGHTBOX MODAL FULLSCREEN UNTUK ZOOM FOTO PRODI ================= */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 p-2.5 text-white bg-white/10 hover:bg-cyan-500 hover:text-slate-950 rounded-full transition-all shadow-lg"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="p-3 rounded-2xl bg-[#121F39] border border-cyan-500/30 shadow-2xl overflow-hidden max-w-full">
              <img
                src={selectedImage}
                alt="Cohort Full View"
                className="max-w-full max-h-[80vh] object-contain rounded-xl mx-auto"
              />
              <div className="p-3 text-center font-try-mono text-xs text-slate-300">
                // COHORT_DOCUMENTATION &bull; FULL VIEW
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}