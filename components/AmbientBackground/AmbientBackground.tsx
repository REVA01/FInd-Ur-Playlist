"use client";

import React, { useEffect, useRef, useCallback, useState } from "react";
import gsap from "gsap";

interface AmbientBackgroundProps {
  activeImage: string | null;
  accentColor: string;
}

export default function AmbientBackground({
  activeImage,
  accentColor,
}: AmbientBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const parallaxRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());

  // Preload all images
  useEffect(() => {
    const imageUrls = [
      "/image/bg/BusWala_img.png",
      "/image/bg/Indian_Saloon_img.png",
      "/image/bg/Party.png",
      "/image/bg/Gym_img2.png",
      "/image/bg/Long_Drive_img.png",
      "/image/bg/Raju_Mistri.png",
      "/image/bg/Bablu_painter.png",
      "/image/bg/Salim_Mechanic.png",
      "/image/bg/Bollywood_img.png",
    ];

    imageUrls.forEach((url) => {
      const img = new Image();
      img.onload = () => {
        setLoadedImages((prev) => new Set(prev).add(url));
      };
      img.src = url;
    });
  }, []);

  // Handle image transitions
  useEffect(() => {
    const targetImage = activeImage || "/image/bg/BusWala_img.png";
    imagesRef.current.forEach((el, key) => {
      if (key === targetImage) {
        gsap.to(el, {
          opacity: 1,
          scale: 1.02,
          duration: 0.85,
          ease: "power3.out",
          overwrite: "auto",
        });
      } else {
        gsap.to(el, {
          opacity: 0,
          scale: 1,
          duration: 0.75,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    });
  }, [activeImage]);

  // Handle accent color transitions
  useEffect(() => {
    if (containerRef.current) {
      gsap.to(containerRef.current, {
        "--accent-glow": accentColor,
        duration: 1,
        ease: "power2.out",
      });
    }
  }, [accentColor]);

  const imageUrls = [
    "/image/bg/BusWala_img.png",
    "/image/bg/Indian_Saloon_img.png",
    "/image/bg/Party.png",
    "/image/bg/Gym_img2.png",
    "/image/bg/Long_Drive_img.png",
    "/image/bg/Raju_Mistri.png",
    "/image/bg/Bablu_painter.png",
    "/image/bg/Salim_Mechanic.png",
    "/image/bg/Bollywood_img.png",
  ];

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-0 overflow-hidden"
      style={{ background: "#0A0A0A" }}
    >
      {/* Base dark atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 50%, rgba(30, 25, 20, 0.8) 0%, rgba(10, 10, 10, 1) 70%)",
        }}
      />

      {/* Dynamic playlist images */}
      {imageUrls.map((url) => (
        <div
          key={url}
          ref={(el) => {
            if (el) imagesRef.current.set(url, el);
          }}
          className="absolute inset-0"
          style={{
            opacity: 0,
            backgroundImage: loadedImages.has(url) ? `url("${url}")` : "none",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.75)",
            willChange: "opacity",
          }}
        />
      ))}

      {/* Dark overlay for readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.4) 0%, rgba(10,10,10,0.2) 40%, rgba(10,10,10,0.5) 100%)",
        }}
      />

      {/* Subtle accent color glow */}
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: activeImage
            ? `radial-gradient(ellipse at 50% 60%, ${accentColor}10 0%, transparent 60%)`
            : "transparent",
          opacity: activeImage ? 0.6 : 0,
        }}
      />

      {/* Ambient floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${2 + i * 0.5}px`,
              height: `${2 + i * 0.5}px`,
              background: "rgba(240, 237, 232, 0.06)",
              left: `${15 + i * 18}%`,
              top: `${20 + i * 12}%`,
              animation: `ambientFloat${i} ${8 + i * 2}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes ambientFloat0 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -30px); }
        }
        @keyframes ambientFloat1 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-15px, 25px); }
        }
        @keyframes ambientFloat2 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(25px, 15px); }
        }
        @keyframes ambientFloat3 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-20px, -20px); }
        }
        @keyframes ambientFloat4 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(10px, 30px); }
        }
      `}</style>
    </div>
  );
}
