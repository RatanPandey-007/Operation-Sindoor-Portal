"use client";

import React, { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [hidden, setHidden] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Check if the device has a mouse/pointer
    const checkDevice = () => {
      const mobileOrTouch =
        window.matchMedia("(pointer: coarse)").matches ||
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        );
      setIsMobile(mobileOrTouch);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);

    if (isMobile) return;

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      setHidden(false);
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const handleMouseLeave = () => {
      setHidden(true);
    };

    const handleMouseEnter = () => {
      setHidden(false);
    };

    // Smoothly interpolate the ring position
    let animationId: number;
    const updateRingPosition = () => {
      mouse.x += (mouse.targetX - mouse.x) * 0.15;
      mouse.y += (mouse.targetY - mouse.y) * 0.15;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      }
      animationId = requestAnimationFrame(updateRingPosition);
    };
    updateRingPosition();

    // Hover effect listeners
    const addHoverListeners = () => {
      const interactives = document.querySelectorAll(
        'a, button, input, textarea, select, [role="button"], .interactive-element'
      );
      
      interactives.forEach((el) => {
        el.addEventListener("mouseenter", () => setHovered(true));
        el.addEventListener("mouseleave", () => setHovered(false));
      });
    };

    // Add mouse listeners
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Initial attach for hover effects
    addHoverListeners();

    // Re-attach hover listeners on DOM mutations (so new elements work too)
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("resize", checkDevice);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      {/* Target Dot */}
      <div
        ref={dotRef}
        style={{
          width: "8px",
          height: "8px",
          backgroundColor: hovered ? "#FFD60A" : "#3A86FF",
          position: "fixed",
          top: "-4px",
          left: "-4px",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9999,
          transform: "translate3d(0, 0, 0)",
          transition: "background-color 0.2s, width 0.2s, height 0.2s, top 0.2s, left 0.2s",
          opacity: hidden ? 0 : 1,
          boxShadow: hovered
            ? "0 0 10px rgba(255, 214, 10, 0.8)"
            : "0 0 8px rgba(58, 134, 255, 0.8)",
        }}
      />
      {/* Outer Glow Ring */}
      <div
        ref={ringRef}
        style={{
          width: hovered ? "40px" : "24px",
          height: hovered ? "40px" : "24px",
          border: hovered ? "1.5px solid #FFD60A" : "1.5px solid #3A86FF",
          position: "fixed",
          top: hovered ? "-20px" : "-12px",
          left: hovered ? "-20px" : "-12px",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9998,
          transform: "translate3d(0, 0, 0)",
          transition: "width 0.25s, height 0.25s, top 0.25s, left 0.25s, border 0.25s",
          opacity: hidden ? 0 : 0.6,
          backgroundColor: hovered ? "rgba(255, 214, 10, 0.05)" : "transparent",
          boxShadow: hovered ? "0 0 15px rgba(255, 214, 10, 0.3)" : "none",
        }}
      />
    </>
  );
}
