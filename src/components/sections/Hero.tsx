  "use client";

  import React, { useState, useEffect } from "react";
  import { PERSONAL_INFO } from "@/data/portfolioData";
  import { ArrowDownToLine, Mail, ArrowUpRight, MapPin } from "lucide-react";

  const ROLES = [
    "AI Enthusiast",
    "Software Engineer",
    "DevOps Engineer"
  ];

  export default function Hero() {
    // Logika Animasi Typewriter Berganti Peran Otomatis
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
      const fullRole = ROLES[currentRoleIndex];
      const typingSpeed = isDeleting ? 40 : 80;

      const timer = setTimeout(() => {
        if (!isDeleting) {
          // Sedang mengetik maju
          setDisplayedText(fullRole.substring(0, displayedText.length + 1));
          if (displayedText === fullRole) {
            // Tunggu 1.5 detik setelah selesai mengetik, baru hapus
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          // Sedang menghapus mundur
          setDisplayedText(fullRole.substring(0, displayedText.length - 1));
          if (displayedText === "") {
            setIsDeleting(false);
            // Ganti ke peran berikutnya
            setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
          }
        }
      }, typingSpeed);

      return () => clearTimeout(timer);
    }, [displayedText, isDeleting, currentRoleIndex]);

    return (
      <section id="hero" className="w-full pt-1 pb-4">
        <div className="flex flex-col xl:flex-row items-stretch justify-between gap-6 w-full">
          
          {/* KOTAK KIRI */}
          <div className="flex-1 min-h-[580px] p-8 sm:p-12 rounded-3xl bg-[#0a0c13]/60 backdrop-blur-xl border border-white/[0.1] flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-7 relative z-10">
              {/* Status Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>Available for Roles &amp; Internships</span>
              </div>

              {/* Headline Nama */}
              <div className="space-y-1.5">
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-tight">
                  Hi, I&apos;m{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300">
                    Immanuel
                  </span>
                </h1>
                <h2 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-tight">
                  Tampubolon
                </h2>
                
                {/* ANIMASI TYPEWRITER BERGANTI PERAN DISINI */}
                <div className="text-base sm:text-xl font-mono text-slate-300 flex items-center gap-2 pt-2 min-h-[36px]">
                  <span className="text-cyan-400 font-bold">&gt;</span>
                  <span className="text-white font-semibold">{displayedText}</span>
                  {/* Kursor Berkedip */}
                  <span className="w-2 h-5 bg-cyan-400 inline-block animate-pulse" />
                </div>
              </div>

              {/* Tagline / Deskripsi Bio */}
              <p className="text-slate-300 text-base leading-relaxed max-w-xl font-normal">
                                            I build AI systems across LLMs, RAG, speech AI and computer vision, and turn them into applications that actually run on a server.
              </p>

              {/* Meta Info */}
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300 pt-2">
                <MapPin size={15} className="text-cyan-400" />
                <span>Based in Indonesia • Remote / On-site Ready</span>
              </div>
            </div>

            {/* Action Buttons & Links */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/[0.08] relative z-10">
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-cyan-500/20 active:scale-95"
                >
                  <ArrowDownToLine size={15} /> Unduh CV / Resume
                </a>

                <a
                  href={PERSONAL_INFO.socials.email}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.08] text-slate-200 text-xs font-medium transition-all"
                >
                  <Mail size={15} /> Hubungi Saya
                </a>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-400 transition-colors flex items-center gap-1"
                >
                  GitHub <ArrowUpRight size={12} />
                </a>
                <span>•</span>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-400 transition-colors flex items-center gap-1"
                >
                  LinkedIn <ArrowUpRight size={12} />
                </a>
              </div>
            </div>
          </div>

          {/* KOTAK KANAN: FOTO */}
          <div className="w-full xl:w-84 rounded-3xl bg-[#0a0c13]/60 border border-white/[0.1] backdrop-blur-xl overflow-hidden flex flex-col justify-between relative group shadow-2xl flex-shrink-0 min-h-[580px]">
            <div className="relative w-full h-[500px] overflow-hidden bg-slate-900/40">
              <img
                src="/profile.jpg"
                alt="Immanuel Tampubolon"
                className="w-full h-full object-cover object-top filter grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0c13] via-transparent to-transparent" />
            </div>

                    <div className="p-6 pt-0 relative z-10">
              <div className="text-center space-y-1">
                <div className="text-base font-bold text-white tracking-tight">Immanuel Tampubolon</div>
             
              </div>
              <span className="absolute right-6 bottom-6 text-xs font-mono text-cyan-400 font-bold">IDN</span>
            </div>
          </div>

        </div>
      </section>
    );
  }