"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X } from "lucide-react";

const GALLERY_IMAGES = [
  {
    src: "/images/gallery_1.png",
    title: "Mission Flight Radar Integration",
    category: "AEROSPACE SYSTEMS",
    aspect: "aspect-[4/5]",
  },
  {
    src: "/images/gallery_2.png",
    title: "Cyber Command Operations Center",
    category: "CYBER SECURITY",
    aspect: "aspect-[16/10]",
  },
  {
    src: "/images/gallery_3.png",
    title: "Tactical Satellite Reconnaissance",
    category: "COMMUNICATIONS",
    aspect: "aspect-[4/5]",
  },
  {
    src: "/images/gallery_4.png",
    title: "UAV Autonomous Stealth System",
    category: "DRONE INTELLIGENCE",
    aspect: "aspect-[16/10]",
  },
];

export default function GallerySection() {
  const [selectedImg, setSelectedImg] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 px-6 relative max-w-7xl mx-auto overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="text-center mb-16">
        <span className="hud-text text-accent text-xs font-bold tracking-[0.25em] uppercase">
          07 // SATELLITE IMAGERY & RESEARCH
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide uppercase mt-2 font-display">
          Project Gallery
        </h2>
        <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full shadow-[0_0_8px_#3A86FF]" />
      </div>

      {/* Grid Container */}
      <div className="columns-1 md:columns-2 gap-6 space-y-6">
        {GALLERY_IMAGES.map((img, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            onClick={() => setSelectedImg(idx)}
            className="break-inside-avoid relative overflow-hidden rounded-lg border border-accent/15 bg-secondary cursor-pointer group hover:border-accent/40 transition-all duration-300"
          >
            {/* Image Wrapper */}
            <div className={`relative w-full ${img.aspect} overflow-hidden`}>
              <Image
                src={img.src}
                alt={img.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                <span className="font-mono text-[9px] text-accent tracking-[0.2em] font-bold mb-1">
                  {img.category}
                </span>
                <h3 className="hud-text text-xs font-bold text-white tracking-wider mb-2">
                  {img.title}
                </h3>
                <div className="flex items-center gap-1 font-mono text-[8px] text-highlight/85 font-semibold">
                  <Maximize2 className="w-3.5 h-3.5" />
                  PREVIEW LOCK // VIEW IMAGE
                </div>
              </div>

              {/* Scanning Laser Line (decorative hover animation) */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/20 to-transparent w-full h-[3px] animate-scan opacity-0 group-hover:opacity-100 pointer-events-none" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedImg !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 bg-[#000814]/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImg(null)}
              className="absolute top-6 right-6 p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/20 text-white transition-colors duration-300 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Lightbox Bezel Container */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 150 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full aspect-[4/3] max-h-[85vh] rounded-lg overflow-hidden border border-accent/40 shadow-[0_0_30px_rgba(58,134,255,0.25)] flex flex-col bg-secondary"
            >
              <div className="relative flex-1 w-full bg-black">
                <Image
                  src={GALLERY_IMAGES[selectedImg].src}
                  alt={GALLERY_IMAGES[selectedImg].title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1200px) 100vw, 85vw"
                  priority
                />
              </div>

              {/* Details footer */}
              <div className="bg-[#07152D] border-t border-accent/25 px-6 py-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                <div>
                  <span className="font-mono text-[9px] text-accent tracking-[0.25em] font-semibold">
                    {GALLERY_IMAGES[selectedImg].category}
                  </span>
                  <h3 className="hud-text text-sm font-bold text-white tracking-widest mt-0.5">
                    {GALLERY_IMAGES[selectedImg].title}
                  </h3>
                </div>
                <div className="font-mono text-[9px] text-highlight/85 font-semibold uppercase tracking-wider py-1 px-3 bg-highlight/5 border border-highlight/20 rounded">
                  Status: Classified // Edu Research
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
