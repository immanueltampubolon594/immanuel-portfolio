"use client";

import { useState, useRef, useEffect } from "react";
import { 
  Home, 
  User, 
  FolderGit2, 
  Cpu, 
  Briefcase, 
  Mail, 
  Award, 
  Activity,
  Terminal,
  Music,
  Play,
  Pause,
  Volume2,
  VolumeX
} from "lucide-react";

const NAV_ITEMS = [
  { id: "hero", name: "Home", icon: Home },
  { id: "about", name: "About Me", icon: User },
  { id: "projects", name: "Projects", icon: FolderGit2 },
  { id: "skills", name: "Tech Stack", icon: Cpu },
  { id: "experience", name: "Experience & Edu", icon: Briefcase },
  { id: "certificates", name: "Certificates", icon: Award },
  { id: "contact", name: "Contact", icon: Mail },
];

interface FullSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function FullSidebar({ activeTab, setActiveTab }: FullSidebarProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Memuat file musik dari folder public/background-music.mp3
    audioRef.current = new Audio("/background-music.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch((err) => {
        console.log("Audio play blocked:", err);
      });
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <aside
      style={{ scrollbarWidth: "thin", scrollbarColor: "#94A3B8 #0D182E" }}
      className="fixed left-0 top-0 w-68 h-screen bg-[#0D182E] border-r border-sky-300/20 p-5 flex flex-col justify-between select-none font-try-body z-40 overflow-y-auto"
    >      
      {/* ================= ATAS: PROFIL & NAVIGASI ================= */}
      <div className="space-y-6">
        
        {/* KARTU PROFIL UTAMA */}
        <div className="p-3.5 rounded-2xl bg-[#14213D] border border-sky-300/20 flex items-center gap-3.5 shadow-md">
                    <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 border border-white/10 flex-shrink-0 flex items-center justify-center">
            <span className="font-try-title text-sm font-bold text-slate-950">IT</span>
          </div>
          <div className="overflow-hidden">
            <h2 className="font-try-title text-sm font-bold text-white tracking-tight truncate">
              Immanuel T.
            </h2>
            <p className="font-try-mono text-[11px] text-cyan-400 truncate flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Software &amp; AI
            </p>
          </div>
        </div>

        {/* MENU NAVIGASI */}
        <div className="space-y-1.5">
          <p className="font-try-mono text-[10px] tracking-wider text-slate-400 px-3 uppercase mb-2">
            Navigation
          </p>
          
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group text-left ${
                  isActive
                    ? "bg-cyan-400/15 border border-cyan-400/50 text-white shadow-[0_0_12px_rgba(34,211,238,0.15)]"
                    : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <Icon className={`w-4 h-4 transition-colors ${
                  isActive ? "text-cyan-400" : "text-slate-400 group-hover:text-cyan-300"
                }`} />
                <span className="font-try-title">{item.name}</span>
              </button>
            );
          })}
        </div>

      </div>

      {/* ================= BAWAH: FOCUS STATE, WIDGET MUSIK & INFO ================= */}
      <div className="space-y-3.5 pt-2">
        
        {/* FOCUS STATE CARD */}
        <div className="p-3.5 rounded-2xl bg-[#14213D] border border-sky-300/20 space-y-2 shadow-inner">
          <div className="flex items-center justify-between font-try-mono text-[10px] text-cyan-400">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3 h-3 text-cyan-400" />
              FOCUS STATE
            </span>
            <span className="text-slate-400">10.56</span>
          </div>
          <p className="text-xs text-slate-200 font-medium font-try-title leading-snug">
            AI · Software Engineer · DevOps Engineering
          </p>

          <div className="pt-0.5 flex items-center gap-1.5 text-[11px] font-try-mono text-cyan-300">
            <Terminal className="w-3 h-3" />
            <span>Ready to Collaborate</span>
          </div>
        </div>

        {/* ================= WIDGET PEMUTAR MUSIK ================= */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-[#14213D] border border-sky-300/20 shadow-inner">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className={`p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 ${isPlaying ? "animate-pulse" : ""}`}>
              <Music className="w-3.5 h-3.5" />
            </div>
            <div className="overflow-hidden">
              <p className="font-try-title text-xs font-bold text-white truncate">
                About You
              </p>
              <p className="font-try-mono text-[9px] text-slate-400 truncate">
                {isPlaying ? "Now Playing..." : "Paused"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            {/* Tombol Play/Pause */}
            <button
              type="button"
              onClick={togglePlay}
              className="p-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all shadow-md active:scale-95"
              title={isPlaying ? "Pause Music" : "Play Music"}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </button>

            {/* Tombol Mute/Unmute */}
            {isPlaying && (
              <button
                type="button"
                onClick={toggleMute}
                className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-slate-300 border border-white/10 transition-all"
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>
        </div>

        {/* FOOTER METADATA */}
        <div className="pt-2.5 border-t border-sky-300/20 flex items-center justify-between text-xs text-slate-400 font-try-mono">
          <span className="flex items-center gap-1.5 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            Indonesia
          </span>

          <div className="flex items-center gap-1.5">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-1 rounded-lg hover:bg-white/[0.08] hover:text-white transition-colors"
              title="GitHub"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-1 rounded-lg hover:bg-white/[0.08] hover:text-white transition-colors"
              title="LinkedIn"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between font-try-mono text-[10px] text-slate-400">
          <span className="text-cyan-400/90 font-semibold">NODE: ACTIVE</span>
          <span>v2.5.0</span>
        </div>

      </div>

    </aside>
  );
}