"use client";
import React, { useEffect, useState } from "react";

interface Card {
  title: string;
  desc: string;
  useAccent: boolean;
  svg: React.ReactNode;
}

const cards: Card[] = [
  {
    title: "Crystal Orb",
    desc: "A glowing futuristic orb",
    useAccent: false,
    svg: (
      <svg
        width="80"
        height="80"
        viewBox="0 0 24 24"
        fill="none"
        className="text-primary"
      >
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="5" fill="currentColor" opacity="0.4" />
      </svg>
    ),
  },
  {
    title: "Galaxy Planet",
    desc: "A neon-style space planet",
    useAccent: true,
    svg: (
      <svg
        width="90"
        height="90"
        viewBox="0 0 24 24"
        fill="none"
        className="text-accent-foreground"
      >
        <circle cx="12" cy="12" r="6" fill="currentColor" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    title: "Neon Diamond",
    desc: "A glowing cyber diamond",
    useAccent: false,
    svg: (
      <svg
        width="80"
        height="80"
        viewBox="0 0 24 24"
        fill="none"
        className="text-primary"
      >
        <polygon
          points="12 2 22 9 12 22 2 9"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    title: "Cyber Lightning",
    desc: "High-voltage neon energy bolt",
    useAccent: true,
    svg: (
      <svg
        width="85"
        height="85"
        viewBox="0 0 24 24"
        fill="none"
        className="text-accent-foreground"
      >
        <path
          d="M13 2L4 14H11L10 22L20 10H13L13 2Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M13 2L4 14H11L10 22L20 10H13L13 2Z"
          fill="currentColor"
          opacity="0.3"
        />
      </svg>
    ),
  },
  {
    title: "Neon Shield",
    desc: "A cyber protective hologram shield",
    useAccent: false,
    svg: (
      <svg
        width="90"
        height="90"
        viewBox="0 0 24 24"
        fill="none"
        className="text-primary"
      >
        <path
          d="M12 2L4 6V12C4 17 7.5 21 12 22C16.5 21 20 17 20 12V6L12 2Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M12 2L4 6V12C4 17 7.5 21 12 22C16.5 21 20 17 20 12V6L12 2Z"
          fill="currentColor"
          opacity="0.3"
        />
      </svg>
    ),
  },
  {
    title: "Quantum Cube",
    desc: "A holographic 3D neon cube",
    useAccent: true,
    svg: (
      <svg
        width="90"
        height="90"
        viewBox="0 0 24 24"
        fill="none"
        className="text-accent-foreground"
      >
        <path
          d="M3 7L12 2L21 7V17L12 22L3 17V7Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M3 7L12 12L21 7" stroke="currentColor" strokeWidth="2" />
        <path d="M12 12V22" stroke="currentColor" strokeWidth="2" />
        <path d="M3 17L12 12L21 17" stroke="currentColor" strokeWidth="2" />
        <path d="M3 7L12 12L21 7" fill="currentColor" opacity="0.3" />
      </svg>
    ),
  },
];

export default function NeonCardCarousel() {
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setAngle((prev) => prev + 0.005), 16);
    return () => clearInterval(interval);
  }, []);

  const radius = 200;

  return (
    <div className="relative w-full inset-0 bg-background bg-[linear-gradient(to_right,hsl(var(--foreground)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.03)_1px,transparent_1px)] bg-[size:60px_60px] min-h-screen flex flex-col items-center justify-start pt-24 overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-10 px-4">
        <h1 className="text-4xl font-extrabold text-foreground drop-shadow-xl">
          Explore the Future of Neon Icons
        </h1>
        <p className="text-lg mt-2 text-muted-foreground max-w-xl mx-auto">
          Experience a visually immersive collection of cyber-styled icons
          orbiting in a smooth interactive carousel. Perfect for dashboards,
          creative portfolios, and next-generation UI components.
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
              key={`${card.title}-${idx}`}
              className="absolute w-44 h-44 rounded-xl shadow-xl cursor-pointer transition-transform duration-300 hover:scale-125 hover:rotate-3 bg-card/60 backdrop-blur-xl border border-border"
              style={{
                top: `calc(50% + ${y}px)`,
                left: `calc(50% + ${x}px)`,
                transform: `translate(-50%, -50%) scale(${scale})`,
                zIndex: Math.round(scale * 10),
                filter: `drop-shadow(0 0 ${
                  scale * 20
                }px hsl(var(--primary) / 0.3))`,
              }}
              role="button"
              tabIndex={0}
              aria-label={`${card.title}: ${card.desc}`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                }
              }}
            >
              {/* Neon Glow */}
              <div className="absolute inset-0 rounded-xl bg-primary/10 blur-2xl pointer-events-none"></div>

              {/* SVG + Titles */}
              <div className="relative w-full h-full flex flex-col items-center justify-center p-2 text-center">
                <div className="transition-transform duration-300 hover:scale-110">
                  {card.svg}
                </div>

                <span className="text-foreground font-semibold mt-2 text-sm">
                  {card.title}
                </span>

                <p className="text-muted-foreground text-xs mt-1 px-2">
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
