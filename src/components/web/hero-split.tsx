"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Link from "next/link";

interface HeroSplitProps {
  badge?: string;
  heading: string;
  description: string;
  buttons?: {
    primary?: { text: string; url: string };
    secondary?: { text: string; url: string };
  };
}

const HeroSplit = ({
  heading,
  description,
  buttons,
  badge,
}: HeroSplitProps) => {
  return (
    <section className="relative py-32 px-6 bg-background overflow-hidden">
      {/* Ambient Digital Background */}
      <div className="absolute inset-0" aria-hidden="true">
        {/* Subtle grid */}
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.02)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.02)_1px,transparent_1px)] bg-[size:60px_60px]"
          aria-hidden="true"
        />
        {/* Animated glowing orbs */}
        <div
          className="absolute -top-20 -left-20 w-64 h-64 bg-primary/20 blur-3xl animate-pulse-slow rounded-full"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-20 -right-20 w-64 h-64 bg-accent/20 blur-3xl animate-pulse-slow rounded-full"
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        {/* LEFT CONTENT */}
        <div className="flex-1 text-center lg:text-left z-10">
          {badge && (
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block mb-4 px-4 py-1 text-sm font-semibold text-primary bg-primary/10 rounded-full border border-primary/20"
            >
              {badge}
            </motion.span>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight text-primary"
          >
            {heading}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-6 text-muted-foreground max-w-xl text-lg lg:text-xl leading-relaxed"
          >
            {description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            {buttons?.primary && (
              <Button asChild className="px-8 py-5 text-base">
                <Link href={buttons.primary.url}>{buttons.primary.text}</Link>
              </Button>
            )}
            {buttons?.secondary && (
              <Button asChild variant="outline" className="px-8 py-5 text-base">
                <Link href={buttons.secondary.url}>
                  {buttons.secondary.text}
                  <ArrowRight className="size-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
            )}
          </motion.div>

          {/* Trust Indicators */}
          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 flex flex-wrap gap-8 text-sm font-medium text-muted-foreground list-none"
            role="list"
            aria-label="Trust indicators"
          >
            <li>✔ Enterprise-grade Security</li>
            <li>✔ 24/7 Monitoring</li>
            <li>✔ 500+ Clients Worldwide</li>
          </motion.ul>
        </div>

        {/* RIGHT DIGITAL PANEL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex-1 relative p-10 rounded-3xl bg-card/70 backdrop-blur-xl border border-border shadow-2xl"
        >
          {/* Animated Lines */}
          <div
            className="absolute inset-0 rounded-3xl overflow-hidden"
            aria-hidden="true"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="absolute w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-pulse"
                style={{
                  top: `${10 + i * 15}%`,
                }}
              />
            ))}
          </div>

          {/* Digital Stats */}
          <div
            className="grid grid-cols-2 gap-6 relative z-10"
            role="list"
            aria-label="Platform statistics"
          >
            {[
              { label: "System Uptime", value: "99.99%" },
              { label: "Response Time", value: "2.7ms" },
              { label: "Security Grade", value: "A++" },
              { label: "Active Nodes", value: "256+" },
            ].map((item, i) => (
              <article
                key={i}
                className="p-6 rounded-xl bg-card border border-border shadow-sm hover:shadow-lg hover:border-primary/50 transition-all duration-300"
                role="listitem"
              >
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <h3 className="text-2xl font-bold text-foreground mt-1">
                  {item.value}
                </h3>
              </article>
            ))}
          </div>

          {/* Ambient Glow Circles */}
          <div
            className="absolute -top-12 -right-12 w-48 h-48 bg-primary/20 blur-3xl rounded-full animate-pulse-slow"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-12 -left-12 w-48 h-48 bg-accent/20 blur-3xl rounded-full animate-pulse-slow"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSplit;
