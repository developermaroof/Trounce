"use client";

import { Button } from "@/components/ui/button";
import { Code, Webhook, Database, Lock } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
// import type { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "API - Trounce",
//   description: "Build custom solutions on top of our powerful API.",
// };

export default function APIPage() {
  const features = [
    {
      title: "RESTful API",
      desc: "Modern REST API with JSON responses. Easy to integrate with any programming language or framework.",
      icon: <Code size={26} />,
    },
    {
      title: "Webhooks",
      desc: "Real-time notifications via webhooks. Get instant updates when posts are published or events occur.",
      icon: <Webhook size={26} />,
    },
    {
      title: "Full Data Access",
      desc: "Access all your data programmatically. Posts, analytics, schedules, and more - everything available via API.",
      icon: <Database size={26} />,
    },
    {
      title: "Secure Authentication",
      desc: "OAuth 2.0 and API key authentication. Enterprise-grade security with rate limiting and access controls.",
      icon: <Lock size={26} />,
    },
  ];

  const capabilities = [
    {
      title: "Content Management",
      desc: "Create, update, and delete posts programmatically. Upload media, schedule posts, and manage your content library.",
    },
    {
      title: "Analytics & Reporting",
      desc: "Pull engagement metrics, follower growth, and performance data. Build custom dashboards and reports.",
    },
    {
      title: "Account Management",
      desc: "Connect and manage social media accounts. Handle authentication and permissions programmatically.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-30 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-2">
            <h1 className="text-5xl font-bold mb-2">Powerful API</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Build custom solutions on top of our platform. Full REST API
              access with comprehensive documentation and developer support.
            </p>
            <div className="mt-4 flex gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/signup">Get API Access</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#docs">View Documentation</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* API Features Section with Premium Cards */}
      <section className="relative px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="relative container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-8">API Features</h2>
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

      {/* API Capabilities Section with Premium Cards */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl space-y-4">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="group relative p-8 rounded-3xl bg-card border border-border shadow-xl hover:shadow-2xl hover:border-primary/50 transition-all duration-300"
            >
              <article>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {capability.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-base">
                  {capability.desc}
                </p>
              </article>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Start building today</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Get instant API access with your Trounce account.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Get Started</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
