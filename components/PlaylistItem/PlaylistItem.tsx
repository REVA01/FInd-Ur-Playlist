"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { Playlist } from "@/data/playlists";

interface PlaylistItemProps {
  playlist: Playlist;
  index: number;
  isActive: boolean;
  onSelect: (playlist: Playlist) => void;
  side: "left" | "right";
}

export default function PlaylistItem({
  playlist,
  index,
  isActive,
  onSelect,
  side,
}: PlaylistItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);

  // Initial entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(itemRef.current, {
        x: side === "left" ? -40 : 40,
        opacity: 0,
        duration: 0.6,
        delay: 0.1 + index * 0.04,
        ease: "power3.out",
      });
    }, itemRef);

    return () => ctx.revert();
  }, [index, side]);

  // Active state scale animation
  useEffect(() => {
    if (titleRef.current) {
      gsap.to(titleRef.current, {
        scale: isActive ? 1.35 : 1,
        opacity: isActive ? 1 : 0.75,
        duration: 0.5,
        ease: "power3.out",
        transformOrigin: side === "left" ? "left center" : "right center",
      });
    }
  }, [isActive, side]);

  return (
    <div
      ref={itemRef}
      className={`group cursor-pointer py-0.5 md:py-3.5 ${
        side === "left" ? "text-left" : "text-right"
      }`}
      onClick={() => onSelect(playlist)}
      role="button"
      tabIndex={0}
      id={`playlist-${playlist.slug}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(playlist);
        }
      }}
    >
      <span
        ref={titleRef}
        className="playlist-name inline-block transition-colors duration-300 hover:text-white"
        style={{
          transformOrigin: side === "left" ? "left center" : "right center",
          willChange: "transform, opacity",
        }}
      >
        {playlist.title || playlist.name}
      </span>
    </div>
  );
}
