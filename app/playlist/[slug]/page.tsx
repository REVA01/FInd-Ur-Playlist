"use client";

import React, { useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { usePlaylists } from "@/hooks/usePlaylists";
import gsap from "gsap";

export default function PlaylistPage() {
  const params = useParams();
  const router = useRouter();
  const pageRef = useRef<HTMLDivElement>(null);
  const slug = params.slug as string;
  const { getPlaylistBySlug } = usePlaylists();
  const playlist = getPlaylistBySlug(slug);

  useEffect(() => {
    if (!playlist) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from(".pl-bg", {
        opacity: 0,
        scale: 1.2,
        duration: 1.2,
        ease: "power3.out",
      });

      tl.from(
        ".pl-title .pl-char",
        {
          y: 80,
          opacity: 0,
          duration: 0.8,
          stagger: 0.03,
          ease: "power4.out",
        },
        "-=0.6"
      );

      tl.from(
        ".pl-tagline",
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.3"
      );

      tl.from(
        ".pl-track",
        {
          x: -30,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
        },
        "-=0.2"
      );

      tl.from(
        ".pl-back",
        {
          opacity: 0,
          duration: 0.5,
          ease: "power3.out",
        },
        "-=0.3"
      );
    }, pageRef);

    return () => ctx.revert();
  }, [playlist]);

  if (!playlist) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="font-body text-sm" style={{ color: "rgba(240,237,232,0.4)" }}>
          Playlist not found
        </p>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div
        className="pl-bg fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${playlist.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.25) blur(3px)",
        }}
      />
      <div
        className="fixed inset-0 z-[1]"
        style={{
          background: `linear-gradient(180deg, rgba(10,10,10,0.5) 0%, rgba(10,10,10,0.3) 40%, rgba(10,10,10,0.7) 100%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center px-6 md:px-16 py-20">
        {/* Back button */}
        <button
          className="pl-back fixed top-6 left-6 z-20 nav-link flex items-center gap-2"
          onClick={() => router.push("/")}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M10 3L5 8L10 13"
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
          BACK
        </button>

        {/* Playlist Title */}
        <div className="max-w-4xl">
          <h1 className="pl-title font-display overflow-hidden" style={{
            fontSize: "clamp(3rem, 10vw, 9rem)",
            fontWeight: 800,
            lineHeight: 0.9,
            letterSpacing: "-0.03em",
          }}>
            {playlist.name.split("").map((char, i) => (
              <span key={i} className="pl-char inline-block">
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>

          <p
            className="pl-tagline font-body mt-4"
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              color: "rgba(240, 237, 232, 0.4)",
              textTransform: "uppercase",
            }}
          >
            {playlist.tagline}
          </p>

          {/* Track List */}
          <div className="mt-12 md:mt-16 max-w-lg">
            <p
              className="font-body mb-6"
              style={{
                fontSize: "0.6rem",
                letterSpacing: "0.25em",
                color: "rgba(240, 237, 232, 0.25)",
                textTransform: "uppercase",
              }}
            >
              TRACKLIST
            </p>
            {playlist.tracks.map((track, i) => (
              <div
                key={track.id}
                className="pl-track flex items-center justify-between py-4 border-b cursor-pointer group"
                style={{
                  borderColor: "rgba(240, 237, 232, 0.06)",
                }}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="font-body"
                    style={{
                      fontSize: "0.65rem",
                      color: "rgba(240, 237, 232, 0.2)",
                      width: "20px",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p
                      className="font-body group-hover:text-white transition-colors duration-300"
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: 500,
                        color: "rgba(240, 237, 232, 0.7)",
                      }}
                    >
                      {track.title}
                    </p>
                    <p
                      className="font-body mt-0.5"
                      style={{
                        fontSize: "0.65rem",
                        color: "rgba(240, 237, 232, 0.3)",
                      }}
                    >
                      {track.artist}
                    </p>
                  </div>
                </div>
                <span
                  className="font-body"
                  style={{
                    fontSize: "0.65rem",
                    color: "rgba(240, 237, 232, 0.2)",
                  }}
                >
                  {track.duration}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
