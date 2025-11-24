"use client";

import { Button } from "@/components/ui/button";
import { Workflow, Cog, RefreshCw, Zap } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
// import type { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "Automation - Trounce",
//   description: "Automate repetitive marketing tasks and save hours every week.",
// };

const features = [
  {
    title: "Workflow Builder",
    description:
      "Create custom automation workflows with our visual builder. No coding required - just drag, drop, and configure.",
    icon: <Workflow size={26} />,
  },
  {
    title: "Auto-Posting",
    description:
      "Set up rules to automatically post content at optimal times. Keep your feed active without manual intervention.",
    icon: <RefreshCw size={26} />,
  },
  {
    title: "Smart Rules",
    description:
      "Create intelligent rules based on triggers and conditions. Automate responses, tagging, and content distribution.",
    icon: <Cog size={26} />,
  },
  {
    title: "Quick Actions",
    description:
      "Set up one-click actions for common tasks. Save time on repetitive operations with pre-configured shortcuts.",
    icon: <Zap size={26} />,
  },
];

export default function AutomationPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">Marketing Automation</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Automate repetitive marketing tasks and workflows. Set up rules once 
              and let the system handle the rest automatically.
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

      {/* Premium Features Section */}
      <section className="relative py-16 px-4 overflow-hidden">
        {/* Background Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="relative container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Automation Features
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative p-10 rounded-3xl bg-white border border-slate-200 shadow-xl hover:shadow-2xl transition-all duration-700"
              >
                {/* Gradient Hover Layer */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-indigo-500/10 via-cyan-500/10 to-purple-500/10" />

                <div className="relative z-10">
                  <div className="mb-6 w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 shadow-lg text-white">
                    {feature.icon}
                  </div>

                  <h3 className="text-2xl font-semibold mb-4 text-slate-900">
                    {feature.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed text-base">
                    {feature.description}
                  </p>

                  <div className="mt-10 flex items-center justify-between">
                    <span className="text-sm text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-indigo-400 text-sm font-medium tracking-wide group-hover:translate-x-2 transition-transform duration-500">
                      Learn More →
                    </span>
                  </div>

                  <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Save hours every week</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Focus on strategy while automation handles the execution.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Start Automating</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
