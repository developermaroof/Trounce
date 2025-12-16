"use client";

import { Button } from "@/components/ui/button";
import { Clock, Calendar, Repeat, Zap } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
// import type { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "Scheduling - Trounce",
//   description:
//     "Plan and automate your social calendar with Trounce's intelligent scheduling system.",
// };

export default function SchedulingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-30 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-2">
            <h1 className="text-5xl font-bold mb-2">Social Media Scheduling</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Plan and automate your social calendar. Schedule posts across all
              platforms and never miss the perfect time to engage with your
              audience.
            </p>
            <div className="mt-8 flex gap-4 justify-center">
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

      {/* Premium Styled Scheduling Features */}
      <section className="relative px-4 overflow-hidden">
        {/* Linear Executive Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="relative container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-8">
            Scheduling Features
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Visual Calendar",
                desc: "See your entire content schedule at a glance. Drag and drop posts to reschedule and plan months ahead.",
                icon: <Calendar size={26} />,
              },
              {
                title: "Best Time to Post",
                desc: "AI-powered suggestions for optimal posting times based on audience engagement patterns.",
                icon: <Clock size={26} />,
              },
              {
                title: "Recurring Posts",
                desc: "Automate repetitive content such as weekly updates or daily campaigns with ease.",
                icon: <Repeat size={26} />,
              },
              {
                title: "Queue Management",
                desc: "Build a smart content queue that posts automatically at the best time.",
                icon: <Zap size={26} />,
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative p-10 rounded-3xl bg-card border border-border shadow-xl hover:shadow-2xl hover:border-primary/50 transition-all duration-300"
              >
                {/* Hover Gradient */}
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

      {/* How It Works */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            How Scheduling Works
          </h2>
          <div className="space-y-8">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                    {step}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    {step === 1 && "Create Your Content"}
                    {step === 2 && "Choose Your Time"}
                    {step === 3 && "Schedule & Relax"}
                  </h3>
                  <p className="text-muted-foreground">
                    {step === 1 &&
                      "Write your post, add images or videos, and customize it for each social platform."}
                    {step === 2 &&
                      "Pick a specific time or let our AI suggest the best posting times."}
                    {step === 3 &&
                      "Your posts will go live automatically and performance will be tracked."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">
            Start scheduling smarter today
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of marketers who save hours every week with Trounce.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Start Free Trial</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
