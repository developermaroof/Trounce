"use client";

import { ArrowRight, BarChart2, Users, Database, Star } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";

interface StatsProps {
  heading?: string;
  description?: string;
  link?: {
    text: string;
    url: string;
  };
  stats?: Array<{
    id: string;
    value: number;
    label: string;
    icon?: React.ReactNode;
    suffix?: string; // For M, %, + etc
    decimals?: number; // Optional decimal places
  }>;
}

const Stats = ({
  heading = "Platform Performance Insights",
  description = "Ensuring stability and scalability for all users",
  link = {
    text: "Read the full impact report",
    url: "https://www.frontend.com",
  },
  stats = [
    {
      id: "stat-1",
      value: 250,
      label: "Average Growth in Engagement",
      icon: <Users />,
      suffix: "+",
    },
    {
      id: "stat-2",
      value: 2.5,
      label: "Annual Savings (in M$)",
      icon: <Database />,
      suffix: "M",
      decimals: 1,
    },
    {
      id: "stat-3",
      value: 200,
      label: "Top Integrations",
      icon: <BarChart2 />,
      suffix: "+",
    },
    {
      id: "stat-4",
      value: 99.9,
      label: "Customer Satisfaction %",
      icon: <Star />,
      suffix: "%",
      decimals: 1,
    },
  ],
}: StatsProps) => {
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));

  // Memoize floating particles to prevent recalculation on every render
  const particles = useMemo(
    () =>
      Array.from({ length: 15 }).map((_, idx) => ({
        id: idx,
        width: Math.random() * 8 + 4,
        height: Math.random() * 8 + 4,
        top: Math.random() * 100,
        left: Math.random() * 100,
        duration: Math.random() * 6 + 4,
        delay: Math.random() * 5,
      })),
    []
  );

  useEffect(() => {
    const duration = 2000; // total animation duration in ms
    const frameRate = 30; // frames per second
    const totalFrames = Math.round((duration / 1000) * frameRate);

    let frame = 0;
    const counters = stats.map((stat) => stat.value);

    const interval = setInterval(() => {
      frame++;
      setCounts(
        counters.map((value, i) => {
          const progress = frame / totalFrames;
          const current = value * progress;
          const decimals = stats[i].decimals ?? 0;
          return parseFloat(current.toFixed(decimals));
        })
      );
      if (frame >= totalFrames) clearInterval(interval);
    }, 1000 / frameRate);

    return () => clearInterval(interval);
  }, [stats]);

  return (
    <section className="py-32 px-4 bg-gradient-to-b from-background/95 to-background/50 relative overflow-hidden">
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute bg-foreground/10 rounded-full animate-float"
            style={{
              width: `${particle.width}px`,
              height: `${particle.height}px`,
              top: `${particle.top}%`,
              left: `${particle.left}%`,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto text-center relative z-10 max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-primary">
          {heading}
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground mb-6">
          {description}
        </p>
        <Link
          href={link.url}
          className="inline-flex items-center gap-2 font-bold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-sm transition-colors"
          aria-label={`${link.text} - opens in new window`}
        >
          {link.text}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div
        className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4 relative z-10"
        role="list"
        aria-label="Platform statistics"
      >
        {stats.map((stat, index) => (
          <article
            key={stat.id}
            className="relative p-6 rounded-2xl bg-gradient-to-tr from-primary/10 to-secondary/10 shadow-lg hover:shadow-2xl transition-all duration-300 group overflow-hidden border border-border/50"
            role="listitem"
          >
            {/* Card shine effect */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-foreground/5 via-foreground/20 to-foreground/5 opacity-0 group-hover:opacity-60 transition-opacity duration-700 rounded-2xl animate-shine pointer-events-none"
              aria-hidden="true"
            />

            <div className="flex flex-col items-center relative z-10">
              {stat.icon && (
                <div
                  className="mb-3 text-primary"
                  aria-hidden="true"
                  role="img"
                >
                  {stat.icon}
                </div>
              )}
              <div
                className="text-5xl md:text-6xl font-extrabold text-primary"
                aria-label={`${counts[index]}${stat.suffix ?? ""} ${
                  stat.label
                }`}
              >
                {counts[index]}
                {stat.suffix ?? ""}
              </div>
              <p className="mt-2 text-center text-muted-foreground">
                {stat.label}
              </p>
            </div>
          </article>
        ))}
      </div>

      <style jsx>{`
        @keyframes shine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }

        .animate-shine {
          animation: shine 2s linear infinite;
        }

        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.9;
          }
          100% {
            transform: translateY(0) translateX(0);
            opacity: 0.6;
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Stats;
