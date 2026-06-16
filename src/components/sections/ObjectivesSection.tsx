"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Radar,
  ShieldAlert,
  Target,
  Plane,
  Cpu,
  BookOpen,
  Tv,
  Users,
} from "lucide-react";

const OBJECTIVES = [
  {
    icon: Radar,
    num: "OBJ-01",
    title: "Understand Operation Sindoor",
    desc: "Investigate the operational timeline and tactical logistics of the training exercise, analyzing how defense coordinates were structured.",
    color: "border-accent/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]",
    glow: "bg-accent/5",
  },
  {
    icon: ShieldAlert,
    num: "OBJ-02",
    title: "Research Defence Technologies",
    desc: "Examine satellite communication links, military-grade encryptions, intrusion preventions, and sensor telemetry systems.",
    color: "border-accent/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]",
    glow: "bg-accent/5",
  },
  {
    icon: Target,
    num: "OBJ-03",
    title: "Study Strategic Operations",
    desc: "Analyze waypoint command systems, flight logistics, tracking algorithms, and airspace coordination methods.",
    color: "border-accent/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]",
    glow: "bg-accent/5",
  },
  {
    icon: Plane,
    num: "OBJ-04",
    title: "Explore Aerospace Engineering",
    desc: "Explore physical aircraft flight systems, Delta-wing structural dynamics, engine thrust, and basic avionics instrument mapping.",
    color: "border-highlight/30 hover:shadow-[0_0_20px_rgba(255,214,10,0.2)]",
    glow: "bg-highlight/5",
  },
  {
    icon: Cpu,
    num: "OBJ-05",
    title: "CSE Applications",
    desc: "Understand how database modeling, frontend UI/UX, and canvas graphics loops integrate with aerospace tracking utilities.",
    color: "border-accent/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]",
    glow: "bg-accent/5",
  },
  {
    icon: BookOpen,
    num: "OBJ-06",
    title: "Improve Documentation",
    desc: "Learn to construct detailed engineering reports, compile data tables, format logs, and manage configuration versioning.",
    color: "border-accent/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]",
    glow: "bg-accent/5",
  },
  {
    icon: Tv,
    num: "OBJ-07",
    title: "Develop Presentation Skills",
    desc: "Structure professional slides, present project deliverables clearly, and build clean dashboard analytics interfaces.",
    color: "border-accent/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]",
    glow: "bg-accent/5",
  },
  {
    icon: Users,
    num: "OBJ-08",
    title: "Enhance Team Collaboration",
    desc: "Coordinate tasks across diverse engineering backgrounds, sync workflow timelines, and drive joint deliverables.",
    color: "border-highlight/30 hover:shadow-[0_0_20px_rgba(255,214,10,0.2)]",
    glow: "bg-highlight/5",
  },
];

export default function ObjectivesSection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  } as const;

  return (
    <section id="objectives" className="py-24 px-6 relative max-w-7xl mx-auto overflow-hidden">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="text-center mb-16">
        <span className="hud-text text-accent text-xs font-bold tracking-[0.25em] uppercase">
          02 // PROJECT PROTOCOLS
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide uppercase mt-2 font-display">
          Project Objectives
        </h2>
        <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full shadow-[0_0_8px_#3B82F6]" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {OBJECTIVES.map((obj, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            whileHover={{ y: -6, scale: 1.01 }}
            className={`glass-panel p-6 rounded-lg border flex flex-col justify-between relative overflow-hidden group ${obj.color} transition-all duration-400`}
          >
            {/* Grid overlay on card hover */}
            <div className="absolute inset-0 digital-grid opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />

            {/* Glowing Corner Badge */}
            <div className={`absolute top-0 right-0 px-3 py-1 font-mono text-[9px] font-bold text-zinc-500 border-b border-l border-accent/15 group-hover:text-highlight group-hover:border-highlight/30 transition-all ${obj.glow}`}>
              {obj.num}
            </div>

            <div>
              {/* Icon Container */}
              <div className="mb-6 h-12 w-12 rounded flex items-center justify-center bg-gradient-to-br from-[#07152D] to-secondary border border-accent/20 group-hover:border-highlight/60 group-hover:shadow-[0_0_15px_rgba(255,214,10,0.2)] text-accent group-hover:text-highlight transition-all duration-300">
                <obj.icon className="w-5 h-5 animate-pulse-slow" />
              </div>

              {/* Title */}
              <h3 className="hud-text text-[11px] font-bold text-white mb-3 tracking-widest group-hover:text-glow-blue leading-normal">
                {obj.title}
              </h3>

              {/* Description */}
              <p className="text-zinc-400 text-xs leading-relaxed mb-4">
                {obj.desc}
              </p>
            </div>

            {/* Micro active node indicator line at card bottom */}
            <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-accent to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
