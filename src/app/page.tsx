"use client";

import React, { useState } from "react";
import FullSidebar from "@/components/navigation/FullSidebar";
import Hero from "@/components/sections/Hero";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import CertificatesSection from "@/components/sections/CertificatesSection"; // <-- Ditambah baris ini saja
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  const [activeTab, setActiveTab] = useState("hero");

  return (
    <div className="relative min-h-screen bg-[#070a12] text-slate-100 antialiased flex selection:bg-cyan-500 selection:text-slate-950 overflow-x-hidden font-sans">
      
      {/* ================= CAHAYA ATMOSFER DI BELAKANG KARTU ================= */}
      
      {/* 1. Aurora Cyan di Belakang Kartu Kiri (Teks Hero) */}
      <div className="fixed top-1/4 left-[20%] w-[550px] h-[450px] bg-gradient-to-tr from-cyan-500/20 via-sky-600/15 to-transparent blur-[120px] pointer-events-none -z-10" />

      {/* 2. Aurora Indigo/Blue di Belakang Kartu Kanan (Foto Jas) */}
      <div className="fixed top-1/3 right-[5%] w-[500px] h-[550px] bg-gradient-to-bl from-blue-600/20 via-indigo-700/15 to-transparent blur-[130px] pointer-events-none -z-10" />

      {/* 3. Top Rim Spotlight (Pendaran Halus dari Atas Tengah) */}
      <div className="fixed -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-cyan-400/10 blur-[110px] pointer-events-none -z-10" />

      {/* 4. Tekstur Titik Micro-Dot Halus (Memberi Struktur Tanpa Bikin Silau) */}
      <div 
        className="fixed inset-0 pointer-events-none -z-20 opacity-25"
        style={{
          backgroundImage: `radial-gradient(rgba(34, 211, 238, 0.3) 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }}
      />

      {/* ================= SIDEBAR ================= */}
      <FullSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* ================= KONTEN UTAMA ================= */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen w-full">
        <main className={`w-full max-w-6xl mx-auto px-6 py-10 lg:py-14 flex flex-col flex-1 ${activeTab === "projects" ? "justify-start" : "justify-center"}`}>
          {activeTab === "hero" && <Hero />}
          {activeTab === "about" && <AboutSection />}
          {activeTab === "projects" && <ProjectsSection />}
          {activeTab === "skills" && (
            <div className="w-full bg-[#080d1a]/80 rounded-3xl p-8 border border-white/[0.08] backdrop-blur-2xl shadow-2xl">
              <SkillsSection />
            </div>
          )}
        {activeTab === "experience" && (
            <div className="w-full bg-[#080d1a]/80 rounded-3xl p-8 border border-white/[0.08] backdrop-blur-2xl shadow-2xl -mt-8">
              <ExperienceSection />
            </div>
          )}
          {activeTab === "certificates" && (
           <div className="w-full bg-[#080d1a]/80 rounded-3xl p-8 border border-white/[0.08] backdrop-blur-2xl shadow-2xl -mt-8">
              <CertificatesSection />
            </div>
          )}
          {activeTab === "contact" && (
          <div className="w-full bg-[#080d1a]/80 rounded-3xl p-8 border border-white/[0.08] backdrop-blur-2xl shadow-2xl -mt-8">
              <ContactSection />
            </div>
          )}
        </main>
      </div>

    </div>
  );
}