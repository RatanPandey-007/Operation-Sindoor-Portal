"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin } from "lucide-react";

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
import confetti from "canvas-confetti";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", msg: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.msg) return;

    setStatus("sending");
    
    // Simulate tactical packet upload transmission
    setTimeout(() => {
      setStatus("sent");
      setFormState({ name: "", email: "", msg: "" });
      
      // Fire tactical celebratory gold/blue confetti!
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#3A86FF", "#FFD60A", "#ffffff"],
      });

      setTimeout(() => setStatus("idle"), 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 relative max-w-7xl mx-auto overflow-hidden">
      {/* Background Blurs */}
      <div className="absolute top-1/4 right-10 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-highlight/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="text-center mb-16">
        <span className="hud-text text-accent text-xs font-bold tracking-[0.25em] uppercase">
          09 // SECURE TRANSMISSIONS
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide uppercase mt-2 font-display">
          Establish Contact
        </h2>
        <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full shadow-[0_0_8px_#3A86FF]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Tactical details */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 flex flex-col justify-between gap-6"
        >
          <div className="glass-panel p-8 rounded-lg border border-accent/15 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="hud-text text-base font-bold text-white tracking-widest mb-4">
                Secure Link Terminal
              </h3>
              <p className="text-zinc-400 text-xs leading-relaxed mb-8">
                Transmit your queries through our secure link interface. Communications are 
                routed through Team Operation Sindoor&apos;s lead network architect for immediate 
                review and data logging.
              </p>
            </div>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-center gap-4 group">
                <div className="p-3 rounded bg-accent/10 border border-accent/20 text-accent group-hover:text-highlight group-hover:border-highlight group-hover:shadow-[0_0_10px_rgba(255,214,10,0.25)] transition-all">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="font-mono text-[8px] text-zinc-500 font-bold block tracking-wider">
                    COMM_ROUTE // EMAIL
                  </span>
                  <a
                    href="mailto:contact@operation-sindoor.gov.in"
                    className="text-xs font-mono font-bold text-white hover:text-accent transition-colors"
                  >
                    contact@sindoor-project.in
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 group">
                <div className="p-3 rounded bg-accent/10 border border-accent/20 text-accent group-hover:text-highlight group-hover:border-highlight group-hover:shadow-[0_0_10px_rgba(255,214,10,0.25)] transition-all">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <span className="font-mono text-[8px] text-zinc-500 font-bold block tracking-wider">
                    LINK_COORDS // BASE
                  </span>
                  <span className="text-xs font-mono font-bold text-white">
                    Indian Air Force Base Station, India
                  </span>
                </div>
              </div>
            </div>

            {/* Social channels */}
            <div className="flex gap-4 border-t border-accent/10 pt-8 mt-8">
              <a
                href="#"
                className="flex items-center gap-2 px-4 py-2 rounded bg-secondary border border-accent/20 font-mono text-[9px] font-bold text-zinc-400 hover:text-accent hover:border-accent hover:shadow-[0_0_10px_rgba(58,134,255,0.2)] transition-all cursor-pointer"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                LINKEDIN
              </a>
              <a
                href="#"
                className="flex items-center gap-2 px-4 py-2 rounded bg-secondary border border-accent/20 font-mono text-[9px] font-bold text-zinc-400 hover:text-accent hover:border-accent hover:shadow-[0_0_10px_rgba(58,134,255,0.2)] transition-all cursor-pointer"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                GITHUB
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Encrypted message form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7"
        >
          <div className="glass-panel p-8 rounded-lg border border-accent/15">
            <h3 className="hud-text text-base font-bold text-white tracking-widest mb-6">
              Packet Transmission Form
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] text-accent tracking-widest font-bold uppercase">
                    Sender Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Enter identity..."
                    className="bg-[#000814]/80 border border-accent/15 rounded px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-accent focus:shadow-[0_0_8px_rgba(58,134,255,0.25)] transition-all"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] text-accent tracking-widest font-bold uppercase">
                    Return Routing Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="Enter routing email..."
                    className="bg-[#000814]/80 border border-accent/15 rounded px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-accent focus:shadow-[0_0_8px_rgba(58,134,255,0.25)] transition-all"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] text-accent tracking-widest font-bold uppercase">
                  Encrypted Payload (Message)
                </label>
                <textarea
                  required
                  rows={4}
                  value={formState.msg}
                  onChange={(e) => setFormState({ ...formState, msg: e.target.value })}
                  placeholder="Type transmission details..."
                  className="bg-[#000814]/80 border border-accent/15 rounded px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-accent focus:shadow-[0_0_8px_rgba(58,134,255,0.25)] transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status !== "idle"}
                className={`w-full py-3.5 rounded font-mono text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                  status === "sent"
                    ? "bg-highlight text-[#000814] shadow-[0_0_15px_#FFD60A]"
                    : status === "sending"
                    ? "bg-[#07152D] text-zinc-500 border border-accent/10 cursor-wait"
                    : "bg-accent hover:bg-blue-600 text-white shadow-[0_0_15px_rgba(58,134,255,0.3)] hover:shadow-[0_0_25px_rgba(58,134,255,0.55)]"
                }`}
              >
                {status === "sent" ? (
                  <>TRANSMISSION COMPLETELY SYNCED</>
                ) : status === "sending" ? (
                  <>UPLOADING SECURE PACKETS...</>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Transmit Secure Link
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
