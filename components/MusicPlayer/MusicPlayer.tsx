/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import gsap from "gsap";
import { Song } from "@/data/playlists";
import { usePlaylists } from "@/hooks/usePlaylists";
import { useSpotifyPlayer } from "@/hooks/useSpotifyPlayer";
import { useSession } from "next-auth/react";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Volume2, VolumeX } from "lucide-react";

interface MusicPlayerProps {
  currentTrack?: Song | {
    title: string;
    artist: string;
    cover?: string;
    artwork?: string;
    duration?: string;
    audio?: string;
  };
  playlistId?: string;
}

export default function MusicPlayer({ currentTrack, playlistId }: MusicPlayerProps) {
  const playerRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLImageElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [trackIndex, setTrackIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [volumeValue, setVolumeValue] = useState([100]);
  const isDraggingRef = useRef(false);
  const hornAudioRef = useRef<HTMLAudioElement | null>(null);
  const hornRef = useRef<HTMLDivElement>(null);



  const { data: session } = useSession();
  const spotify = useSpotifyPlayer();
  const isSpotifyActive = !!session && spotify.isActive;

  const { getPlaylistById } = usePlaylists();
  const activePlaylist = getPlaylistById(playlistId || "");
  const tracksList = activePlaylist?.tracks || [];

  // Reset track index when active playlist changes
  useEffect(() => {
    const timer = setTimeout(() => {
      setTrackIndex(0);
    }, 0);
    return () => clearTimeout(timer);
  }, [playlistId]);

  // Determine current active track
  const currentLocalTrack = tracksList[trackIndex] || activePlaylist?.song || currentTrack || {
    title: "Safar",
    artist: "Jab Harry Met Sejal",
    artwork: "/image/bg/BusWala_img.png",
    cover: "/image/bg/BusWala_img.png",
    duration: "4:22",
    audio: "",
  };

  // Resolve active artwork, title, artist, audio
  const displayTitle = isSpotifyActive && spotify.currentTrack ? spotify.currentTrack.name : (currentLocalTrack.title || activePlaylist?.title || "Unknown");
  const displayArtist = isSpotifyActive && spotify.currentTrack ? spotify.currentTrack.artists.map((a: any) => a.name).join(", ") : (currentLocalTrack.artist || activePlaylist?.name || "Various Artists");
  const activeAudioUrl = currentLocalTrack.audioSrc || (currentLocalTrack as any).audio || "";

  const displayArtwork = isSpotifyActive && spotify.currentTrack?.album?.images?.[0]?.url
    ? spotify.currentTrack.album.images[0].url
    : (currentLocalTrack.artwork || activePlaylist?.background || "/image/bg/BusWala_img.png");

  // Sync spotify playlist when playlistId changes
  useEffect(() => {
    if (isSpotifyActive) {
      const urlToPlay = activePlaylist?.spotifyUrl || "spotify:playlist:3iYHVXAyUepzzNPKaGn3p1";
      spotify.playPlaylist(urlToPlay);
    }
  }, [playlistId, isSpotifyActive]);

  // Sync state with audio element event listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      if (isDraggingRef.current) return;
      setCurrentTime(audio.currentTime);
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);

      // Auto play next track in list
      if (!isSpotifyActive && tracksList.length > 0) {
        setTrackIndex((prev) => (prev + 1) % tracksList.length);
        setTimeout(() => {
          if (audioRef.current) {
            audioRef.current.play().catch(console.error);
          }
        }, 300);
      }
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("durationchange", handleLoadedMetadata);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("durationchange", handleLoadedMetadata);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  // Entrance animation for music player on page reload / mount
  useEffect(() => {
    if (playerRef.current) {
      gsap.fromTo(
        playerRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.3 }
      );
    }
  }, []);

  // Pop-in animation for horn button when active
  useEffect(() => {
    if (hornRef.current && playlistId === "bus-driver") {
      gsap.fromTo(
        hornRef.current,
        { opacity: 0, y: 20, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.7)" }
      );
    }
  }, [playlistId]);

  // MediaSession API integration for Earphones / Bluetooth Headsets & OS Control Center
  useEffect(() => {
    if (typeof window !== "undefined" && "mediaSession" in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: displayTitle,
          artist: displayArtist,
          album: activePlaylist?.title || "Find Your Playlist",
          artwork: displayArtwork ? [{ src: displayArtwork, sizes: "512x512", type: "image/jpeg" }] : [],
        });

        navigator.mediaSession.setActionHandler("play", () => {
          if (isSpotifyActive) {
            spotify.togglePlay();
          } else if (audioRef.current && activeAudioUrl) {
            audioRef.current.play().then(() => setIsPlaying(true)).catch(console.error);
          }
        });

        navigator.mediaSession.setActionHandler("pause", () => {
          if (isSpotifyActive) {
            spotify.togglePlay();
          } else if (audioRef.current) {
            audioRef.current.pause();
            setIsPlaying(false);
          }
        });

        navigator.mediaSession.setActionHandler("previoustrack", () => {
          if (isSpotifyActive) {
            spotify.previousTrack();
          } else if (tracksList.length > 0) {
            setTrackIndex((prev) => (prev - 1 + tracksList.length) % tracksList.length);
            setIsPlaying(true);
          }
        });

        navigator.mediaSession.setActionHandler("nexttrack", () => {
          if (isSpotifyActive) {
            spotify.nextTrack();
          } else if (tracksList.length > 0) {
            setTrackIndex((prev) => (prev + 1) % tracksList.length);
            setIsPlaying(true);
          }
        });
      } catch (err) {
        console.error("MediaSession error:", err);
      }
    }
  }, [displayTitle, displayArtist, displayArtwork, activeAudioUrl, isSpotifyActive, spotify, tracksList.length, activePlaylist]);

  // Keyboard Shortcuts (Space: Play/Pause, Right/Left Arrows: Next/Previous track)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }

      if (e.code === "Space" || e.key === " ") {
        e.preventDefault();
        if (isSpotifyActive) {
          spotify.togglePlay();
        } else if (audioRef.current && activeAudioUrl) {
          if (audioRef.current.paused) {
            audioRef.current.play().then(() => setIsPlaying(true)).catch(console.error);
          } else {
            audioRef.current.pause();
            setIsPlaying(false);
          }
        }
      } else if (e.code === "ArrowRight" || e.key === "MediaTrackNext") {
        e.preventDefault();
        if (isSpotifyActive) {
          spotify.nextTrack();
        } else if (tracksList.length > 0) {
          setTrackIndex((prev) => (prev + 1) % tracksList.length);
          setIsPlaying(true);
        }
      } else if (e.code === "ArrowLeft" || e.key === "MediaTrackPrevious") {
        e.preventDefault();
        if (isSpotifyActive) {
          spotify.previousTrack();
        } else if (tracksList.length > 0) {
          setTrackIndex((prev) => (prev - 1 + tracksList.length) % tracksList.length);
          setIsPlaying(true);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeAudioUrl, isSpotifyActive, spotify, tracksList.length]);

  // Smooth artwork fade transition and src updates when track changes
  useEffect(() => {
    const timer = setTimeout(() => {
      setImgError(false);
      if (!isSpotifyActive) {
        setProgress(0);
        setCurrentTime(0);
        setDuration(0);
      }
    }, 0);

    if (coverRef.current) {
      gsap.fromTo(
        coverRef.current,
        { opacity: 0.4, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
      );
    }

    if (!isSpotifyActive && audioRef.current) {
      if (activeAudioUrl) {
        if (audioRef.current.src !== activeAudioUrl) {
          audioRef.current.src = activeAudioUrl;
          audioRef.current.load();
          if (isPlaying) {
            audioRef.current.play().catch(() => setIsPlaying(false));
          }
        }
      } else {
        audioRef.current.removeAttribute("src");
      }
    }

    return () => clearTimeout(timer);
  }, [displayArtwork, activeAudioUrl, displayTitle, isSpotifyActive]);

  const togglePlay = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();

    if (isSpotifyActive) {
      if (!spotify.currentTrack) {
        const urlToPlay = activePlaylist?.spotifyUrl || "spotify:playlist:3iYHVXAyUepzzNPKaGn3p1";
        spotify.playPlaylist(urlToPlay);
      } else {
        spotify.togglePlay();
      }
      return;
    }

    if (audioRef.current && activeAudioUrl) {
      const audio = audioRef.current;
      if (audio.paused) {
        if (audio.src !== activeAudioUrl) {
          audio.src = activeAudioUrl;
          audio.load();
        }
        audio.play().then(() => setIsPlaying(true)).catch((err) => {
          console.error("Playback failed:", err);
          setIsPlaying(false);
        });
      } else {
        audio.pause();
        setIsPlaying(false);
      }
    }
  }, [activeAudioUrl, isSpotifyActive, spotify, activePlaylist]);

  const handleNextTrack = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSpotifyActive) {
      spotify.nextTrack();
    } else if (tracksList.length > 0) {
      setTrackIndex((prev) => (prev + 1) % tracksList.length);
      setIsPlaying(true);
    }
  }, [isSpotifyActive, spotify, tracksList.length]);

  const handlePrevTrack = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSpotifyActive) {
      spotify.previousTrack();
    } else if (tracksList.length > 0) {
      setTrackIndex((prev) => (prev - 1 + tracksList.length) % tracksList.length);
      setIsPlaying(true);
    }
  }, [isSpotifyActive, spotify, tracksList.length]);

  // Handle click / drag timeline seek logic
  const handleTimelineSeek = (clientX: number) => {
    if (!progressBarRef.current) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const offsetX = clientX - rect.left;
    const percent = Math.max(0, Math.min(1, offsetX / rect.width));

    if (isSpotifyActive && spotify.duration) {
      const newTime = percent * spotify.duration;
      spotify.seek(newTime);
    } else if (audioRef.current && audioRef.current.duration) {
      const newTime = percent * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
      setProgress(percent * 100);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!progressBarRef.current) return;
    if (!isSpotifyActive && (!audioRef.current || !audioRef.current.duration)) return;

    isDraggingRef.current = true;
    progressBarRef.current.setPointerCapture(e.pointerId);
    handleTimelineSeek(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!isDraggingRef.current) return;
    handleTimelineSeek(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (isDraggingRef.current && progressBarRef.current) {
      progressBarRef.current.releasePointerCapture(e.pointerId);
      isDraggingRef.current = false;
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time) || !isFinite(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const activeIsPlaying = isSpotifyActive ? spotify.isPlaying : isPlaying;
  const activeCurrentTime = isSpotifyActive ? spotify.position / 1000 : currentTime;
  const activeDuration = isSpotifyActive ? spotify.duration / 1000 : duration;
  const activeProgress = isSpotifyActive && spotify.duration ? (spotify.position / spotify.duration) * 100 : progress;

  const currentTimeStr = formatTime(activeCurrentTime);
  const totalTimeStr = activeDuration > 0 ? formatTime(activeDuration) : (currentLocalTrack.duration || "4:22");

  return (
    <div
      ref={playerRef}
      className="music-player-box fixed bottom-[72px] left-1/2 -translate-x-1/2 z-[100] w-full max-w-[calc(100vw-32px)] md:max-w-[calc(100vw-48px)] lg:max-w-[650px] h-[96px] md:h-[120px] rounded-[100px] border shadow-[0_8px_30px_rgba(0,0,0,0.25)] flex items-center justify-between gap-3 md:gap-[18px] select-none overflow-visible"
      style={{
        backgroundColor: "rgba(25, 25, 25, 0.45)",
        backdropFilter: "blur(18px) saturate(130%)",
        WebkitBackdropFilter: "blur(18px) saturate(130%)",
        borderColor: "rgba(255, 255, 255, 0.18)",
        opacity: 1,
      }}
    >
      <style>{`
        .music-player-box {
          padding: 12px !important;
        }
        @media (min-width: 768px) {
          .music-player-box {
            padding: 15px !important;
          }
        }
        @keyframes music-record-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .music-record-rotate {
          animation: music-record-spin 12s linear infinite;
        }
      `}</style>

      <audio ref={audioRef} preload="auto" />

      {/* Album Artwork (76px on mobile / 96px on desktop) */}
      <div
        className="relative shrink-0 w-[76px] h-[76px] md:w-[96px] md:h-[96px] rounded-full overflow-hidden border shadow-md flex items-center justify-center bg-black/40"
        style={{ borderColor: "rgba(255, 255, 255, 0.25)" }}
      >
        <img
          ref={coverRef}
          src={imgError ? (activePlaylist?.background || "/image/bg/BusWala_img.png") : displayArtwork}
          onError={() => setImgError(true)}
          alt=""
          className="w-full h-full object-cover rounded-full music-record-rotate"
          style={{
            animationPlayState: activeIsPlaying ? "running" : "paused"
          }}
        />
      </div>

      {/* Track Info, Progress Bar, & Time display stacked */}
      <div className="flex-1 min-w-0 flex flex-col justify-center gap-1 md:gap-1.5">
        <div className="min-w-0 leading-tight">
          <p
            className="font-body font-bold truncate tracking-tight text-white text-[15px] md:text-[17px]"
          >
            {displayTitle}
          </p>
          <p
            className="font-body truncate font-medium mt-0.5 text-[12px] md:text-[13.5px]"
            style={{ color: "rgba(255, 255, 255, 0.75)" }}
          >
            {displayArtist}
          </p>
        </div>

        {/* Progress Bar Container */}
        <div
          ref={progressBarRef}
          className="relative w-full h-[8px] -my-[2px] md:-my-[2.25px] flex items-center cursor-pointer group mt-0.5 touch-none"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          <div
            className="w-full h-[3px] md:h-[3.5px] rounded-full"
            style={{ backgroundColor: "rgba(255, 255, 255, 0.3)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-300 group-hover:bg-white"
              style={{ width: `${activeProgress}%`, backgroundColor: "rgba(255, 255, 255, 0.9)" }}
            />
          </div>
        </div>

        {/* Time Display */}
        <div className="leading-none mt-0.5">
          <span
            className="font-body font-mono tracking-tight text-[10.5px] md:text-[11.5px]"
            style={{ color: "rgba(255, 255, 255, 0.85)" }}
          >
            {currentTimeStr} / {totalTimeStr}
          </span>
        </div>
      </div>

      {/* Controls (Order: Prev -> Play -> Next) */}
      <div className="flex items-center gap-2.5 md:gap-[14px] shrink-0 pl-1">
        {/* Previous */}
        <button
          className="w-6.5 h-6.5 md:w-7 md:h-7 flex items-center justify-center rounded-full hover:bg-white/10 transition-all cursor-pointer text-white/80 hover:text-white"
          aria-label="Previous"
          onClick={handlePrevTrack}
        >
          <svg className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current" viewBox="0 0 24 24">
            <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
          </svg>
        </button>

        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer shrink-0"
          style={{ backgroundColor: "#FFFFFF", color: "#000000" }}
          aria-label={activeIsPlaying ? "Pause" : "Play"}
        >
          {activeIsPlaying ? (
            <svg className="w-4.5 h-4.5 md:w-5.5 md:h-5.5 fill-current" viewBox="0 0 24 24">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
            </svg>
          ) : (
            <svg className="w-4.5 h-4.5 md:w-5.5 md:h-5.5 fill-current" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        {/* Next */}
        <button
          className="w-6.5 h-6.5 md:w-7 md:h-7 flex items-center justify-center rounded-full hover:bg-white/10 transition-all cursor-pointer text-white/80 hover:text-white"
          aria-label="Next"
          onClick={handleNextTrack}
        >
          <svg className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current" viewBox="0 0 24 24">
            <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
          </svg>
        </button>
      </div>

      {/* Volume Control (Origin UI Component on Left Side - Transparent & Compact) */}
      <div className="absolute -top-[60px] left-4 md:top-1/2 md:-translate-y-1/2 md:left-[-230px] z-50">
        <div className="space-y-1.5 w-[180px] md:w-[200px]">
          <div className="flex items-center justify-between gap-2">
            <Label className="leading-6 text-white font-medium text-sm">Volume</Label>
            <output className="text-sm font-medium tabular-nums text-white/90">{volumeValue[0]}</output>
          </div>
          <div className="flex items-center gap-2">
            <VolumeX className="shrink-0 opacity-60 text-white" size={16} strokeWidth={2} aria-hidden="true" />
            <Slider
              value={volumeValue}
              onValueChange={(val) => {
                setVolumeValue(val);
                if (audioRef.current) {
                  audioRef.current.volume = val[0] / 100;
                }
              }}
              aria-label="Volume slider"
            />
            <Volume2 className="shrink-0 opacity-60 text-white" size={16} strokeWidth={2} aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Horn Button for Bus Driver */}
      {playlistId === "bus-driver" && (
        <div ref={hornRef} className="absolute -top-[60px] right-4 md:top-1/2 md:-translate-y-1/2 md:right-[-80px]">
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (hornAudioRef.current) {
                hornAudioRef.current.currentTime = 0;
                hornAudioRef.current.play().catch(console.error);
              }
            }}
            className="relative w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all text-white overflow-hidden"
            style={{
              backgroundColor: "rgba(25, 25, 25, 0.45)",
              backdropFilter: "blur(18px) saturate(130%)",
              WebkitBackdropFilter: "blur(18px) saturate(130%)",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
            }}
            aria-label="Honk Horn"
          >
            <svg className="relative z-10 w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="m3 11 18-5v12L3 14v-3z" />
              <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
            </svg>
          </button>
        </div>
      )}

      <audio ref={hornAudioRef} src="/audio/Bus_Horn.m4r" preload="auto" />
    </div>
  );
}
