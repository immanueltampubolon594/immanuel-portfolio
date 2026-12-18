"use client";

import { useState } from "react";
import { Award, ExternalLink, ShieldCheck, Terminal, ZoomIn, X, Eye } from "lucide-react";

// Gambar disimpan di folder public/certificates/
// Isi verifyUrl dengan link verifikasi asli. Jika kosong, tombol Verify tidak ditampilkan.
const CERTIFICATES_DATA = [
  {
    id: "hackerrank-se",
    title: "Software Engineer (Role Certification)",
    issuer: "HackerRank",
    date: "12 Sep 2026",
    credentialId: "768B4908289A",
    description: "Lulus tes sertifikasi peran Software Engineer dari HackerRank.",
    tags: ["Software Engineering", "HackerRank"],
    image: "/certificates/hackerrank-software-engineer.png",
    orientation: "landscape",
    verifyUrl: "",
  },
  {
    id: "kaggle-ml",
    title: "Intro to Machine Learning",
    issuer: "Kaggle",
    date: "4 Apr 2026",
    credentialId: "",
    description: "Menyelesaikan kursus pengantar machine learning dari Kaggle Learn.",
    tags: ["Machine Learning", "Python"],
    image: "/certificates/kaggle-intro-machine-learning.png",
    orientation: "landscape",
    verifyUrl: "",
  },
  {
    id: "huawei-datacom",
    title: "HCIA-Datacom V1.0 Course",
    issuer: "Huawei ICT Academy",
    date: "22 Nov 2025",
    credentialId: "EBG20251122000035",
    description: "Menyelesaikan studi dan ujian kursus HCIA-Datacom V1.0 (Bahasa Indonesia) di bidang komunikasi data dan jaringan.",
    tags: ["Networking", "Datacom", "Huawei"],
    image: "/certificates/huawei-hcia-datacom.png",
    orientation: "portrait",
    verifyUrl: "",
  },
  {
    id: "huawei-storage",
    title: "HCIA-Storage V5.0 Course",
    issuer: "Huawei ICT Academy",
    date: "7 Okt 2025",
    credentialId: "20251007000413",
    description: "Menyelesaikan studi dan ujian kursus HCIA-Storage V5.0 di bidang teknologi penyimpanan data.",
    tags: ["Data Storage", "Huawei"],
    image: "/certificates/huawei-hcia-storage.png",
    orientation: "portrait",
    verifyUrl: "",
  },
    {
    id: "codealpha-ai",
    title: "Artificial Intelligence Virtual Internship (Offer Letter)",
    issuer: "CodeAlpha",
    date: "28 Sep 2026",
    credentialId: "CA/DF1/309844",
    description: "Surat penerimaan program magang virtual Artificial Intelligence di CodeAlpha, periode 1–30 Oktober 2026.",
    tags: ["Artificial Intelligence", "Virtual Internship"],
    image: "/certificates/codealpha-ai-internship-offer.png",
    orientation: "portrait",
    verifyUrl: "",
  },
  {
    id: "oasis-python",
    title: "Python Programming Internship (Offer Letter)",
    issuer: "Oasis Infobyte",
    date: "5 Okt 2026",
    credentialId: "OIB/O2/IP2172",
    description: "Surat penerimaan program magang Python Programming di Oasis Infobyte selama 1 bulan.",
    tags: ["Python", "Internship"],
    image: "/certificates/oasis-infobyte-python-internship-offer.png",
    orientation: "portrait",
    verifyUrl: "",
  },
  {
    id: "codveda-cpp",
    title: "C/C++ Development Internship (Offer Letter)",
    issuer: "Codveda Technologies",
    date: "5 Feb 2026",
    credentialId: "CV/A1/58053",
    description: "Surat penerimaan posisi C/C++ Development Intern di Codveda Technologies.",
    tags: ["C/C++", "Internship"],
    image: "/certificates/codveda-cpp-internship-offer.png",
    orientation: "portrait",
    verifyUrl: "",
  },
  {
    id: "bisa-ai",
    title: "Artificial Intelligence",
    issuer: "BISA AI Academy",
    date: "19 Nov 2026",
    credentialId: "2026/506/77447",
    description: "Menyelesaikan pelatihan asinkronus Artificial Intelligence dari BISA AI Academy.",
    tags: ["Artificial Intelligence"],
    image: "/certificates/bisa-ai-artificial-intelligence.png",
    orientation: "landscape",
    verifyUrl: "",
  },
  {
    id: "pmi-prompt",
    title: "Talking to AI: Prompt Engineering for Project Managers",
    issuer: "Project Management Institute",
    date: "10 Nov 2026",
    credentialId: "",
    description: "Menyelesaikan kursus prompt engineering untuk manajer proyek dari PMI.",
    tags: ["Prompt Engineering", "Generative AI", "Project Management"],
    image: "/certificates/pmi-prompt-engineering.png",
    orientation: "landscape",
    verifyUrl: "",
  },
  {
    id: "genai-hackathon",
    title: "Open Agent Hackathon 2026 (Participation)",
    issuer: "GenAI.Works",
    date: "22–27 Okt 2026",
    credentialId: "",
    description: "Berpartisipasi dalam GenAI Open Agent Hackathon, bereksplorasi dan membangun dengan AI melalui vibe coding.",
    tags: ["AI Agents", "Hackathon", "Vibe Coding"],
    image: "/certificates/genai-open-agent-hackathon.png",
    orientation: "landscape",
    verifyUrl: "",
  },
  {
    id: "tata-forage",
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "Tata · Forage",
    date: "12 Sep 2026",
    credentialId: "6aa4b751381a214bb1582bf4",
    description: "Menyelesaikan simulasi kerja: analisis data eksploratif dan profil risiko, prediksi tunggakan dengan AI, laporan bisnis, serta strategi penagihan berbasis AI.",
    tags: ["Data Analytics", "Generative AI", "Risk Profiling"],
    image: "/certificates/tata-forage-data-analytics.png",
    orientation: "landscape",
    verifyUrl: "",
  },
  {
    id: "glodon-quantifai",
    title: "QuantifAI Competition Bootcamp 2026",
    issuer: "Glodon Indonesia",
    date: "12 Sep 2026",
    credentialId: "gldjktbcamp1208330",
    description: "Berpartisipasi dalam bootcamp 8 jam via Zoom sebagai bagian dari kompetisi AI × 5D BIM Master Challenge 2026.",
    tags: ["AI", "5D BIM", "Bootcamp"],
    image: "/certificates/glodon-quantifai-bootcamp.png",
    orientation: "landscape",
    verifyUrl: "",
  },
  {
    id: "techsoft-web-design",
    title: "Web Design Competition 2026 (Peserta)",
    issuer: "HIMA RPL Politeknik Negeri Indramayu",
    date: "Apr 2026",
    credentialId: "687/SRT-e/PK-TECHSOFT/HIMA-RPL/IV/2026",
    description: "Berpartisipasi sebagai peserta dalam TechSoft Web Design Competition 2026.",
    tags: ["Web Design", "Competition"],
    image: "/certificates/techsoft-web-design-competition.png",
    orientation: "landscape",
    verifyUrl: "",
  },
    {
    id: "komdigi-keamanan-ai",
    title: "Dasar-dasar Keamanan AI (Micro Skill)",
    issuer: "Komdigi · Digital Talent Scholarship 2026",
    date: "27 Feb 2026",
    credentialId: "2299752990-18633/MS/BLSDM.Komdigi/2026",
    description: "Menyelesaikan pelatihan micro skill Dasar-dasar Keamanan AI (0,8 jam) dari Pusbang Ekosistem SDM Komdigi.",
    tags: ["AI Security", "Micro Skill"],
    image: "/certificates/komdigi-dasar-keamanan-ai.png",
    orientation: "landscape",
    verifyUrl: "",
  },
  {
    id: "komdigi-ai-engineer",
    title: "AI Engineer For Milenial (Micro Skill)",
    issuer: "Komdigi · Digital Talent Scholarship 2026",
    date: "23 Feb 2026",
    credentialId: "22910029850-15722/MS/BLSDM.Komdigi/2026",
    description: "Menyelesaikan pelatihan micro skill AI Engineer For Milenial (1 jam) dari Pusat Pengembangan Literasi Digital Komdigi.",
    tags: ["AI Engineering", "Micro Skill"],
    image: "/certificates/komdigi-ai-engineer-for-milenial.png",
    orientation: "landscape",
    verifyUrl: "",
  },
    {
    id: "umaryland-ai-career",
    title: "AI and Career Empowerment",
    issuer: "University of Maryland Robert H. Smith School of Business",
    date: "3 Apr 2026",
    credentialId: "",
    description: "Menyelesaikan kursus non-kredit AI and Career Empowerment melalui University of Maryland Robert H. Smith School of Business.",
    tags: ["Artificial Intelligence", "Career Development"],
    image: "/certificates/umaryland-ai-career-empowerment.png",
    orientation: "landscape",
    verifyUrl: "",
  },
  {
    id: "dicoding-java",
    title: "Memulai Pemrograman Dengan Java",
    issuer: "Dicoding Indonesia",
    date: "10 Feb 2026",
    credentialId: "0LZ0YOOY3X65",
    description: "Lulus kelas Memulai Pemrograman Dengan Java dari Dicoding Academy.",
    tags: ["Java", "Programming"],
    image: "/certificates/dicoding-pemrograman-java.png",
    orientation: "landscape",
    verifyUrl: "https://www.dicoding.com/certificates/0LZ0YOOY3X65",
  },
  {
    id: "dicoding-c",
    title: "Memulai Pemrograman Dengan C",
    issuer: "Dicoding Indonesia",
    date: "4 Feb 2026",
    credentialId: "NVP7JM1VOXR0",
    description: "Lulus kelas Memulai Pemrograman Dengan C dari Dicoding Academy.",
    tags: ["C", "Programming"],
    image: "/certificates/dicoding-pemrograman-c.png",
    orientation: "landscape",
    verifyUrl: "https://www.dicoding.com/certificates/NVP7JM1VOXR0",
  },
  {
    id: "cba-forage-se",
    title: "Software Engineering Job Simulation",
    issuer: "Commonwealth Bank · Forage",
    date: "6 Apr 2026",
    credentialId: "69d0871d9ac693e04042a83b",
    description: "Menyelesaikan simulasi kerja: memodifikasi backend .NET dan frontend React/Redux, menangani permintaan klien, menulis test, dan membuat pull request.",
    tags: [".NET", "React", "Redux", "Software Engineering"],
    image: "/certificates/cba-forage-software-engineering.png",
    orientation: "landscape",
    verifyUrl: "",
  },
    {
    id: "cisco-intro-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "2 Feb 2026",
    credentialId: "",
    description: "Menyelesaikan kursus dasar keamanan siber: mempelajari ancaman siber umum, kerentanan jaringan, cara melindungi data pribadi dan organisasi, serta langkah-langkah menjaga keamanan online.",
    tags: ["Cybersecurity", "Network Security", "Cisco", "Information Security"],
    image: "/certificates/Sertifikat-Cybersecurity.png",
    orientation: "landscape",
    verifyUrl: "",
  },

];

export default function CertificatesSection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="certificates" className="w-full font-try-body animate-fadeIn space-y-4 pt-0">
      
      {/* HEADER SECTION */}
      <div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 font-try-mono text-xs tracking-wider uppercase mb-3">
          <Award className="w-3.5 h-3.5 text-cyan-400" />
          <span>// CERTIFICATIONS &amp; CREDENTIALS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-try-title">
          Professional{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300">
            Certificates
          </span>
        </h2>
        <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-3xl font-light">
          Sertifikat kursus dan tes keahlian di bidang rekayasa perangkat lunak, machine learning, jaringan, dan penyimpanan data.
        </p>
      </div>

      {/* GRID SERTIFIKAT - KARTU LEBAR DENGAN FOTO UTUH (OBJECT-CONTAIN) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {CERTIFICATES_DATA.map((cert) => (
          <div
            key={cert.id}
            className="w-full p-6 sm:p-7 rounded-3xl bg-[#121F39]/90 border border-cyan-500/20 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between gap-6 group"
          >
            {/* 1. FOTO SERTIFIKAT: LANDSCAPE = UKURAN SERAGAM, PORTRAIT = MENGIKUTI GAMBAR */}
            <div 
              className={`relative rounded-2xl overflow-hidden border border-white/[0.08] group-hover:border-cyan-400/50 transition-all cursor-pointer shadow-lg ${
                cert.orientation === "portrait" ? "w-fit max-w-full mx-auto" : "w-full aspect-[3/2] bg-white"
              }`}
              onClick={() => setSelectedImage(cert.image)}
            >
              <img
                src={cert.image}
                alt={cert.title}
                className={`block group-hover:scale-105 transition-transform duration-500 ${
                  cert.orientation === "portrait" ? "max-w-full h-auto max-h-[340px]" : "w-full h-full object-contain"
                }`}
              />

              {/* Overlay Hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                <span className="flex items-center gap-1.5 font-try-mono text-xs text-slate-950 bg-cyan-400 font-bold px-3.5 py-2 rounded-full shadow-xl">
                  <Eye className="w-4 h-4" /> KLIK UNTUK MEMPERBESAR
                </span>
              </div>

              {/* Badge Issuer di atas */}
              <span className="absolute top-3 left-3 font-try-mono text-[10px] px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-cyan-500/30 text-cyan-300 flex items-center gap-1 shadow-md">
                <ShieldCheck className="w-3.5 h-3.5" />
                {cert.issuer}
              </span>
            </div>

            {/* 2. DETAIL INFORMASI */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-try-mono text-slate-400">
                <span className="text-cyan-400 font-semibold">{cert.date}</span>
                {cert.credentialId && <span>ID: {cert.credentialId}</span>}
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors font-try-title">
                {cert.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-light">
                {cert.description}
              </p>
            </div>

            {/* 3. FOOTER KARTU: TAGS & TOMBOL VERIFY */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {cert.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-try-mono text-[10px] px-2.5 py-1 rounded-md bg-[#0d162a]/80 border border-cyan-500/20 text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-try-mono text-xs transition-all shadow-md shadow-cyan-500/20 active:scale-95 flex-shrink-0"
                >
                  Verify <ExternalLink size={13} />
                </a>
              )}
            </div>

          </div>
        ))}
      </div>

      {/* FOOTER KECIL */}
      <div className="flex items-center justify-between text-xs font-try-mono text-slate-400 pt-2">
        <span className="flex items-center gap-2">
          <Terminal size={14} className="text-cyan-400" />
          CERTIFICATES &bull; CONTINUOUS LEARNING
        </span>
        <span className="text-cyan-400 font-bold">TOTAL: {String(CERTIFICATES_DATA.length).padStart(2, "0")} CERTIFICATES</span>
      </div>

      {/* ================= LIGHTBOX MODAL FULLSCREEN ================= */}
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
                alt="Certificate Full Preview"
                className="max-w-full max-h-[80vh] object-contain rounded-xl mx-auto"
              />
              <div className="p-3 text-center font-try-mono text-xs text-slate-300">
                <span>// OFFICIAL_CERTIFICATE_CREDENTIAL &bull; FULL VIEW</span>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}