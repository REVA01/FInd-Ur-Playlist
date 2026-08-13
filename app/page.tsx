"use client";

import React, { useState, useCallback } from "react";
import { Playlist } from "@/data/playlists";
import { usePlaylists } from "@/hooks/usePlaylists";
import Navigation from "@/components/Navigation/Navigation";
import AmbientBackground from "@/components/AmbientBackground/AmbientBackground";
import PlaylistSelector from "@/components/PlaylistSelector/PlaylistSelector";
import MusicPlayer from "@/components/MusicPlayer/MusicPlayer";

export default function HomePage() {
  // Single active playlist state (default "bus-driver")
  const [activePlaylistId, setActivePlaylistId] = useState<string>("bus-driver");
  const { playlists, getPlaylistById } = usePlaylists();

  const activePlaylist = getPlaylistById(activePlaylistId) || playlists[0];

  const handleSelect = useCallback((playlist: Playlist) => {
    setActivePlaylistId(playlist.id);
  }, []);

  return (
    <main className="fixed inset-0 h-full w-full overflow-hidden flex flex-col justify-between select-none touch-none">
      {/* Ambient Background Artwork */}
      <AmbientBackground
        activeImage={activePlaylist ? activePlaylist.background || activePlaylist.image : null}
        accentColor={activePlaylist ? activePlaylist.accentColor : "#C4956A"}
      />

      {/* Top Header Navigation */}
      <Navigation />

      {/* Main Content Area - Open Center with Surrounded Playlists */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 md:px-8 py-12 md:py-24">
        <div className="w-full max-w-[1500px]">
          <PlaylistSelector
            activePlaylistId={activePlaylistId}
            onSelect={handleSelect}
          />
        </div>
      </div>

      {/* Music Player Floating at Bottom */}
      <MusicPlayer currentTrack={activePlaylist?.song} playlistId={activePlaylist?.id} />

      {/* Right Edge Indicator */}
      <div className="fixed top-1/2 right-6 -translate-y-1/2 z-[60] hidden lg:flex flex-col items-center gap-3 pointer-events-none opacity-40">
        <div
          style={{
            width: "1px",
            height: "40px",
            background:
              "linear-gradient(180deg, transparent, rgba(240, 237, 232, 0.3), transparent)",
          }}
        />
        <span
          className="font-body text-[0.55rem] tracking-[0.2em] text-white/50 uppercase"
          style={{ writingMode: "vertical-lr" }}
        >
          {activePlaylist ? activePlaylist.title || activePlaylist.name : "VIBES"}
        </span>
        <div
          style={{
            width: "1px",
            height: "40px",
            background:
              "linear-gradient(180deg, transparent, rgba(240, 237, 232, 0.3), transparent)",
          }}
        />
      </div>
    </main>
  );
}
