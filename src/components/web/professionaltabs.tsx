"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

interface Tab {
  title: string;
  icon: React.ReactNode;
  image: string;
}

export default function ProfessionalTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const end = 120 + active * 35;
    const duration = 2000; // 2 seconds
    const startTime = Date.now();
    let animationFrameId: number;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(end * progress);
      setCount(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [active]);

  return (
    <section className="py-30 px-4 bg-background">
      <div className="max-w-6xl mx-auto text-center relative">
        {/* TABS BUTTONS */}
        <div className="flex justify-center gap-1 mb-4 flex-wrap">
          {tabs.map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActive(idx)}
              className={`
                flex items-center gap-1 px-5 py-1 rounded-lg border transition-all text-sm font-medium
                ${
                  active === idx
                    ? "bg-primary text-primary-foreground border-primary shadow-md"
                    : "bg-card text-foreground border-border hover:bg-muted"
                }
              `}
            >
              {tab.icon}
              {tab.title}
            </button>
          ))}
        </div>

        {/* IMAGE DISPLAY */}
        <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl group">
          <Image
            src={tabs[active].image}
            alt={tabs[active].title}
            fill
            className="object-cover transition-all duration-700 ease-out group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md p-4 rounded-xl shadow-xl border border-white/30 animate-bounce">
            {tabs[active].icon}
          </div>

          <div className="absolute bottom-6 left-6 backdrop-blur-lg bg-white/10 border border-white/20 rounded-xl px-6 py-4 shadow-xl">
            <h3 className="text-white font-semibold text-lg">
              {tabs[active].title}
            </h3>
            <p className="text-white/80 text-sm">
              Beautiful analytics & seamless insights.
            </p>
          </div>

          <div className="absolute bottom-6 right-6 bg-black/30 backdrop-blur-xl px-6 py-4 rounded-xl border border-white/20 shadow-lg">
            <p className="text-white text-xs uppercase tracking-wider opacity-80">
              Live Activity
            </p>
            <div className="text-3xl font-bold text-white mt-1">{count}</div>
            <div className="mt-2 h-1.5 w-24 bg-primary/60 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
