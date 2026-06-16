"use client";

import React from "react";
import { motion } from "framer-motion";
import { ClipboardList, Search, Eye, BarChart2, BookOpen, Tv, CheckCircle2 } from "lucide-react";

const TIMELINE_STEPS = [
  {
    phase: "01",
    title: "Planning Phase",
    icon: ClipboardList,
    date: "Initialization",
    desc: "Defining research scope, setting operational parameters, assigning interdisciplinary targets, and drafting project milestones.",
    details: ["Aero structural bounds", "CSE telemetry integration", "Workflow sync"],
  },
  {
    phase: "02",
    title: "Research Phase",
    icon: Search,
    date: "Literature Survey",
    desc: "In-depth review of public scientific resources detailing radar doppler formulas, encrypted communication lines, and flight avionics.",
    details: ["Navic GPS standards", "Doppler math models", "Decryption audits"],
  },
  {
    phase: "03",
    title: "Information Collection",
    icon: Eye,
    date: "Data Assembly",
    desc: "Compiling system parameters regarding aircraft layout coordinates, telemetry signal paths, and cyber warfare security shields.",
    details: ["Avionics signal logs", "Security checklists", "Physical telemetry feeds"],
  },
  {
    phase: "04",
    title: "Analysis Phase",
    icon: BarChart2,
    date: "System Evaluation",
    desc: "Evaluating the gathered research data, modeling radar scanners, and organizing technical components for database synchronization.",
    details: ["Radar wave modeling", "Coordinate mapping calculations", "Code structure logs"],
  },
  {
    phase: "05",
    title: "Documentation Phase",
    icon: BookOpen,
    date: "Technical Synthesis",
    desc: "Drafting the research paper, compiling comprehensive engineering spreadsheets, formatting logs, and documenting findings.",
    details: ["Structured PDF drafts", "System block diagrams", "Markdown write-ups"],
  },
  {
    phase: "06",
    title: "Presentation Phase",
    icon: Tv,
    date: "Digital Exposition",
    desc: "Developing the digital presentation, crafting slides, and building the interactive website dashboard to display findings.",
    details: ["Next.js/React framework", "Holographic WebGL scene", "HUD slider metrics"],
  },
  {
    phase: "07",
    title: "Project Completion",
    icon: CheckCircle2,
    date: "Final Sign-off",
    desc: "Final auditing of deliverables, verifying page scores, packaging the research folders, and delivering findings to base advisors.",
    details: ["Build checks complete", "Final report delivery", "Team sign-off"],
  },
];

export default function TimelineSection() {
  return (
    <section id="timeline" className="py-24 px-6 relative max-w-7xl mx-auto overflow-hidden">
      {/* Background Glowing Lights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-highlight/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="text-center mb-20">
        <span className="hud-text text-accent text-xs font-bold tracking-[0.25em] uppercase">
          03 // STRATEGIC ROUTE
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide uppercase mt-2 font-display">
          Operation Overview
        </h2>
        <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full shadow-[0_0_8px_#3B82F6]" />
      </div>

      <div className="relative">
        {/* Central Vertical Timeline Line (glowing) */}
        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-accent/15 via-accent/50 to-highlight/30 shadow-[0_0_8px_#3B82F6]" />

        <div className="space-y-12">
          {TIMELINE_STEPS.map((step, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={idx}
                className="relative flex flex-col md:flex-row md:justify-between items-start md:items-center w-full"
              >
                {/* Timeline Node (Glowing central radar circle) */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-[7px] md:-translate-x-1/2 w-4 h-4 rounded-full bg-secondary border border-accent flex items-center justify-center z-10">
                  <div className="w-1.5 h-1.5 rounded-full bg-highlight animate-ping absolute" />
                  <div className="w-1.5 h-1.5 rounded-full bg-highlight" />
                </div>

                {/* Left/Right Card Wrapper */}
                <div
                  className={`w-full md:w-[46%] pl-10 md:pl-0 ${
                    isLeft ? "md:text-right md:order-1" : "md:order-2 md:col-start-2"
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -45 : 45 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6 }}
                    className="glass-panel p-6 rounded-lg border border-accent/15 relative hover:border-accent/40 group cursor-default"
                  >
                    {/* Corner Tag */}
                    <div className="absolute top-2 right-3 font-mono text-[9px] text-zinc-500 font-semibold uppercase">
                      {step.date}
                    </div>

                    {/* Content Header */}
                    <div className={`flex items-center gap-3 mb-3 ${isLeft ? "md:flex-row-reverse" : ""}`}>
                      <div className="p-2 rounded bg-accent/10 border border-accent/20 text-accent group-hover:text-highlight group-hover:shadow-[0_0_10px_rgba(255,214,10,0.3)] transition-all">
                        <step.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-mono text-[9px] text-accent tracking-[0.2em] font-semibold">
                          PHASE-{step.phase}
                        </span>
                        <h3 className="hud-text text-sm font-bold text-white tracking-wider">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    {/* Desc */}
                    <p className="text-zinc-400 text-xs leading-relaxed mb-4">
                      {step.desc}
                    </p>

                    {/* Mini tech specs list */}
                    <div className={`flex flex-wrap gap-2 ${isLeft ? "md:justify-end" : ""}`}>
                      {step.details.map((detail, dIdx) => (
                        <span
                          key={dIdx}
                          className="font-mono text-[8px] tracking-widest uppercase bg-accent/5 border border-accent/10 text-accent px-2 py-0.5 rounded"
                        >
                          {detail}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Empty placeholder spacer for desktop symmetry */}
                <div className="hidden md:block w-[46%] order-2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
