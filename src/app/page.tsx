"use client";

import React, { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import CyberBackground from "@/components/CyberBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ObjectivesSection from "@/components/sections/ObjectivesSection";
import TimelineSection from "@/components/sections/TimelineSection";
import TechnologySection from "@/components/sections/TechnologySection";
import ContributionSection from "@/components/sections/ContributionSection";
import SkillsSection from "@/components/sections/SkillsSection";
import StatisticsSection from "@/components/sections/StatisticsSection";
import GallerySection from "@/components/sections/GallerySection";
import TeamSection from "@/components/sections/TeamSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <LoadingScreen onComplete={() => setLoading(false)} />
      
      {!loading && (
        <div className="relative min-h-screen flex flex-col overflow-x-hidden">
          {/* Custom Cursor Tracker */}
          <CustomCursor />
          
          {/* Interactive Canvas Grid Background */}
          <CyberBackground />
          
          {/* Sticky Header Nav */}
          <Navbar />
          
          <main className="flex-1 w-full relative z-10 flex flex-col">
            <HeroSection />
            <AboutSection />
            <ObjectivesSection />
            <TimelineSection />
            <TechnologySection />
            <ContributionSection />
            <SkillsSection />
            <StatisticsSection />
            <GallerySection />
            <TeamSection />
            <ContactSection />
          </main>
          
          {/* Aerospace Branded Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}
