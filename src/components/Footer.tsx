"use client";

import React from "react";
import { Shield, ChevronUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#000814]/90 border-t border-accent/15 py-12 px-6 relative overflow-hidden">
      {/* Background jet silhouette graphic */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-[0.02] w-[400px] h-[400px] pointer-events-none -z-10">
        <svg viewBox="0 0 100 100" fill="#3A86FF" className="w-full h-full">
          <path d="M 50 5 L 85 75 L 50 62 L 15 75 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col items-center gap-6 text-center">
        {/* Scroll To Top Button */}
        <button
          onClick={handleScrollToTop}
          className="p-2.5 rounded border border-accent/20 bg-[#07152D]/50 text-accent hover:text-white hover:border-accent hover:shadow-[0_0_12px_rgba(58,134,255,0.3)] transition-all cursor-pointer"
          aria-label="Scroll to top of page"
        >
          <ChevronUp className="w-4 h-4 animate-bounce" />
        </button>

        {/* Brand signature */}
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-accent" />
          <span className="hud-text text-xs tracking-[0.2em] text-white">
            OPERATION SINDOOR
          </span>
        </div>

        {/* Small Fighter Jet Vector icon */}
        <div className="w-8 h-8 flex items-center justify-center text-accent/50 hover:text-accent transition-colors">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
            <path d="M12 2L2 22l10-4 10 4z" />
          </svg>
        </div>

        {/* Coordinate telemetry signature */}
        <div className="font-mono text-[8px] text-zinc-600 tracking-widest uppercase">
          SECURE DATA SHIELD // IAF_BASE_DELHI // GPS LOC [OK]
        </div>

        {/* Copyrights */}
        <div className="text-zinc-500 text-[10px] tracking-wide max-w-md">
          <p>© {new Date().getFullYear()} Team Operation Sindoor. All Rights Reserved.</p>
          <p className="mt-1 font-mono text-[9px] uppercase text-zinc-600">
            Indian Air Force Internship Group Educational Project
          </p>
        </div>
      </div>
    </footer>
  );
}
