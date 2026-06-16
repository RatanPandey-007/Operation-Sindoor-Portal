"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const LEARNINGS = [
  { name: "Engineering Collaboration", rating: "98%", code: "ENG-COL" },
  { name: "Research Methodology", rating: "95%", code: "RES-MTH" },
  { name: "Technical Documentation", rating: "94%", code: "TEC-DOC" },
  { name: "Presentation Skills", rating: "90%", code: "DIS-PRS" },
  { name: "Problem Solving", rating: "96%", code: "PRB-SLV" },
  { name: "Critical Thinking", rating: "97%", code: "CRT-THK" },
  { name: "Technology Awareness", rating: "95%", code: "TEC-AWR" },
  { name: "Communication Skills", rating: "93%", code: "COM-SKL" },
  { name: "Teamwork", rating: "99%", code: "TEAM-SYS" },
];

export default function KeyLearnings() {
  return (
    <section id="skills" className="py-24 px-6 relative max-w-7xl mx-auto overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="text-center mb-16">
        <span className="hud-text text-accent text-xs font-bold tracking-[0.25em] uppercase">
          06 // INTELLECTUAL MILESTONES
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide uppercase mt-2 font-display">
          Key Learnings
        </h2>
        <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full shadow-[0_0_8px_#3B82F6]" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {LEARNINGS.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            whileHover={{ scale: 1.02 }}
            className="glass-panel p-5 rounded-lg border border-accent/15 flex flex-col justify-between relative group hover:border-accent/40 cursor-default"
          >
            {/* Tactical top layout */}
            <div className="absolute top-2.5 left-3 font-mono text-[7px] text-zinc-500 font-bold group-hover:text-accent transition-colors">
              {item.code}
            </div>

            <div className="mt-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-0.5 rounded bg-accent/10 text-accent group-hover:text-highlight transition-all">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <h3 className="hud-text text-[11px] font-bold text-white tracking-wide group-hover:text-glow-blue leading-tight">
                  {item.name}
                </h3>
              </div>
            </div>

            <div>
              {/* Telemetry data info bar */}
              <div className="flex justify-between items-center mb-1.5 font-mono text-[8px] text-zinc-500 font-bold">
                <span>VAL: CLEARANCE_OK</span>
                <span className="text-highlight group-hover:text-glow-gold transition-all">{item.rating}</span>
              </div>

              {/* Progress bar line */}
              <div className="w-full h-1 bg-zinc-950 rounded-full overflow-hidden border border-zinc-900">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: item.rating }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: idx * 0.05 + 0.2 }}
                  className="h-full bg-gradient-to-r from-accent to-highlight"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
