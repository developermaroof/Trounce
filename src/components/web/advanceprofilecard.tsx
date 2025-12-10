"use client";
import React, { useEffect, useState } from "react";

// ===== Replace these SVGs with your own =====
const cards = [
  {
    title: "Crystal Orb",
    desc: "A glowing futuristic orb",
    svg: (
      <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#38bdf8" strokeWidth="2" />
        <circle cx="12" cy="12" r="5" fill="#38bdf8" opacity="0.4" />
      </svg>
    ),
  },
  {
    title: "Galaxy Planet",
    desc: "A neon-style space planet",
    svg: (
      <svg width="90" height="90" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="6" fill="#a78bfa" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="#a78bfa"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    title: "Neon Diamond",
    desc: "A glowing cyber diamond",
    svg: (
      <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
        <polygon
          points="12 2 22 9 12 22 2 9"
          stroke="#f472b6"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    title: "Cyber Lightning",
    desc: "High-voltage neon energy bolt",
    svg: (
      <svg width="85" height="85" viewBox="0 0 24 24" fill="none">
        <path
          d="M13 2L4 14H11L10 22L20 10H13L13 2Z"
          stroke="#00eaff"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M13 2L4 14H11L10 22L20 10H13L13 2Z" fill="#00eaff33" />
      </svg>
    ),
  },
  {
    title: "Neon Shield",
    desc: "A cyber protective hologram shield",
    svg: (
      <svg width="90" height="90" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L4 6V12C4 17 7.5 21 12 22C16.5 21 20 17 20 12V6L12 2Z"
          stroke="#4ade80"
          strokeWidth="2"
        />
        <path
          d="M12 2L4 6V12C4 17 7.5 21 12 22C16.5 21 20 17 20 12V6L12 2Z"
          fill="#4ade8033"
        />
      </svg>
    ),
  },
  {
    title: "Quantum Cube",
    desc: "A holographic 3D neon cube",
    svg: (
      <svg width="90" height="90" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 7L12 2L21 7V17L12 22L3 17V7Z"
          stroke="#60a5fa"
          strokeWidth="2"
        />
        <path d="M3 7L12 12L21 7" stroke="#60a5fa" strokeWidth="2" />
        <path d="M12 12V22" stroke="#60a5fa" strokeWidth="2" />
        <path d="M3 17L12 12L21 17" stroke="#60a5fa" strokeWidth="2" />
        <path d="M3 7L12 12L21 7" fill="#60a5fa33" />
      </svg>
    ),
  },
];

// ================================================

export default function NeonCardCarousel() {
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setAngle((prev) => prev + 0.005), 16);
    return () => clearInterval(interval);
  }, []);

  const radius = 200;

  return (
    <div className="relative w-full inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:60px_60px] min-h-screen flex flex-col items-center justify-start pt-24 overflow-hidden">
      {/* Background Image Behind Everything */}
     

      {/* Heading */}
      <div className="text-center mb-10 px-4">
        <h1 className="text-4xl font-extrabold text-black dark:text-white drop-shadow-xl">
          <span className="text-3xl">🪐</span> Explore the Future of Neon Icons{" "}
          <span className="text-3xl">🪐</span>
        </h1>
        <p className="text-lg mt-2 text-gray-700 dark:text-gray-300 max-w-xl mx-auto">
          Experience a visually immersive collection of cyber-styled icons
          orbiting in a smooth interactive carousel. Perfect for dashboards,
          creative portfolios, and next-generation UI components.{" "}
        </p>
      </div>

      {/* Carousel */}
      <div className="relative w-full h-[500px] flex items-center justify-center">
        {cards.map((card, idx) => {
          const angleOffset = (idx * (2 * Math.PI)) / cards.length;
          const x = Math.cos(angle + angleOffset) * radius;
          const y = Math.sin(angle + angleOffset) * radius * 0.6;
          const scale = 0.8 + 0.2 * (1 + Math.sin(angle + angleOffset));

          return (
            <div
              key={idx}
              className="absolute w-44 h-44 rounded-xl shadow-xl cursor-pointer transition-transform duration-300 hover:scale-125 hover:rotate-3 bg-black/40 backdrop-blur-xl border border-white/10"
              style={{
                top: `calc(50% + ${y}px)`,
                left: `calc(50% + ${x}px)`,
                transform: `translate(-50%, -50%) scale(${scale})`,
                zIndex: Math.round(scale * 100),
                filter: `drop-shadow(0 0 ${
                  scale * 20
                }px rgba(255,255,255,0.7))`,
              }}
            >
              {/* Neon Glow */}
              <div className="absolute inset-0 rounded-xl bg-white opacity-20 blur-2xl pointer-events-none"></div>

              {/* SVG + Titles */}
              <div className="relative w-full h-full flex flex-col items-center justify-center p-2 text-center">
                <div className="relative z-20">{card.svg}</div>

                <span className="text-white font-semibold mt-2 text-sm z-20">
                  {card.title}
                </span>

                <p className="text-gray-300 text-xs mt-1 px-2 z-20">
                  {card.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
