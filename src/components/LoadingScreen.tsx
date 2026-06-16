"use client";

import React, { useState, useEffect } from "react";

const TELEMETRY_LOGS = [
  "INITIALIZING AIR FORCE INTERNSHIP GROUP PROJECT...",
  "ESTABLISHING SECURE SATELLITE COMMUNICATIONS... DONE",
  "CONNECTING RADAR GRID SCANNER... SCANNING [OK]",
  "SYNCING GLOBAL GPS POSITIONING COORDINATES... SYNCED",
  "LOADING AERO-ENGINEERING MISSION SPECS... 100%",
  "COMPUTING FLIGHT SYSTEMS MULTIDISCIPLINARY DESIGN... DONE",
  "LOADING CYBER SECURITY DEPLOYMENT SCRIPTS... ENCRYPTED",
  "DEPLOYING COMPUTER SCIENCE CONTRIBUTION NODES... ONLINE",
  "DECRYPTING OPERATION SINDOOR DATABASE FILE... COMPLETED",
  "SYSTEM LAUNCH PROTOCOL STATUS: ENGAGED [READY]",
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // 1. Progress Bar Interval
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Increment randomly for natural feel
        const next = prev + Math.floor(Math.random() * 8) + 2;
        return next > 100 ? 100 : next;
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    // 2. Logs Display Interval based on progress
    const logIndex = Math.min(
      Math.floor((progress / 100) * TELEMETRY_LOGS.length),
      TELEMETRY_LOGS.length - 1
    );

    if (logs.length <= logIndex && TELEMETRY_LOGS[logIndex]) {
      setLogs((prev) => [...prev, TELEMETRY_LOGS[logIndex]]);
    }
  }, [progress, logs.length]);

  useEffect(() => {
    // 3. Fading Out
    if (progress === 100) {
      const timeout = setTimeout(() => {
        setVisible(false);
        const completeTimeout = setTimeout(onComplete, 800); // Allow exit fade transition
        return () => clearTimeout(completeTimeout);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#000814] transition-all duration-700 ease-in-out ${
        progress === 100 ? "opacity-0 scale-95 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background Matrix/Radar Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(58,134,255,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-xl px-6 flex flex-col z-10">
        {/* Header HUD */}
        <div className="flex justify-between items-center mb-6 border-b border-accent/20 pb-2">
          <span className="hud-text text-accent text-xs tracking-[0.2em] font-semibold flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#3A86FF] animate-pulse-slow"></span>
            SYS-INTEL / PROTOCOL-SD
          </span>
          <span className="hud-text text-highlight text-xs font-semibold">
            STATUS: INITIALIZING
          </span>
        </div>

        {/* Tactical System Log Window */}
        <div className="w-full h-40 bg-[#07152D]/40 border border-accent/10 rounded-lg p-4 font-mono text-xs text-zinc-400 overflow-y-auto mb-6 flex flex-col gap-1 shadow-inner select-none">
          {logs.map((log, index) => (
            <div key={index} className="flex gap-2">
              <span className="text-accent/60">[$]</span>
              <span className={index === logs.length - 1 ? "text-white" : ""}>
                {log}
              </span>
            </div>
          ))}
          {progress < 100 && (
            <div className="flex gap-2 items-center">
              <span className="text-accent/60 animate-pulse">[$]</span>
              <span className="h-3 w-1.5 bg-[#3A86FF] animate-pulse"></span>
            </div>
          )}
        </div>

        {/* Project Title */}
        <div className="mb-4 text-center">
          <h2 className="hud-text text-white text-lg font-bold tracking-widest text-glow-blue">
            OPERATION SINDOOR
          </h2>
          <p className="text-zinc-500 text-xs mt-1 uppercase tracking-wider">
            Indian Air Force Internship Group Project
          </p>
        </div>

        {/* Progress Display */}
        <div className="flex justify-between items-end mb-2 font-mono text-xs">
          <span className="text-accent/80 tracking-widest">DEPLOYING INTERFACE</span>
          <span className="text-highlight font-bold text-sm">{progress}%</span>
        </div>

        {/* Glowing Progress Bar */}
        <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
          <div
            className="h-full bg-gradient-to-r from-[#3A86FF] to-[#FFD60A] transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
