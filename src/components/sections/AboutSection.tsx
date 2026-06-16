"use client";

import React from "react";
import Image from "next/image";
import { Target, ListTodo, Shield, School, Award } from "lucide-react";
import { motion, Variants } from "framer-motion";

const TOPICS = [
  {
    icon: Target,
    title: "Project Purpose",
    paragraphs: [
      "The core intention of this educational project is to conduct a detailed review of technical defense operations, and study aerospace communications and radar modeling.",
      "By looking at operational methodologies, we establish a robust academic basis for exploring engineering principles within practical defense contexts.",
    ],
  },
  {
    icon: ListTodo,
    title: "Project Objectives",
    paragraphs: [
      "Objectives include investigating modern radar doppler filtering, evaluating encrypted communications satellite coordinates, and documenting mission planning strategies.",
      "The project also aims to illustrate the direct integration of Computer Science paradigms with Aeronautical Engineering systems.",
    ],
  },
  {
    icon: Shield,
    title: "Research Approach",
    paragraphs: [
      "Our methodology relies on reviewing publicly available educational materials, exploring physical aircraft layouts, and researching system signals.",
      "We focus on understanding cyber security defenses, radar surveillance mathematics, and avionics instrumentation layouts.",
    ],
  },
  {
    icon: School,
    title: "Educational Value",
    paragraphs: [
      "This internship project serves as a bridge between classroom theoretical physics/programming and actual aerospace industry applications.",
      "Collaborative learning pushes team members to think critically, coordinate schedules, and structure engineering logs.",
    ],
  },
  {
    icon: Award,
    title: "Learning Outcomes",
    paragraphs: [
      "Participants gained profound expertise in avionics layout architecture, data encryption security checks, and digital technical documentation.",
      "The collaborative experience built key engineering insights and structured academic presentation methodologies.",
    ],
  },
];

export default function AboutSection() {
  const textVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: custom * 0.15, ease: "easeOut" },
    }),
  };

  return (
    <section id="about" className="py-24 px-6 relative max-w-7xl mx-auto overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-highlight/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="text-center mb-16">
        <span className="hud-text text-accent text-xs font-bold tracking-[0.25em] uppercase">
          01 // INITIAL BRIEFING
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide uppercase mt-2 font-display">
          About the Project
        </h2>
        <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full shadow-[0_0_8px_#3B82F6]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Fixed/Sticky Holographic Radar Graphics Bezel */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 lg:sticky lg:top-24"
        >
          {/* Cybernetic Bezel Frame */}
          <div className="absolute -inset-3 border border-accent/10 rounded-xl pointer-events-none">
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-accent/40" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-accent/40" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-accent/40" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-accent/40" />
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-highlight/10 blur-xl opacity-40 -z-10" />

          {/* Radar target bezel screen */}
          <div className="relative aspect-square w-full rounded-lg overflow-hidden border border-accent/35 shadow-2xl glass-panel group">
            {/* Scanline overlay animation */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/15 to-transparent w-full h-[6px] animate-scan pointer-events-none z-10" />
            
            <Image
              src="/images/about_defence.png"
              alt="Holographic Aerospace Blueprint Interface"
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter saturate-[1.1] brightness-[0.85]"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            
            {/* Corner status overlays */}
            <div className="absolute bottom-3 left-4 font-mono text-[9px] text-accent font-semibold tracking-widest z-10">
              HUD_FEED // DETECT_RADAR
            </div>
            <div className="absolute top-3 right-4 font-mono text-[9px] text-highlight font-bold z-10">
              SYS LOCK // 100%
            </div>
          </div>
        </motion.div>

        {/* Right Column: Dynamic structured topics and individually animated paragraphs */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          {TOPICS.map((topic, tIdx) => (
            <div key={tIdx} className="border-b border-accent/10 pb-8 last:border-b-0 last:pb-0">
              {/* Heading */}
              <div className="flex items-center gap-3.5 mb-4">
                <div className="p-2 rounded bg-accent/10 border border-accent/20 text-accent">
                  <topic.icon className="w-5 h-5" />
                </div>
                <h3 className="hud-text text-[13px] font-bold text-white tracking-widest uppercase">
                  {topic.title}
                </h3>
              </div>

              {/* Paragraphs - animated individually */}
              <div className="flex flex-col gap-3.5 pl-14">
                {topic.paragraphs.map((pText, pIdx) => {
                  const animIndex = tIdx * 2 + pIdx; // Unique sequence index for delay
                  return (
                    <motion.p
                      key={pIdx}
                      custom={animIndex}
                      variants={textVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-40px" }}
                      className="text-zinc-300 text-xs md:text-sm leading-relaxed"
                    >
                      {pText}
                    </motion.p>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
