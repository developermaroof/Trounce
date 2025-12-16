"use client";

import { Button } from "@/components/ui/button";
import { Brain, Lightbulb, TrendingUp, Target } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
// import type { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "AI Assist - Trounce",
//   description: "Smart suggestions powered by machine learning to optimize your social media strategy.",
// };

export default function AIAssistPage() {
  const features = [
    {
      title: "Smart Recommendations",
      desc: "Get AI-powered content suggestions based on trends, your audience, and past performance metrics.",
      icon: <Brain size={26} />,
    },
    {
      title: "Content Ideas",
      desc: "Never run out of ideas. Our AI analyzes your niche and suggests relevant topics your audience will love.",
      icon: <Lightbulb size={26} />,
    },
    {
      title: "Performance Insights",
      desc: "Understand what works and what doesn't. Get actionable insights to improve your engagement rates.",
      icon: <TrendingUp size={26} />,
    },
    {
      title: "Audience Analysis",
      desc: "Learn about your audience's preferences and behavior patterns to create more targeted content.",
      icon: <Target size={26} />,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-30 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-2">
            <h1 className="text-5xl font-bold mb-2">AI-Powered Assistance</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Smart suggestions powered by machine learning. Get intelligent
              recommendations to optimize your social media performance.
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

      {/* Premium Styled AI Features */}
      <section className="relative px-4 overflow-hidden">
        {/* Linear Executive Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="relative container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-8">AI Features</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative p-10 rounded-3xl bg-card border border-border shadow-xl hover:shadow-2xl hover:border-primary/50 transition-all duration-300"
              >
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10"
                  aria-hidden="true"
                />

                <article className="relative z-10">
                  <div className="mb-6 w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg text-primary-foreground">
                    <span aria-hidden="true">{feature.icon}</span>
                  </div>

                  <h3 className="text-2xl font-semibold mb-4 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-base">
                    {feature.desc}
                  </p>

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
          <h2 className="text-4xl font-bold mb-6">Work smarter with AI</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let artificial intelligence handle the heavy lifting while you focus
            on creativity.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Experience AI Assist</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
