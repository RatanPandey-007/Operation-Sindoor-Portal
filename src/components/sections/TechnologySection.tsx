"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import {
  Satellite,
  ShieldAlert,
  Cpu,
  Radio,
  Compass,
  Calendar,
  Plane,
  Network,
  BarChart3,
  Code,
} from "lucide-react";

const TECHNOLOGIES = [
  {
    icon: Satellite,
    title: "Satellite Communication",
    spec: "LINK: MIL-SAT // BAND: Ku",
    desc: "Analyzing secure satellite telemetry, coordinates routing, link budgets, and physically remote orbital communication relays.",
  },
  {
    icon: ShieldAlert,
    title: "Cyber Security",
    spec: "DEFENSE: IPS // SHIELD: AES",
    desc: "Researching modern tactical network shields, threat detection systems, secure firewalls, and vector encryption models.",
  },
  {
    icon: Cpu,
    title: "Artificial Intelligence",
    spec: "MODEL: CLASSIFY // ENGINE: ML",
    desc: "Exploring automated radar surveillance classification, real-time telemetry analytics, and path optimization loops.",
  },
  {
    icon: Radio,
    title: "Radar Systems",
    spec: "GRID: AESA // ANGLE: 360",
    desc: "Studying Doppler radar waveforms, digital filtering, threat tracking boundaries, and visual scanner interfaces.",
  },
  {
    icon: Compass,
    title: "GPS Navigation",
    spec: "GPS: NAVIC // PRECISION: MIL",
    desc: "Mapping satellite coordinates navigation systems, real-time coordinate logging, and receiver flight paths.",
  },
  {
    icon: Calendar,
    title: "Mission Planning",
    spec: "SYSTEM: OPT_WAY // LOG: SYNC",
    desc: "Exploring route plotting models, waypoint optimization, coordinate tracking tables, and timing logistics.",
  },
  {
    icon: Plane,
    title: "Drone Technology",
    spec: "TYPE: UAV // COMMS: SECURE",
    desc: "Evaluating UAV navigation telemetry, autonomous coordinate mapping, wing-man configurations, and stealth specifications.",
  },
  {
    icon: Network,
    title: "Communication Systems",
    spec: "LINK: TAC_NET // FREQ: GHz",
    desc: "Modeling frequency-hopping systems, ground-base communication arrays, and secure data routing links.",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    spec: "ENGINE: Spark // DATA: HUDS",
    desc: "Compiling diagnostic flight telemetry, data tables, coordinates records, and system health status tracking.",
  },
  {
    icon: Code,
    title: "Software Systems",
    spec: "CORE: UNIX_RTOS // BUILD: v4.2",
    desc: "Analyzing real-time operating systems, software compilation, modular frameworks, and database configuration systems.",
  },
];

interface CardProps {
  tech: typeof TECHNOLOGIES[0];
  idx: number;
}

function TechnologyCard({ tech, idx }: CardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // Mouse position inside card
    const y = e.clientY - rect.top;

    // Calculate rotation degree (max 15 degrees tilt)
    const rotateX = ((y / rect.height) - 0.5) * -15;
    const rotateY = ((x / rect.width) - 0.5) * 15;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-panel p-5 rounded-lg border border-accent/15 flex flex-col justify-between relative overflow-hidden group hover:border-accent/40 cursor-default transition-all duration-300 ease-out h-64 shadow-lg hover:shadow-[0_15px_35px_rgba(59,130,246,0.12)]"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Corner Design Accents */}
      <div className="absolute top-0 right-0 h-4 w-4 border-r border-t border-accent/20 group-hover:border-highlight group-hover:h-5 group-hover:w-5 transition-all pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-4 w-4 border-l border-b border-accent/20 group-hover:border-highlight group-hover:h-5 group-hover:w-5 transition-all pointer-events-none" />

      {/* Card Content Wrapper to preserve 3D layering */}
      <div style={{ transform: "translateZ(30px)" }}>
        {/* Header Icon */}
        <div className="flex justify-between items-start mb-4">
          <div className="p-2.5 rounded bg-accent/10 border border-accent/25 text-accent group-hover:text-highlight group-hover:border-highlight group-hover:shadow-[0_0_12px_rgba(255,214,10,0.25)] transition-all">
            <tech.icon className="w-5 h-5" />
          </div>
          <span className="font-mono text-[7px] text-zinc-500 font-bold tracking-wider uppercase group-hover:text-accent transition-colors">
            SECURE_DATA // S-{idx + 1}
          </span>
        </div>

        {/* Title */}
        <h3 className="hud-text text-[11px] font-bold text-white mb-2 tracking-wider group-hover:text-glow-blue leading-normal">
          {tech.title}
        </h3>

        {/* Specs Readout */}
        <div className="font-mono text-[8px] text-highlight/85 tracking-widest uppercase mb-3.5 py-0.5 px-2 bg-highlight/5 rounded border border-highlight/10 inline-block font-semibold">
          {tech.spec}
        </div>

        {/* Desc */}
        <p className="text-zinc-400 text-[11px] leading-relaxed">
          {tech.desc}
        </p>
      </div>

      {/* Bottom Laser Progress Line */}
      <div className="w-full h-[1.5px] bg-accent/10 mt-4 relative overflow-hidden" style={{ transform: "translateZ(10px)" }}>
        <div className="absolute inset-0 bg-highlight transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
      </div>
    </div>
  );
}

export default function TechnologySection() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="technology" className="py-24 px-6 relative max-w-7xl mx-auto overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-accent/5 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-highlight/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="text-center mb-16">
        <span className="hud-text text-accent text-xs font-bold tracking-[0.25em] uppercase">
          04 // STRATEGIC SHOWCASE
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide uppercase mt-2 font-display">
          Technology Showcase
        </h2>
        <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full shadow-[0_0_8px_#3B82F6]" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5"
      >
        {TECHNOLOGIES.map((tech, idx) => (
          <motion.div key={idx} variants={cardVariants}>
            <TechnologyCard tech={tech} idx={idx} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
