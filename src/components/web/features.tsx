"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight } from "lucide-react";

interface Feature {
  title: string;
  description: string;
  tag?: string;
  icon?: React.ReactNode;
}

interface PremiumFeaturesProps {
  heading: string;
  subheading?: string;
  features: Feature[];
}

// EXECUTIVE ENTERPRISE FEATURES – MASTERPIECE EDITION
// No cards, no generic layout
// Inspired by high-end consulting & Apple editorial systems

export default function PremiumFeatures({
  heading,
  subheading,
  features,
}: PremiumFeaturesProps) {
  return (
    <section className="relative py-36 bg-background text-foreground overflow-hidden">
      {/* Subtle premium background texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-28">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight"
          >
            {heading}
          </motion.h2>

          {subheading && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-6 max-w-3xl mx-auto text-muted-foreground text-lg leading-relaxed"
            >
              {subheading}
            </motion.p>
          )}
        </div>

        {/* Advanced Alternating Layout */}
        <div className="space-y-28">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: index * 0.08 }}
              className={`grid grid-cols-1 md:grid-cols-12 items-center gap-12 ${
                index % 2 === 0 ? "" : "md:flex-row-reverse"
              }`}
            >
              {/* Visual Block */}
              <div className="md:col-span-5 flex justify-center">
                <div className="relative group">
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 blur-xl opacity-0 group-hover:opacity-100 transition duration-700" />
                  <div className="relative w-40 h-40 rounded-3xl flex items-center justify-center bg-gradient-to-br from-indigo-600 to-cyan-500 shadow-2xl">
                    {feature.icon ?? (
                      <Sparkles size={42} className="text-white" />
                    )}
                  </div>
                </div>
              </div>

              {/* Content Block */}
              <div className="md:col-span-7">
                <div className="flex items-center gap-6 mb-6">
                  <span className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-indigo-600 to-cyan-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-indigo-200 to-cyan-200" />
                </div>

                {feature.tag && (
                  <span className="inline-block mb-4 text-xs font-semibold uppercase tracking-widest text-indigo-600">
                    {feature.tag}
                  </span>
                )}

                <h3 className="text-3xl font-semibold mb-4 leading-tight">
                  {feature.title}
                </h3>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  {feature.description}
                </p>

                <motion.div
                  whileHover={{ x: 6 }}
                  className="mt-6 inline-flex items-center gap-2 text-indigo-600 font-medium"
                >
                  Discover More <ArrowUpRight size={18} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Executive CTA */}
        <div className="mt-32 text-center">
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="/login"
            className="inline-flex items-center gap-4 px-10 py-5 rounded-full font-semibold bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-2xl"
          >
            Schedule Strategy Session
            <Sparkles size={20} />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
