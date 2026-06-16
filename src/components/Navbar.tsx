"use client";

import React, { useState, useEffect } from "react";
import { Shield, Menu, X, Plane } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Objectives", id: "objectives" },
  { label: "Timeline", id: "timeline" },
  { label: "Technology", id: "technology" },
  { label: "Contribution", id: "contribution" },
  { label: "Skills", id: "skills" },
  { label: "Gallery", id: "gallery" },
  { label: "Team", id: "team" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // 1. Scroll Listeners
    const handleScroll = () => {
      // Set Sticky state
      setScrolled(window.scrollY > 50);

      // Scroll progress percentage
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // 2. Active Section Spy
      const scrollPosition = window.scrollY + window.innerHeight * 0.3;
      
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-[#000814]/75 backdrop-blur-md border-b border-accent/15 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      {/* Scroll Progress Indicator */}
      <div
        className="absolute top-0 left-0 h-[2.5px] bg-gradient-to-r from-accent via-highlight to-accent shadow-[0_0_8px_#3A86FF] transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="relative">
            <Shield className="w-8 h-8 text-accent group-hover:text-highlight transition-colors duration-300 drop-shadow-[0_0_8px_rgba(58,134,255,0.4)]" />
            <Plane className="w-4 h-4 text-highlight absolute top-[7px] left-[8px] rotate-45 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300" />
          </div>
          <div className="flex flex-col">
            <span className="hud-text text-sm font-bold tracking-[0.2em] text-white group-hover:text-accent transition-colors duration-300">
              SYS-SINDOOR
            </span>
            <span className="font-mono text-[9px] text-zinc-500 tracking-[0.15em] -mt-0.5">
              IAF-INTERN / GR-4
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`relative px-4 py-2 text-xs uppercase tracking-wider font-semibold font-mono transition-colors duration-300 ${
                activeSection === item.id
                  ? "text-highlight"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {item.label}
              
              {/* Active Slide Underline */}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-highlight shadow-[0_0_8px_#FFD60A] rounded-full" />
              )}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:block">
          <a
            href="#team"
            onClick={(e) => handleNavClick(e, "team")}
            className="hud-text px-4 py-2 border border-accent/30 rounded text-xs font-bold text-accent hover:text-white hover:bg-accent/10 hover:border-accent/80 transition-all duration-300 tracking-wider shadow-sm hover:shadow-[0_0_15px_rgba(58,134,255,0.2)]"
          >
            Tactical Team
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-zinc-400 hover:text-white transition-colors focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer (Glass overlay) */}
      <div
        className={`fixed inset-0 top-[60px] z-30 w-full h-[calc(100vh-60px)] bg-[#000814]/90 backdrop-blur-xl border-t border-accent/10 transition-all duration-500 ease-in-out lg:hidden ${
          mobileMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-6 px-6 pb-20">
          {NAV_ITEMS.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              style={{ transitionDelay: `${index * 50}ms` }}
              className={`hud-text text-base tracking-widest font-mono transition-all duration-300 transform ${
                mobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              } ${
                activeSection === item.id
                  ? "text-highlight font-bold text-glow-gold scale-110"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#team"
            onClick={(e) => handleNavClick(e, "team")}
            className={`hud-text mt-4 px-6 py-2.5 border border-accent/40 rounded text-sm text-accent hover:bg-accent/10 transform transition-all duration-300 ${
              mobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            Tactical Team
          </a>
        </nav>
      </div>
    </header>
  );
}
