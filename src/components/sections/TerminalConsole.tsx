"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, CornerDownLeft } from "lucide-react";
import { PERSONAL_INFO, SKILLS_DATA } from "@/data/portfolioData";

interface HistoryItem {
  command: string;
  output: React.ReactNode;
}

export default function TerminalConsole() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: "welcome",
      output: (
        <span className="text-neutral-400">
          Immanuel Core CLI v1.0.0. Ketik <span className="text-emerald-400 font-bold">help</span> untuk daftar perintah.
        </span>
      ),
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    let result: React.ReactNode = "";

    switch (cmd) {
      case "help":
        result = (
          <div className="grid grid-cols-2 gap-1 text-xs text-neutral-300">
            <div><span className="text-cyan-400 font-bold">whoami</span> : Ringkasan role</div>
            <div><span className="text-cyan-400 font-bold">skills</span> : Tech stack data</div>
            <div><span className="text-cyan-400 font-bold">contact</span> : Info kontak</div>
            <div><span className="text-cyan-400 font-bold">clear</span> : Bersihkan layar</div>
          </div>
        );
        break;

      case "whoami":
        result = (
          <span className="text-neutral-300">
            {PERSONAL_INFO.name} — {PERSONAL_INFO.role} ({PERSONAL_INFO.subRole})
          </span>
        );
        break;

      case "skills":
        result = (
          <div className="text-xs space-y-1">
            {SKILLS_DATA.map((s, idx) => (
              <div key={idx}>
                <span className="text-amber-400 font-semibold">[{s.category}]:</span>{" "}
                <span className="text-neutral-300">{s.items.join(", ")}</span>
              </div>
            ))}
          </div>
        );
        break;

      case "contact":
        result = (
          <span className="text-neutral-300">
            Email: {PERSONAL_INFO.socials.email.replace("mailto:", "")}
          </span>
        );
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      default:
        result = (
          <span className="text-rose-400">
            Command &apos;{cmd}&apos; tidak dikenal. Ketik &apos;help&apos;.
          </span>
        );
    }

    setHistory((prev) => [...prev, { command: cmd, output: result }]);
    setInput("");
  };

  return (
    <div className="w-full rounded-xl border border-white/[0.08] bg-black/90 font-mono shadow-2xl overflow-hidden flex flex-col h-[340px]">
      <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-900/60 border-b border-white/[0.06] text-xs text-neutral-400">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="ml-2 font-mono text-[11px] text-neutral-400 flex items-center gap-1.5">
            <TerminalIcon size={13} /> immanuel@workstation:~
          </span>
        </div>
        <span className="text-[10px] text-neutral-500">bash</span>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs leading-relaxed">
        {history.map((item, index) => (
          <div key={index} className="space-y-1">
            <div className="flex items-center gap-2 text-neutral-400">
              <span className="text-emerald-400">➜</span>
              <span className="text-cyan-400 font-semibold">~</span>
              <span className="text-white">{item.command}</span>
            </div>
            <div className="pl-4">{item.output}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleCommand} className="flex items-center gap-2 px-4 py-3 bg-neutral-950 border-t border-white/[0.06]">
        <span className="text-emerald-400 font-mono text-sm">➜</span>
        <span className="text-cyan-400 font-mono text-xs">~</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ketik command (whoami, skills, contact, help)..."
          className="flex-1 bg-transparent text-white font-mono text-xs focus:outline-none placeholder:text-neutral-600"
        />
        <button type="submit" className="text-neutral-500 hover:text-white transition-colors">
          <CornerDownLeft size={14} />
        </button>
      </form>
    </div>
  );
}