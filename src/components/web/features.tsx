"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface Feature {
  title: string;
  description: string;
  image: string;
}

interface FeaturesProps {
  heading: string;
  description?: string;
  feature1: Feature;
  feature2: Feature;
  feature3: Feature;
  feature4: Feature;
}

const Features = ({
  heading,
  description,
  feature1,
  feature2,
  feature3,
  feature4,
}: FeaturesProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const features = [feature1, feature2, feature3, feature4];

  // Magnetic hover effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 20;
    const y = (e.clientY - rect.top - rect.height / 2) / 20;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => setMousePos({ x: 0, y: 0 });

  // Particles setup
  useEffect(() => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.position = "absolute";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.pointerEvents = "none";
    document.body.appendChild(canvas);

    const particles: {
      x: number;
      y: number;
      r: number;
      dx: number;
      dy: number;
    }[] = [];
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 4 + 1,
        dx: Math.random() - 0.5,
        dy: Math.random() - 0.5,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.25)";
        ctx.fill();
      });
      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      document.body.removeChild(canvas);
    };
  }, []);

  return (
    <section
      id="features"
      className="py-20 px-4 bg-gray-50 relative overflow-hidden"
      ref={containerRef}
    >
      {/* Heading */}
      <div className="mb-20 flex flex-col items-center gap-4">
        <h1 className="text-center text-4xl font-bold lg:text-5xl">
          {heading}
        </h1>
        {description && (
          <p className="text-center max-w-3xl text-lg text-gray-600">
            {description}
          </p>
        )}
      </div>

      {/* Features Grid */}
      <div className="relative flex flex-col md:flex-row md:flex-wrap justify-center gap-10">
        {features.map((feature, index) => (
          <div
            key={index}
            className="group relative w-full md:w-[45%] lg:w-[48%] rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white transition-transform duration-500"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `rotateY(${mousePos.x}deg) rotateX(${-mousePos.y}deg)`,
            }}
          >
            {/* Feature Image */}
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <Image
                height={1000}
                width={1000}
                src={feature.image}
                alt={feature.title}
                className="w-full h-[350px] object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-[1.15]"
              />
              {/* Gradient + Reflection Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-all duration-500" />
              <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[200%] opacity-30 bg-gradient-to-r from-transparent via-white/40 to-transparent duration-[1.6s] ease-out" />
              <div className="absolute top-0 left-0 w-24 h-24 bg-white/10 blur-2xl rounded-full" />
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-purple-400/10 blur-2xl rounded-full" />
              <div className="absolute -top-10 -left-10 h-32 w-32 bg-purple-500/30 blur-3xl rounded-full animate-pulse" />
              <div className="absolute -bottom-10 -right-10 h-32 w-32 bg-teal-400/30 blur-3xl rounded-full animate-pulse" />

              {/* Feature Number */}
              <div className="absolute top-4 left-4 text-white text-4xl font-bold opacity-80 group-hover:opacity-100 transition duration-500">
                {`0${index + 1}`}
              </div>

              {/* Glass Card Info */}
              <div className="absolute bottom-4 left-4 backdrop-blur-xl bg-white/10 border border-white/20 px-5 py-3 rounded-xl shadow-xl">
                <h3 className="text-white font-semibold text-lg group-hover:underline group-hover:underline-offset-4">
                  {feature.title}
                </h3>
                <p className="text-white/80 text-sm">
                  Cinematic premium UI effect
                </p>
              </div>
            </div>

            {/* Feature Description */}
            <div className="p-6">
              <p className="text-gray-600">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
