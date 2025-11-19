"use client";

import { SquareKanban, BarChart, PieChart, Database, Layers } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

const tabsData = [
  { title: "Insights", icon: <SquareKanban />, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop&q=80" },
  { title: "Metrics", icon: <BarChart />, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop&q=80" },
  { title: "Trends", icon: <PieChart />, image: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=1200&h=800&fit=crop&q=80" },
  { title: "Sources", icon: <Database />, image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=800&fit=crop&q=80" },
  { title: "Models", icon: <Layers />, image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&h=800&fit=crop&q=80" },
];

export default function ProfessionalTabs() {
  const [active, setActive] = useState(0);
  const [count, setCount] = useState(0);

  // Counter animation
  useEffect(() => {
    let start = 0;
    const end = 120 + active * 35;
    const speed = 10;

    const timer = setInterval(() => {
      start += 3;
      if (start >= end) {
        clearInterval(timer);
        start = end;
      }
      setCount(start);
    }, speed);

    return () => clearInterval(timer);
  }, [active]);

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center relative">

        {/* SAME EXACT HERO STYLE BUTTONS */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {tabsData.map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActive(idx)}
              className={`
                flex items-center gap-2 px-5 py-2.5 rounded-lg border transition-all text-sm font-medium
                ${active === idx 
                  ? "bg-primary text-white border-primary shadow-md" 
                  : "bg-white text-gray-700 border-gray-200 hover:bg-gray-100"
                }
              `}
            >
              {tab.icon}
              {tab.title}
            </button>
          ))}
        </div>

        {/* ADVANCED IMAGE SECTION */}
        <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-2xl group">

          <Image
            src={tabsData[active].image}
            alt={tabsData[active].title}
            fill
            className="object-cover transition-all duration-700 ease-out group-hover:scale-110"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          {/* Animated Corner Glows */}
          <div className="absolute top-0 left-0 h-44 w-44 bg-blue-500/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-44 w-44 bg-pink-500/20 blur-3xl" />

          {/* Floating 3D Icon */}
          <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md p-4 rounded-xl shadow-xl border border-white/30 animate-bounce">
            {tabsData[active].icon}
          </div>

          {/* GLASS INFO CARD */}
          <div className="absolute bottom-6 left-6 backdrop-blur-lg bg-white/10 border border-white/20 rounded-xl px-6 py-4 shadow-xl">
            <h3 className="text-white font-semibold text-lg tracking-wide">
              {tabsData[active].title}
            </h3>
            <p className="text-white/80 text-sm">Beautiful analytics & seamless insights.</p>
          </div>

          {/* NEW: MINI INFO PANEL (PRO LEVEL) */}
          <div className="absolute bottom-6 right-6 bg-black/30 backdrop-blur-xl px-6 py-4 rounded-xl border border-white/20 shadow-lg">
            <p className="text-white text-xs uppercase tracking-wider opacity-80">
              Live Activity
            </p>

            {/* Counter */}
            <div className="text-3xl font-bold text-white mt-1">
              {count}
            </div>

            {/* Pulse Line */}
            <div className="mt-2 h-1.5 w-24 bg-green-400 rounded-full animate-pulse" />
          </div>

        </div>
      </div>
    </section>
  );
}
