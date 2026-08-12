"use client";

import { useState, useEffect } from "react";
import { Playlist, playlists as staticPlaylists } from "@/data/playlists";

let cachedPlaylists: Playlist[] | null = null;

export function usePlaylists() {
  const [playlists, setPlaylists] = useState<Playlist[]>(cachedPlaylists || staticPlaylists);
  const [loading, setLoading] = useState(!cachedPlaylists);

  useEffect(() => {
    if (cachedPlaylists) return;

    async function fetchFromR2() {
      try {
        const res = await fetch("/api/playlists", { next: { revalidate: 300 } } as RequestInit);
        if (!res.ok) throw new Error("API failed");
        const data = await res.json();
        if (data.playlists && data.playlists.length > 0) {
          cachedPlaylists = data.playlists;
          setPlaylists(data.playlists);
        }
      } catch {
        // Silently fall back to static data
        console.log("Using static playlists data");
      } finally {
        setLoading(false);
      }
    }

    fetchFromR2();
  }, []);

  const getPlaylistById = (id: string) => playlists.find((p) => p.id === id);
  const getPlaylistBySlug = (slug: string) => playlists.find((p) => p.slug === slug || p.id === slug);

  return { playlists, loading, getPlaylistById, getPlaylistBySlug };
}
