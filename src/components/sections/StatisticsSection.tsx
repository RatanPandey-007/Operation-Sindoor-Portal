"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, FileCode2, Cpu, Clock, Workflow } from "lucide-react";

interface StatItemProps {
  icon: React.ComponentType<{ className?: string }>;
  target: number;
  suffix?: string;
  label: string;
}

const StatCounter = ({ icon: Icon, target, suffix = "", label }: StatItemProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000; // 2 seconds
    const incrementTime = Math.max(Math.floor(duration / target), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(target / 60); // incremental jump
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <div
      ref={ref}
      className="glass-panel p-6 rounded-lg border border-accent/15 flex flex-col items-center text-center relative overflow-hidden group hover:border-accent/40 cursor-default"
    >
      <div className="p-3 rounded bg-accent/10 text-accent group-hover:text-highlight transition-colors mb-4 border border-accent/15 group-hover:border-highlight/30">
        <Icon className="w-6 h-6 animate-pulse-slow" />
      </div>
      
      <div className="font-mono text-3xl font-extrabold text-white tracking-tight mb-1">
        <span className="text-glow-blue group-hover:text-glow-gold transition-all">
          {count}
        </span>
        <span className="text-highlight font-bold">{suffix}</span>
      </div>

      <span className="hud-text text-[10px] text-zinc-500 font-bold tracking-widest uppercase">
        {label}
      </span>
    </div>
  );
};

export default function StatisticsSection() {
  return (
    <section className="py-16 px-6 relative max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCounter
          icon={Users}
          target={4}
          label="Team Members"
        />
        <StatCounter
          icon={FileCode2}
          target={1}
          label="Internship Project"
        />
        <StatCounter
          icon={Cpu}
          target={10}
          suffix="+"
          label="Technologies Explored"
        />
        <StatCounter
          icon={Clock}
          target={100}
          suffix="+"
          label="Research Hours"
        />
        <StatCounter
          icon={Workflow}
          target={1}
          label="Collaborative Research Team"
        />
      </div>
    </section>
  );
}
