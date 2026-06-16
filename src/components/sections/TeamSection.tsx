"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Shield, Cpu, Award, Zap } from "lucide-react";

// Customized high-tech SVG avatars representing flight/command officers
const CyberAvatar = ({ color, num }: { color: string; num: number }) => (
  <svg viewBox="0 0 100 100" className="w-24 h-24 rounded-full border border-accent/20 bg-secondary p-1">
    <defs>
      <radialGradient id={`glow-${num}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={color} stopOpacity="0.25" />
        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="45" fill={`url(#glow-${num})`} />
    <circle cx="50" cy="50" r="40" stroke="rgba(59, 130, 246, 0.1)" strokeWidth="0.5" fill="none" />
    <circle cx="50" cy="50" r="30" stroke="rgba(59, 130, 246, 0.05)" strokeWidth="0.5" fill="none" />
    
    <line x1="50" y1="5" x2="50" y2="15" stroke="rgba(59, 130, 246, 0.2)" strokeWidth="0.5" />
    <line x1="50" y1="85" x2="50" y2="95" stroke="rgba(59, 130, 246, 0.2)" strokeWidth="0.5" />
    <line x1="5" y1="50" x2="15" y2="50" stroke="rgba(59, 130, 246, 0.2)" strokeWidth="0.5" />
    <line x1="85" y1="50" x2="95" y2="50" stroke="rgba(59, 130, 246, 0.2)" strokeWidth="0.5" />

    <path
      d="M 50 25 C 40 25, 33 32, 33 42 C 33 52, 40 57, 50 57 C 60 57, 67 52, 67 42 C 67 32, 60 25, 50 25 Z"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
    />
    <path
      d="M 38 38 Q 50 32 62 38"
      fill="none"
      stroke="#FFD60A"
      strokeWidth="1"
    />
    <path
      d="M 18 85 C 18 70, 30 65, 50 65 C 70 65, 82 70, 82 85 Z"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
    />
    
    <circle cx="50" cy="65" r="1.5" fill="#FFD60A" />
    <circle cx="33" cy="42" r="1" fill="#FFD60A" />
    <circle cx="67" cy="42" r="1" fill="#FFD60A" />
  </svg>
);

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TEAM = [
  {
    name: "Mehek Fatima",
    role: "B.Tech Aero + AME (B2)",
    tag: "AERO-01",
    skills: ["Research", "Aircraft Systems", "Mission Analysis"],
    avatarColor: "#3B82F6",
    highlight: false,
    links: { linkedin: "#", github: "#", email: "mailto:mehek@example.com" },
  },
  {
    name: "Sameena Aamir Qidwai",
    role: "B.Tech Aero",
    tag: "AERO-02",
    skills: ["Mission Planning", "Research", "Documentation"],
    avatarColor: "#3B82F6",
    highlight: false,
    links: { linkedin: "#", github: "#", email: "mailto:sameena@example.com" },
  },
  {
    name: "Ahmed Ansari",
    role: "B.Tech Aero + AME (B2)",
    tag: "AERO-03",
    skills: ["Operational Analysis", "Aircraft Systems", "Research"],
    avatarColor: "#3B82F6",
    highlight: false,
    links: { linkedin: "#", github: "#", email: "mailto:ahmed@example.com" },
  },
  {
    name: "Ratan Pandey",
    role: "Computer Science and Engineering",
    tag: "CSE-01",
    skills: [
      "Website Design & Development",
      "Frontend Development",
      "Research & Technical Documentation",
      "Technology Analysis",
      "Project Coordination",
    ],
    avatarColor: "#FFD60A",
    highlight: true, // Developers highlight
    links: { linkedin: "#", github: "#", email: "mailto:ratan@example.com" },
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="py-24 px-6 relative max-w-7xl mx-auto overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="text-center mb-16">
        <span className="hud-text text-accent text-xs font-bold tracking-[0.25em] uppercase">
          08 // SQUADRON ROSTER
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide uppercase mt-2 font-display">
          Meet Our Team
        </h2>
        <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full shadow-[0_0_8px_#3B82F6]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {TEAM.map((member, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -8, scale: 1.01 }}
            transition={{ duration: 0.4 }}
            className={`glass-panel p-6 rounded-lg border relative flex flex-col justify-between h-[420px] cursor-default transition-all duration-300 ${
              member.highlight ? "border-highlight/30 hover:border-highlight/60 shadow-[0_0_15px_rgba(255,214,10,0.08)]" : "border-accent/15 hover:border-accent/40"
            }`}
          >
            {/* Developer Subtle Highlight Badge */}
            {member.highlight && (
              <div className="absolute top-3 right-3 z-10 px-2 py-0.5 bg-highlight/10 border border-highlight/40 rounded flex items-center gap-1 font-mono text-[7px] text-highlight font-bold tracking-wider uppercase shadow-[0_0_8px_rgba(255,214,10,0.15)]">
                <Zap className="w-2.5 h-2.5 text-highlight animate-pulse" />
                Website Developed By
              </div>
            )}

            {/* Roster Tag */}
            {!member.highlight && (
              <div className="absolute top-3 right-3 font-mono text-[7.5px] text-zinc-500 font-bold tracking-wider">
                #{member.tag}
              </div>
            )}

            {/* Member Profile Header */}
            <div className="flex flex-col items-center text-center mt-4 z-10">
              <div className="relative mb-4">
                {member.highlight && (
                  <div className="absolute inset-0 rounded-full border border-highlight animate-ping opacity-25" />
                )}
                <CyberAvatar color={member.avatarColor} num={idx} />
              </div>

              <h3 className="hud-text text-sm font-bold text-white tracking-widest mb-1">
                {member.name}
              </h3>
              <span className="font-mono text-[9px] text-accent font-semibold tracking-wider">
                {member.role}
              </span>
            </div>

            {/* Skills/Focus List */}
            <div className="my-6 z-10">
              <span className="font-mono text-[8px] text-zinc-500 font-bold tracking-widest uppercase block mb-2">
                Focus Areas:
              </span>
              <div className="flex flex-col gap-1.5">
                {member.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex items-center gap-2">
                    <div className={`p-0.5 rounded ${member.highlight ? "bg-highlight/10 text-highlight" : "bg-accent/10 text-accent"}`}>
                      {member.highlight ? <Cpu className="w-3 h-3" /> : <Award className="w-3 h-3" />}
                    </div>
                    <span className="text-[10.5px] text-zinc-400">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex justify-center items-center gap-4 border-t border-accent/10 pt-4 z-10">
              <a
                href={member.links.linkedin}
                className="p-2 rounded bg-[#0F172A]/80 border border-accent/15 text-zinc-400 hover:text-accent hover:border-accent hover:shadow-[0_0_8px_rgba(59,130,246,0.2)] transition-all cursor-pointer"
                aria-label={`${member.name} LinkedIn Profile`}
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={member.links.github}
                className="p-2 rounded bg-[#0F172A]/80 border border-accent/15 text-zinc-400 hover:text-accent hover:border-accent hover:shadow-[0_0_8px_rgba(59,130,246,0.2)] transition-all cursor-pointer"
                aria-label={`${member.name} GitHub Profile`}
              >
                <GithubIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={member.links.email}
                className="p-2 rounded bg-[#0F172A]/80 border border-accent/15 text-zinc-400 hover:text-accent hover:border-accent hover:shadow-[0_0_8px_rgba(59,130,246,0.2)] transition-all cursor-pointer"
                aria-label={`Email ${member.name}`}
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
