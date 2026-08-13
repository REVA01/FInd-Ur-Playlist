"use client";

import React, { useEffect, useRef } from "react";
import { Playlist } from "@/data/playlists";
import { usePlaylists } from "@/hooks/usePlaylists";
import PlaylistItem from "@/components/PlaylistItem/PlaylistItem";
import gsap from "gsap";

interface PlaylistSelectorProps {
  activePlaylistId: string;
  onSelect: (playlist: Playlist) => void;
}

export default function PlaylistSelector({
  activePlaylistId,
  onSelect,
}: PlaylistSelectorProps) {
  const { playlists, getPlaylistById } = usePlaylists();
  const activePlaylist = getPlaylistById(activePlaylistId) || playlists[0];
  const leftPlaylists = playlists.slice(0, 4);
  const rightPlaylists = playlists.slice(4, 8);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logoRef.current) {
      gsap.fromTo(
        logoRef.current,
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, ease: "power3.out" }
      );
    }
  }, [activePlaylistId]);

  return (
    <div className="relative z-10 w-full px-6 md:px-10 lg:px-16 min-h-[350px] md:min-h-[450px] flex flex-col justify-center">
      {/* Centered Hero Logo/Title Area (Positioned High) */}
      <div className="absolute left-1/2 top-[-170px] sm:top-[-190px] md:top-[-190px] -translate-x-1/2 z-0 w-full flex justify-center pointer-events-none select-none px-4">
        <div
          ref={logoRef}
          key={activePlaylist.id}
          className="flex flex-col items-center justify-center text-center"
        >
          {activePlaylist.logo ? (
            <img
              src={activePlaylist.logo}
              alt={activePlaylist.title}
              className="max-w-[280px] sm:max-w-[360px] md:max-w-[480px] lg:max-w-[560px] h-auto object-contain mix-blend-screen opacity-100 drop-shadow-[0_8px_24px_rgba(0,0,0,0.9)] transition-all duration-700 ease-out"
            />
          ) : (
            <h1 className="text-white font-display font-extrabold uppercase tracking-widest text-3xl sm:text-5xl md:text-6xl lg:text-7xl opacity-100 drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] transition-all duration-700 ease-out">
              {activePlaylist.title}
            </h1>
          )}
        </div>
      </div>

      {/* Desktop Layout: Two asymmetric columns flanking the page (with side padding so text doesn't touch screen edges) */}
      <div className="relative z-10 hidden md:flex justify-between items-start max-w-[1400px] mx-auto gap-8 w-full" style={{ paddingLeft: "48px", paddingRight: "48px" }}>
        {/* Left Column */}
        <div className="flex flex-col gap-[20px]" style={{ marginTop: "240px" }}>
          {leftPlaylists.map((playlist, i) => (
            <PlaylistItem
              key={playlist.id}
              playlist={playlist}
              index={i}
              isActive={playlist.id === activePlaylistId}
              onSelect={onSelect}
              side="left"
            />
          ))}
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-[20px]" style={{ marginTop: "260px" }}>
          {rightPlaylists.map((playlist, i) => (
            <PlaylistItem
              key={playlist.id}
              playlist={playlist}
              index={i + 4}
              isActive={playlist.id === activePlaylistId}
              onSelect={onSelect}
              side="right"
            />
          ))}
        </div>
      </div>

      {/* Mobile Layout: Vertically stacked further down with tighter gaps */}
      <div className="md:hidden flex flex-col gap-[8px] mt-[220px]" style={{ paddingLeft: "32px", paddingRight: "32px" }}>
        {playlists.map((playlist, i) => (
          <PlaylistItem
            key={playlist.id}
            playlist={playlist}
            index={i}
            isActive={playlist.id === activePlaylistId}
            onSelect={onSelect}
            side={i % 2 === 0 ? "left" : "right"}
          />
        ))}
      </div>
    </div>
  );
}
