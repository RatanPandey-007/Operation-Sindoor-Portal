"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function CyberBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene, Camera, WebGL Renderer
    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020617, 0.12);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 6.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Main Groups
    const cyberGroup = new THREE.Group();
    scene.add(cyberGroup);

    // A. 3D Digital Particle Globe
    const globeRadius = 1.8;
    const globeGeometry = new THREE.SphereGeometry(globeRadius, 24, 24);
    const globeMaterial = new THREE.PointsMaterial({
      color: 0x3B82F6, // Accent Blue (#3B82F6)
      size: 0.035,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const globePoints = new THREE.Points(globeGeometry, globeMaterial);
    cyberGroup.add(globePoints);

    // Wireframe Inner Layer
    const wireGeometry = new THREE.SphereGeometry(globeRadius - 0.02, 12, 12);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x07152D, // Deep Navy
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const globeWire = new THREE.Mesh(wireGeometry, wireMaterial);
    cyberGroup.add(globeWire);

    // B. Concentric Radar Rings
    const ringColors = [0x3B82F6, 0x07152D, 0x3B82F6];
    const ringRadii = [2.3, 2.7, 3.2];
    const ringOpacities = [0.12, 0.08, 0.05];
    const rings: THREE.LineLoop[] = [];

    ringRadii.forEach((radius, idx) => {
      const ringGeom = new THREE.BufferGeometry();
      const pointsArray = [];
      const segments = 64;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        pointsArray.push(new THREE.Vector3(Math.cos(theta) * radius, 0, Math.sin(theta) * radius));
      }
      ringGeom.setFromPoints(pointsArray);
      
      const ringMat = new THREE.LineBasicMaterial({
        color: ringColors[idx],
        transparent: true,
        opacity: ringOpacities[idx],
      });
      const ring = new THREE.LineLoop(ringGeom, ringMat);
      ring.rotation.x = Math.PI / 2;
      cyberGroup.add(ring);
      rings.push(ring);
    });

    // C. Sweeping 3D Radar Cone Beam
    const coneGeom = new THREE.ConeGeometry(3.2, 5.0, 4, 1, true);
    coneGeom.translate(0, -2.5, 0); // Translate center pivot to cone tip
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0x3B82F6,
      transparent: true,
      opacity: 0.04,
      wireframe: true,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const radarCone = new THREE.Mesh(coneGeom, coneMat);
    radarCone.rotation.x = Math.PI / 2;
    cyberGroup.add(radarCone);

    // D. 3D Elliptical Orbit & Satellite
    const satOrbitX = 3.6;
    const satOrbitZ = 2.4;
    const orbitGeom = new THREE.BufferGeometry();
    const orbitPoints = [];
    const orbitSegments = 80;
    for (let i = 0; i <= orbitSegments; i++) {
      const theta = (i / orbitSegments) * Math.PI * 2;
      orbitPoints.push(new THREE.Vector3(Math.cos(theta) * satOrbitX, 0, Math.sin(theta) * satOrbitZ));
    }
    orbitGeom.setFromPoints(orbitPoints);
    const orbitMat = new THREE.LineBasicMaterial({
      color: 0x3B82F6,
      transparent: true,
      opacity: 0.07,
    });
    const satelliteOrbit = new THREE.Line(orbitGeom, orbitMat);
    satelliteOrbit.rotation.x = Math.PI / 6;
    satelliteOrbit.rotation.y = Math.PI / 12;
    cyberGroup.add(satelliteOrbit);

    // Satellite Mesh
    const satGeom = new THREE.OctahedronGeometry(0.07);
    const satMat = new THREE.MeshBasicMaterial({ color: 0xFFD60A }); // Highlight Gold (#FFD60A)
    const satellite = new THREE.Mesh(satGeom, satMat);
    cyberGroup.add(satellite);

    // E. 3D Space Starfield
    const starsCount = 500;
    const starsGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(starsCount * 3);
    const colors = new Float32Array(starsCount * 3);

    for (let i = 0; i < starsCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 20;
      positions[i + 1] = (Math.random() - 0.5) * 20;
      positions[i + 2] = (Math.random() - 0.5) * 20;

      const rand = Math.random();
      if (rand > 0.85) {
        colors[i] = 0.23; // R
        colors[i + 1] = 0.51; // G
        colors[i + 2] = 1.0; // B
      } else {
        colors[i] = 1.0;
        colors[i + 1] = 1.0;
        colors[i + 2] = 1.0;
      }
    }

    starsGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    starsGeom.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const starsMat = new THREE.PointsMaterial({
      size: 0.02,
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
    });
    const starsField = new THREE.Points(starsGeom, starsMat);
    scene.add(starsField);

    // 3. Mouse Interactions
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      mouseRef.current.targetY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    };
    window.addEventListener("mousemove", handleMouseMove);

    // 4. Scroll Interactions (Dynamically zoom & translate camera / fade elements)
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = window.innerHeight; // Interpolate over full screen height
      const progress = Math.min(scrollY / maxScroll, 1.0);

      // Camera flies closer to Earth (zoom in)
      camera.position.z = 6.5 - progress * 3.8; // Z zooms from 6.5 down to 2.7
      
      // Shift globe group to the left side and slightly upwards
      cyberGroup.position.x = progress * -2.4; 
      cyberGroup.position.y = progress * 1.5; 
      
      // Fade out the bright radar cone sweep so it doesn't obstruct content text
      coneMat.opacity = 0.04 * (1.0 - progress);
    };
    window.addEventListener("scroll", handleScroll);

    // 5. Window Resize Handler
    const handleResize = () => {
      const newWidth = window.innerWidth;
      const newHeight = window.innerHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener("resize", handleResize);

    // 6. Animation Frame Loop
    let animationId: number;
    let satAngle = 0;

    const animate = () => {
      // Rotation animations
      globePoints.rotation.y += 0.0015;
      globeWire.rotation.y += 0.0015;
      radarCone.rotation.y += 0.007;
      rings[0].rotation.y -= 0.0004;
      rings[2].rotation.y += 0.0002;
      starsField.rotation.y -= 0.0001;

      // Orbit Satellite
      satAngle += 0.003;
      const localSatX = Math.cos(satAngle) * satOrbitX;
      const localSatZ = Math.sin(satAngle) * satOrbitZ;
      const satPos = new THREE.Vector3(localSatX, 0, localSatZ);
      satPos.applyAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 6);
      satPos.applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 12);
      satellite.position.copy(satPos);

      // Mouse Parallax (Apply rotational tilting)
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;
      cyberGroup.rotation.y = mouse.x * 0.4;
      cyberGroup.rotation.x = mouse.y * 0.25;

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };

    animate();

    // 7. Cleanup WebGL Context
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      globeGeometry.dispose();
      globeMaterial.dispose();
      wireGeometry.dispose();
      wireMaterial.dispose();
      coneGeom.dispose();
      coneMat.dispose();
      orbitGeom.dispose();
      orbitMat.dispose();
      satGeom.dispose();
      satMat.dispose();
      starsGeom.dispose();
      starsMat.dispose();

      rings.forEach((ring) => {
        ring.geometry.dispose();
        if (Array.isArray(ring.material)) {
          ring.material.forEach((m) => m.dispose());
        } else {
          ring.material.dispose();
        }
      });

      renderer.dispose();
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full -z-20 bg-gradient-to-b from-[#07152D] via-[#020617] to-[#020617] pointer-events-none"
    />
  );
}
