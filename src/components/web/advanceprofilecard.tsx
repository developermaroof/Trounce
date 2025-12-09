"use client";
import React, { useEffect, useState } from "react";

const cards = [
  { title: "Crystal Orb", img: "https://i.ibb.co/vz0wQqN/neon-crystal.png" },
  { title: "Galaxy Planet", img: "https://i.ibb.co/8Nd7zL9/neon-planet.png" },
  { title: "Neon Diamond", img: "https://i.ibb.co/N6bZ3YF/neon-diamond.png" },
  { title: "Blue Energy Orb", img: "https://i.ibb.co/8cMNb0q/neon-orb.png" },
  { title: "Cyber Star", img: "https://i.ibb.co/Wpk3M7P/neon-star.png" },
];

export default function NeonCardCarousel() {
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setAngle((prev) => prev + 0.005), 16);
    return () => clearInterval(interval);
  }, []);

  const radius = 200;

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      <h1 className="absolute top-12 text-4xl font-bold text-black dark:text-white z-10 drop-shadow-lg text-center w-full">
        ✨ Neon Icon Carousel ✨
      </h1>

      {cards.map((card, idx) => {
        const angleOffset = (idx * (2 * Math.PI)) / cards.length;
        const x = Math.cos(angle + angleOffset) * radius;
        const y = Math.sin(angle + angleOffset) * radius * 0.6;
        const scale = 0.8 + 0.2 * (1 + Math.sin(angle + angleOffset));

        return (
          <div
            key={idx}
            className="absolute w-40 h-40 rounded-full shadow-xl cursor-pointer transform transition-transform duration-300 hover:scale-125 hover:rotate-3"
            style={{
              top: `calc(50% + ${y}px)`,
              left: `calc(50% + ${x}px)`,
              transform: `translate(-50%, -50%) scale(${scale})`,
              zIndex: Math.round(scale * 100),
              filter: `drop-shadow(0 0 ${scale * 20}px rgba(255,255,255,0.7))`,
            }}
          >
            {/* Neon Glow */}
            <div className="absolute inset-0 rounded-full bg-white opacity-30 blur-2xl pointer-events-none"></div>

            {/* Image */}
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-full object-contain relative z-10"
            />
          </div>
        );
      })}
    </div>
  );
}
