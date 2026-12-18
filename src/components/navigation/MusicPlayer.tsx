"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause, Music, Volume2, VolumeX } from "lucide-react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Inisialisasi audio dengan file di folder public
    audioRef.current = new Audio("/background-music.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4; // Volume 40% (pas dan tidak terlalu keras)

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
        console.log("Audio autoplay blocked by browser:", err);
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
    <div className="flex items-center justify-between p-3 rounded-2xl bg-[#14213D] border border-sky-300/20 shadow-inner font-try-body">
      <div className="flex items-center gap-2.5 overflow-hidden">
        <div className={`p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 ${isPlaying ? "animate-pulse" : ""}`}>
          <Music className="w-4 h-4" />
        </div>
        <div className="overflow-hidden">
          <p className="font-try-title text-xs font-bold text-white truncate">
            Lofi Chill Beats
          </p>
          <p className="font-try-mono text-[10px] text-slate-400 truncate">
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
  );
}