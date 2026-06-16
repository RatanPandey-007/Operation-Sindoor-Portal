"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Plane,
  Code,
  Compass,
  Cpu,
  Search,
  BookOpen,
  Tv,
  Layout,
  Workflow,
  Wrench,
} from "lucide-react";

const AERO_PERSPECTIVES = [
  {
    icon: Wrench,
    title: "Aircraft Systems",
    desc: "Investigating aerodynamic flight profiles, lift variables, thrust vectors, and mechanical airframe constraints.",
  },
  {
    icon: Compass,
    title: "Mission Planning",
    desc: "Mapping coordinate telemetry waypoints, optimal fuel allocations, and tactical flight logistics scenarios.",
  },
  {
    icon: Workflow,
    title: "Operational Analysis",
    desc: "Evaluating Doppler radar scanning parameters, ground telecommunication link configurations, and satellite grids.",
  },
  {
    icon: Search,
    title: "Technical Research",
    desc: "Assessing aircraft structure documentation, military-grade encryptions, and flight physics formulas.",
  },
];

const CSE_PERSPECTIVES = [
  {
    icon: Code,
    title: "Website Development",
    desc: "Building modular codebases, structuring TypeScript configurations, and styling glassmorphism cards.",
  },
  {
    icon: BookOpen,
    title: "Technical Documentation",
    desc: "Structuring engineering logs, formatting data tables, drafting research write-ups, and compiling reports.",
  },
  {
    icon: Search,
    title: "Research Contributions",
    desc: "Gathering coordinates telemetry details, analyzing data records, and auditing public defense facts.",
  },
  {
    icon: Layout,
    title: "Information Organization",
    desc: "Managing database structure schema, file routes, indexing system logs, and structuring timelines.",
  },
  {
    icon: Cpu,
    title: "Technology Analysis",
    desc: "Deciphering cyber security firewalls, Doppler radar formulas, and drone navigation math models.",
  },
  {
    icon: Tv,
    title: "Digital Presentation",
    desc: "Structuring high-tech slides, designing user interfaces, and formatting digital dashboards.",
  },
];

export default function EngineeringPerspectives() {
  return (
    <section id="contribution" className="py-24 px-6 relative max-w-7xl mx-auto overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-highlight/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="text-center mb-20">
        <span className="hud-text text-accent text-xs font-bold tracking-[0.25em] uppercase">
          05 // DISCIPLINE INTEGRATION
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide uppercase mt-2 font-display">
          Engineering Perspectives
        </h2>
        <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full shadow-[0_0_8px_#3B82F6]" />
      </div>

      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Aeronautical Engineering (4 Cards) */}
        <div className="lg:col-span-4 flex flex-col justify-center space-y-6 order-2 lg:order-1">
          <div className="border-b border-accent/25 pb-2 mb-2">
            <span className="hud-text text-accent text-[10px] tracking-widest font-bold uppercase block mb-1">
              DISCIPLINE // AERO
            </span>
            <h3 className="text-lg font-bold text-white uppercase flex items-center gap-2">
              <Plane className="w-5 h-5 text-accent animate-pulse-slow" />
              Aeronautical Engineering
            </h3>
          </div>

          {AERO_PERSPECTIVES.map((node, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ scale: 1.02, x: 5 }}
              className="glass-panel p-5 rounded-lg border border-accent/15 flex gap-4 items-start relative group hover:border-accent/40"
            >
              <div className="p-2.5 rounded bg-accent/10 border border-accent/20 text-accent group-hover:text-highlight group-hover:border-highlight group-hover:shadow-[0_0_10px_rgba(255,214,10,0.2)] transition-all">
                <node.icon className="w-4.5 h-4.5" />
              </div>
              <div>
                <h4 className="hud-text text-[11px] font-bold text-white mb-1 tracking-wider group-hover:text-glow-blue">
                  {node.title}
                </h4>
                <p className="text-zinc-400 text-[10.5px] leading-relaxed">
                  {node.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Center Graphic: Glowing Synergic Core HUD */}
        <div className="lg:col-span-4 flex flex-col justify-center items-center relative order-1 lg:order-2 h-72 lg:h-auto py-10 lg:py-0">
          {/* Animated Connecting SVG Lines (Desktop Only) */}
          <div className="absolute inset-0 pointer-events-none hidden lg:block">
            <svg className="w-full h-full" viewBox="0 0 400 400" fill="none">
              {/* Left Branch lines */}
              <path
                d="M 200 200 L 50 80 M 200 200 L 50 160 M 200 200 L 50 240 M 200 200 L 50 320"
                stroke="rgba(59, 130, 246, 0.15)"
                strokeWidth="1.5"
              />
              {/* Right Branch lines */}
              <path
                d="M 200 200 L 350 60 M 200 200 L 350 110 M 200 200 L 350 165 M 200 200 L 350 220 M 200 200 L 350 275 M 200 200 L 350 330"
                stroke="rgba(59, 130, 246, 0.15)"
                strokeWidth="1.5"
              />
              
              {/* Pulsing signal dots traveling on paths */}
              <circle r="3" fill="#FFD60A">
                <animateMotion
                  path="M 200 200 L 50 160"
                  dur="3.2s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle r="2.5" fill="#3B82F6">
                <animateMotion
                  path="M 200 200 L 350 220"
                  dur="4s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle r="3" fill="#3B82F6">
                <animateMotion
                  path="M 200 200 L 50 320"
                  dur="2.8s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle r="2.5" fill="#FFD60A">
                <animateMotion
                  path="M 200 200 L 350 60"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
            </svg>
          </div>

          {/* Central Synergy Target Circle */}
          <div className="relative w-44 h-44 flex items-center justify-center">
            {/* Spinning Radar concentric rings */}
            <div className="absolute inset-0 rounded-full border border-accent/15 border-dashed animate-radar" />
            <div className="absolute inset-4 rounded-full border border-highlight/20 border-dashed animate-spin-slow" />
            <div className="absolute inset-8 rounded-full border border-accent/30 animate-pulse" />

            {/* Inner Synergy Badge */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative w-28 h-28 rounded-full bg-gradient-to-br from-[#07152D] to-secondary border border-accent flex flex-col items-center justify-center text-center shadow-[0_0_25px_rgba(59,130,246,0.2)] hover:shadow-[0_0_40px_rgba(59,130,246,0.4)] transition-all z-10 cursor-pointer"
            >
              <Workflow className="w-8 h-8 text-accent animate-pulse-slow mb-1" />
              <span className="font-mono text-[8px] text-zinc-500 tracking-[0.25em] font-semibold">
                SYNERGY CORE
              </span>
              <span className="hud-text text-xs font-bold text-white tracking-widest text-glow-blue -mt-0.5">
                COLLABORATIVE
              </span>
            </motion.div>
          </div>
        </div>

        {/* Right Column: Computer Science Engineering (6 Cards) */}
        <div className="lg:col-span-4 flex flex-col justify-center space-y-4 order-3">
          <div className="border-b border-accent/25 pb-2 mb-2">
            <span className="hud-text text-accent text-[10px] tracking-widest font-bold uppercase block mb-1">
              DISCIPLINE // CSE
            </span>
            <h3 className="text-lg font-bold text-white uppercase flex items-center gap-2">
              <Code className="w-5 h-5 text-accent animate-pulse-slow" />
              Computer Science
            </h3>
          </div>

          {CSE_PERSPECTIVES.map((node, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ scale: 1.02, x: -5 }}
              className="glass-panel p-4 rounded-lg border border-accent/15 flex gap-4 items-start relative group hover:border-accent/40"
            >
              <div className="p-2.5 rounded bg-accent/10 border border-accent/20 text-accent group-hover:text-highlight group-hover:border-highlight group-hover:shadow-[0_0_10px_rgba(255,214,10,0.2)] transition-all">
                <node.icon className="w-4.5 h-4.5" />
              </div>
              <div>
                <h4 className="hud-text text-[11px] font-bold text-white mb-1 tracking-wider group-hover:text-glow-blue">
                  {node.title}
                </h4>
                <p className="text-zinc-400 text-[10.5px] leading-relaxed">
                  {node.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
