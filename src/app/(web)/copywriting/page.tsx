"use client";

import { Button } from "@/components/ui/button";
import { PenTool, Sparkles, Languages, Hash } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
// import type { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "AI Copywriting - Trounce",
//   description: "Generate engaging content with AI-powered copywriting tools for social media.",
// };

const features = [
  {
    title: "Caption Generator",
    description:
      "Turn a simple description into engaging captions. Get multiple variations and choose the one that fits your brand voice.",
    icon: <PenTool size={26} />,
  },
  {
    title: "26 Languages",
    description:
      "Generate content in 26 different languages. Reach global audiences with localized content that resonates.",
    icon: <Languages size={26} />,
  },
  {
    title: "Hashtag Generator",
    description:
      "Get relevant hashtag suggestions based on your content. Increase reach and discoverability across platforms.",
    icon: <Hash size={26} />,
  },
  {
    title: "Content Expansion",
    description:
      "Turn short ideas into full blog posts. Expand bullet points into detailed content with AI assistance.",
    icon: <Sparkles size={26} />,
  },
];

export default function CopywritingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-30 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-2">
            <h1 className="text-5xl font-bold mb-2">AI-Powered Copywriting</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Generate engaging content with AI. Create captions, blog posts,
              and social media copy in seconds with our advanced language
              models.
            </p>
            <div className="mt-4 flex gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/signup">Get Started</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Premium-Style Features Grid with Background */}
      <section className="relative  px-4 overflow-hidden">
        {/* Premium Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="relative container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-5">
            Copywriting Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative p-10 rounded-3xl bg-card border border-border shadow-xl hover:shadow-2xl hover:border-primary/50 transition-all duration-300"
              >
                {/* Animated Gradient Border */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10"
                  aria-hidden="true"
                />

                <article className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6 w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg text-primary-foreground">
                    <span aria-hidden="true">{feature.icon}</span>
                  </div>

                  <h3 className="text-2xl font-semibold mb-4 text-foreground">
                    {feature.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed text-base">
                    {feature.description}
                  </p>

                  {/* Bottom Row */}
                  <div className="mt-10 flex items-center justify-between">
                    <span
                      className="text-sm text-muted-foreground"
                      aria-label={`Feature ${index + 1}`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-primary text-sm font-medium tracking-wide group-hover:translate-x-2 transition-transform duration-500">
                      Learn More →
                    </span>
                  </div>

                  {/* Gradient underline */}
                  <div
                    className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent"
                    aria-hidden="true"
                  />
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">
            Never face writer's block again
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let AI help you create compelling content that engages your
            audience.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Try AI Copywriting Free</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
