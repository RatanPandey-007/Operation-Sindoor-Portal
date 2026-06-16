"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Plane, ArrowDown, Compass, Calendar, Users } from "lucide-react";

export default function HeroSection() {
  const handleScrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-24 overflow-hidden select-none"
    >
      {/* HUD Telemetry Details overlays */}
      <div className="absolute top-28 left-8 hidden md:block font-mono text-[10px] text-zinc-500 tracking-wider">
        <div className="flex items-center gap-1.5 text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-ping"></span>
          GRID STATE: ACTIVE
        </div>
        <p className="mt-1">SYS: AIR_FORCE_GRID_v4.5</p>
        <p>COORDS: 28.6139° N, 77.2090° E</p>
      </div>

      <div className="absolute bottom-16 right-8 hidden md:block font-mono text-[10px] text-zinc-500 tracking-wider text-right">
        <p>SECTOR: WESTERN_COMMAND</p>
        <p>FREQ: 9.38 GHz // ACTIVE_SCAN</p>
        <p className="text-highlight">RADAR STATUS: ENGAGED</p>
      </div>

      {/* Cybernetic HUD Frame overlay */}
      <div className="absolute inset-x-6 inset-y-24 border border-accent/5 pointer-events-none rounded-lg">
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent/30" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent/30" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent/30" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent/30" />
      </div>

      <div className="text-center z-10 max-w-4xl px-4 flex flex-col items-center">
        {/* Top Tech Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 flex items-center gap-2 px-4 py-1 border border-accent/20 rounded-full bg-[#07152D]/55 backdrop-blur-md text-[10px] tracking-[0.25em] font-mono text-accent uppercase font-bold"
        >
          <Shield className="w-3.5 h-3.5" />
          Mission Briefing
        </motion.div>

        {/* Cinematic Main Title */}
        <motion.h1
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-4xl md:text-7xl font-extrabold tracking-wider leading-[1.1] mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-500 uppercase font-display"
        >
          Article On <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-highlight text-glow-blue">
            Operation Sindoor
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col items-center mb-6 font-display"
        >
          <span className="text-zinc-300 text-sm md:text-lg tracking-[0.2em] font-bold uppercase">
            Indian Air Force Internship
          </span>
          <span className="text-accent text-xs md:text-sm tracking-[0.25em] font-semibold uppercase mt-1">
            Collaborative Research Project
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-zinc-400 text-xs md:text-sm max-w-2xl leading-relaxed mb-10 text-center italic"
        >
          &ldquo;A multidisciplinary educational project exploring defence technologies, 
          aerospace engineering, strategic operations, and collaborative research.&rdquo;
        </motion.p>

        {/* 3 Call-To-Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
        >
          <a
            href="#about"
            onClick={(e) => handleScrollTo(e, "about")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-accent to-blue-600 rounded text-xs tracking-widest font-bold uppercase transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.55)] text-white cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            Explore Mission
          </a>

          <a
            href="#timeline"
            onClick={(e) => handleScrollTo(e, "timeline")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 border border-zinc-800 hover:border-accent hover:bg-accent/5 rounded text-xs tracking-widest font-bold uppercase transition-all duration-300 transform hover:scale-105 text-white cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            Project Timeline
          </a>

          <a
            href="#team"
            onClick={(e) => handleScrollTo(e, "team")}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 border border-zinc-800 hover:border-accent hover:bg-accent/5 rounded text-xs tracking-widest font-bold uppercase transition-all duration-300 transform hover:scale-105 text-white cursor-pointer"
          >
            <Users className="w-4 h-4" />
            Meet the Team
          </a>
        </motion.div>
      </div>

      {/* Downward Navigation Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 cursor-pointer text-zinc-500 hover:text-accent transition-colors duration-300 flex flex-col items-center gap-1.5"
        onClick={(e) => handleScrollTo(e, "about")}
      >
        <span className="font-mono text-[9px] tracking-[0.2em] uppercase">Scroll to Scan</span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  );
}
