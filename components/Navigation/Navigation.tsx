"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import SpotifyLogin from "../Login/SpotifyLogin";

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const [showSeparator, setShowSeparator] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(new Date());
    const interval = setInterval(() => {
      setNow(new Date());
      setShowSeparator((prev) => !prev);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const ctx = gsap.context(() => {
      gsap.from(".nav-item", {
        y: -15,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.5,
        ease: "power3.out",
      });
    }, navRef);

    return () => ctx.revert();
  }, [mounted]);

  let hour = "";
  let minute = "";
  let period = "";

  if (mounted && now) {
    const hours = now.getHours();
    const minutes = now.getMinutes();
    period = hours >= 12 ? "PM" : "AM";
    const h12 = hours % 12 || 12;
    hour = h12.toString();
    minute = minutes.toString().padStart(2, "0");
  }

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between pointer-events-auto"
      style={{
        padding: "clamp(20px, 2.5vw, 32px) clamp(24px, 3vw, 48px)",
      }}
    >
      {/* Left: Dynamic Local Time */}
      <div className="nav-item">
        <span
          className="font-body text-[0.8rem] font-semibold tracking-wider"
          style={{ color: "rgba(240, 237, 232, 0.95)", fontWeight: 600 }}
        >
          {mounted && now ? (
            <>
              {hour}
              <span style={{ visibility: showSeparator ? "visible" : "hidden" }}>:</span>
              {minute} {period}
            </>
          ) : null}
        </span>
      </div>

      {/* Right: LinkedIn + GitHub */}
      <div className="nav-item flex items-center gap-5 md:gap-7">
        {/* LinkedIn Link */}
        <a
          href="https://www.linkedin.com/in/raj-yadav-b00b74330/"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 transition-all duration-300 hover:opacity-100 opacity-80"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#0A66C2">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
          </svg>
          <span className="font-body text-[0.78rem] font-normal text-white/85 group-hover:text-white transition-colors tracking-wide">
            LinkedIn
          </span>
          <span className="text-[0.65rem] text-white/40 group-hover:text-white/70 transition-colors -ml-0.5">↗</span>
        </a>

        {/* GitHub Link */}
        <a
          href="https://github.com/REVA01"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 transition-all duration-300 hover:opacity-100 opacity-80"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFFF">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
          </svg>
          <span className="font-body text-[0.78rem] font-normal text-white/85 group-hover:text-white transition-colors tracking-wide">
            GitHub
          </span>
          <span className="text-[0.65rem] text-white/40 group-hover:text-white/70 transition-colors -ml-0.5">↗</span>
        </a>
      </div>
    </nav>
  );
}
