"use client";

import React, { useState } from "react";
import { NAV_ITEMS } from "@/data/portfolioData";
import { User, FolderGit2, Cpu, Briefcase, Mail } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  User: <User size={18} />,
  FolderGit2: <FolderGit2 size={18} />,
  Cpu: <Cpu size={18} />,
  Briefcase: <Briefcase size={18} />,
  Mail: <Mail size={18} />,
};

export default function FloatingDock() {
  const [activeTab, setActiveTab] = useState("about");

  return (
    <aside className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden lg:block">
      <nav className="flex flex-col gap-2 p-2 rounded-2xl bg-slate-900/80 border border-white/10 backdrop-blur-2xl shadow-2xl shadow-indigo-950/20">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`group relative flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-300 ${
                isActive
                  ? "bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-500/30"
                  : "text-slate-400 hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              {iconMap[item.icon]}

              {/* Tooltip teks yang rapi */}
              <span className="absolute left-16 px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-slate-200 text-xs font-medium tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap shadow-xl">
                {item.label}
              </span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}