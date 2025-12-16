"use client";

import { Button } from "@/components/ui/button";
import { FileText, Image, Video, Calendar } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
// import type { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "Content Management - Trounce",
//   description: "Manage all your creative assets and posts in one place with Trounce's powerful content management system.",
// };

const features = [
  {
    title: "Text Content",
    description:
      "Create and store captions, blog posts, and social media copy. Organize your text content with tags and folders for easy access.",
    icon: <FileText size={26} />,
  },
  {
    title: "Image Library",
    description:
      "Upload and manage your images. Access stock photos from Unsplash, Pexels, Pixabay, and more. All in one place.",
    icon: <Image size={26} />,
  },
  {
    title: "Video Management",
    description:
      "Store and organize your video content. Preview videos before posting and manage multiple formats for different platforms.",
    icon: <Video size={26} />,
  },
  {
    title: "Content Calendar",
    description:
      "Visualize your content pipeline with our intuitive calendar view. Plan weeks or months ahead with drag-and-drop scheduling.",
    icon: <Calendar size={26} />,
  },
];

export default function ContentPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-30 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-2">
            <h1 className="text-5xl font-bold mb-2">Content Management</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Manage all your creative assets and posts in one centralized hub.
              Upload, organize, and schedule your content effortlessly.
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

      {/* Premium-Style Features Grid */}
      {/* Premium-Style Features Grid with Executive Background */}
      <section className="relative px-4 overflow-hidden">
        {/* Premium Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="relative container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-8">
            Content Features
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

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Our Content Management?
          </h2>
          <div className="space-y-6" role="list">
            <article className="flex gap-4" role="listitem">
              <div className="flex-shrink-0">
                <div
                  className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold"
                  aria-hidden="true"
                >
                  1
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  Centralized Asset Library
                </h3>
                <p className="text-muted-foreground">
                  Keep all your images, videos, and content in one organized
                  library. No more searching through multiple folders or
                  platforms.
                </p>
              </div>
            </article>

            <article className="flex gap-4" role="listitem">
              <div className="flex-shrink-0">
                <div
                  className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold"
                  aria-hidden="true"
                >
                  2
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  Easy Collaboration
                </h3>
                <p className="text-muted-foreground">
                  Share content with team members and clients. Get approvals
                  quickly with built-in commenting and feedback tools.
                </p>
              </div>
            </article>

            <article className="flex gap-4" role="listitem">
              <div className="flex-shrink-0">
                <div
                  className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold"
                  aria-hidden="true"
                >
                  3
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  Smart Organization
                </h3>
                <p className="text-muted-foreground">
                  Use tags, folders, and custom categories to organize your
                  content. Find what you need instantly with powerful search.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to organize your content?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Start managing your social media content like a pro today.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Start Free Trial</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
