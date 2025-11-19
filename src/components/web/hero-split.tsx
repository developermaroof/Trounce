"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useRef } from "react";

interface HeroSplitProps {
  badge?: string;
  heading: string;
  description: string;
  buttons?: {
    primary?: { text: string; url: string };
    secondary?: { text: string; url: string };
  };
  image: { src: string; alt: string };
  reverse?: boolean;
}

const HeroSplit = ({ heading, description, buttons, image, reverse }: HeroSplitProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;
    card.style.transform = `rotateY(${x * 0.015}deg) rotateX(${-y * 0.015}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
  };

  return (
    <section className="py-16 px-4 bg-white relative overflow-hidden">
      <div className="container mx-auto">
        <div className={`grid items-center gap-8 lg:grid-cols-2 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
          {/* Text Section */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left z-20 relative">
            <h1 className="my-6 text-4xl lg:text-6xl font-extrabold text-gray-900">
              {heading}
            </h1>
            <p className="text-gray-600 mb-8 max-w-xl lg:text-xl">{description}</p>
            <div className="flex w-full flex-col gap-2 sm:flex-row lg:justify-start">
              {buttons?.primary && (
                <Button asChild className="w-full sm:w-auto">
                  <a href={buttons.primary.url}>{buttons.primary.text}</a>
                </Button>
              )}
              {buttons?.secondary && (
                <Button asChild variant="outline" className="w-full sm:w-auto">
                  <a href={buttons.secondary.url}>
                    {buttons.secondary.text}
                    <ArrowRight className="size-4 ml-2" />
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* Image Section */}
          <div
            className="relative w-full rounded-xl shadow-lg cursor-pointer perspective-[1000px] z-10"
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Main Image */}
            <Image
              src={image.src}
              alt={image.alt}
              height={500}
              width={1000}
              className="w-full h-full object-cover rounded-xl transition-transform duration-700 ease-out transform hover:scale-105"
            />

            {/* Soft Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/50 to-transparent rounded-xl pointer-events-none transition-opacity duration-700" />

            {/* Floating Shapes (Subtle) */}
            <div className="absolute -top-8 left-8 w-16 h-16 bg-purple-200/30 blur-3xl rounded-full animate-pulse-slow"></div>
            <div className="absolute -bottom-10 right-10 w-24 h-24 bg-teal-200/30 blur-3xl rounded-full animate-spin-slow"></div>

            {/* Glassmorphic Card */}
            <div className="absolute bottom-6 left-6 backdrop-blur-xl bg-white/20 border border-white/30 px-6 py-4 rounded-xl shadow-md transform transition-all duration-500 hover:scale-105 hover:translate-y-[-3px]">
              <h3 className="text-gray-900 font-semibold text-lg">{heading}</h3>
              <p className="text-gray-700 text-sm">Premium interactive visuals</p>
            </div>

            {/* Particle Sparks (Subtle) */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-10 left-5 w-2 h-2 bg-gray-300/40 rounded-full animate-bounce-slow" />
              <div className="absolute bottom-12 right-16 w-1.5 h-1.5 bg-gray-400/40 rounded-full animate-bounce-slow" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSplit;
