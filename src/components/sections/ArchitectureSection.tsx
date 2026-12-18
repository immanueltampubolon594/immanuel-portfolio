import React from "react";
import SpotlightCard from "../ui/SpotlightCard";
import { SYSTEM_STACK, PIPELINE_STEPS } from "@/data/portfolioData";
import { Layers, GitFork } from "lucide-react";

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="w-full space-y-8">
      <div className="space-y-2">
        <div className="text-xs font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-2">
          <GitFork size={14} /> Full-Cycle Engineering Flow
        </div>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
          System Architecture &amp; Pipeline
        </h2>
        <p className="text-sm text-neutral-400 max-w-2xl">
          Bagaimana saya membangun sistem: memadukan kecerdasan buatan, arsitektur backend cepat, dan otomatisasi kontainer.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {PIPELINE_STEPS.map((pipe) => (
          <SpotlightCard key={pipe.step} className="p-4 flex flex-col justify-between gap-3">
            <span className="text-2xl font-mono font-bold text-neutral-700">{pipe.step}</span>
            <div>
              <h3 className="text-sm font-semibold text-white">{pipe.name}</h3>
              <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{pipe.detail}</p>
            </div>
          </SpotlightCard>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SYSTEM_STACK.map((pillar, idx) => (
          <SpotlightCard key={idx} className="p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-medium text-neutral-300">
                {pillar.layer}
              </span>
              <Layers size={15} className="text-neutral-500" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {pillar.techs.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.04] border border-white/[0.07] text-neutral-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}