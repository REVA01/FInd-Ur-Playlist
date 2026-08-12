"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Playlist } from "@/data/playlists";

interface PageTransitionProps {
  playlist: Playlist;
  onComplete: () => void;
}

export default function PageTransition({
  playlist,
  onComplete,
}: PageTransitionProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        // Navigate after animation
        setTimeout(() => {
          onComplete();
        }, 200);
      },
    });

    // Phase 1: Background expands
    tl.to(overlayRef.current, {
      opacity: 1,
      duration: 0.4,
      ease: "power2.inOut",
    });

    // Phase 2: Image appears
    tl.to(
      bgRef.current,
      {
        opacity: 1,
        scale: 1.1,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.2"
    );

    // Phase 3: Title appears large
    tl.from(
      titleRef.current,
      {
        y: 80,
        opacity: 0,
        scale: 0.9,
        duration: 0.6,
        ease: "power4.out",
      },
      "-=0.4"
    );

    // Phase 4: Everything fades to black for navigation
    tl.to(
      [titleRef.current, bgRef.current],
      {
        opacity: 0,
        scale: 1.2,
        duration: 0.5,
        ease: "power2.in",
      },
      "+=0.3"
    );

    return () => {
      tl.kill();
    };
  }, [onComplete, playlist]);

  return (
    <div
      ref={overlayRef}
      className="page-transition-overlay flex items-center justify-center"
      style={{ opacity: 0 }}
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0"
        style={{
          opacity: 0,
          backgroundImage: `url(${playlist.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.3) blur(2px)",
          transform: "scale(1)",
        }}
      />

      {/* Playlist Name */}
      <div
        ref={titleRef}
        className="relative z-10 text-center font-display"
        style={{
          fontSize: "clamp(3rem, 10vw, 10rem)",
          fontWeight: 800,
          letterSpacing: "-0.03em",
          lineHeight: 0.9,
          color: "rgba(240, 237, 232, 0.95)",
          textShadow: `0 0 80px ${playlist.accentColor}40`,
        }}
      >
        {playlist.name}
      </div>
    </div>
  );
}
