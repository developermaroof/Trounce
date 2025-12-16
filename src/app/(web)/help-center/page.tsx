"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Book, MessageCircle, Video, FileQuestion } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
// import type { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "Help Center - Trounce",
//   description: "Get support and find answers to common questions about Trounce.",
// };

// Card data
const categories = [
  {
    icon: <Book className="h-10 w-10 mb-4 text-primary" />,
    title: "Getting Started",
    description: "Learn the basics and set up your account in minutes.",
    link: "#",
  },
  {
    icon: <MessageCircle className="h-10 w-10 mb-4 text-primary" />,
    title: "Account & Billing",
    description: "Manage your subscription, payments, and account settings.",
    link: "#",
  },
  {
    icon: <Video className="h-10 w-10 mb-4 text-primary" />,
    title: "Video Tutorials",
    description: "Watch step-by-step video guides for common tasks.",
    link: "#",
  },
  {
    icon: <FileQuestion className="h-10 w-10 mb-4 text-primary" />,
    title: "Troubleshooting",
    description: "Find solutions to common issues and error messages.",
    link: "#",
  },
  {
    icon: <Search className="h-10 w-10 mb-4 text-primary" />,
    title: "Features",
    description: "Deep dive into features and learn advanced techniques.",
    link: "#",
  },
  {
    icon: <MessageCircle className="h-10 w-10 mb-4 text-primary" />,
    title: "API Documentation",
    description: "Technical documentation for developers and integrations.",
    link: "/api",
  },
];

export default function HelpCenterPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-30 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-6">How can we help you?</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Search our knowledge base or browse categories below
            </p>
            <div className="relative max-w-2xl mx-auto">
              <Search
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5"
                aria-hidden="true"
              />
              <Input
                type="search"
                placeholder="Search for help articles..."
                className="pl-12 py-6 text-lg"
                aria-label="Search help articles"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Help Categories */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Browse by Category
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
            {categories.map((category, idx) => (
              <motion.div
                key={idx}
                whileHover="hover"
                className="relative p-6 text-sm shadow-md border border-border group overflow-hidden transition-all duration-300 bg-card text-foreground hover:border-primary/50 hover:shadow-lg rounded-lg"
                role="listitem"
              >
                <motion.div
                  initial={{ y: 0 }}
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 120 }}
                  className="flex flex-col justify-between h-full"
                >
                  <div>
                    <motion.div
                      className="mb-2"
                      variants={{
                        hover: { opacity: 0, transition: { duration: 0.5 } },
                        initial: { opacity: 1 },
                      }}
                      initial="initial"
                      aria-hidden="true"
                    >
                      {category.icon}
                    </motion.div>

                    <h3 className="text-xl font-semibold mb-3 text-foreground">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 transition-colors duration-300">
                      {category.description}
                    </p>
                  </div>

                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Link
                      href={category.link}
                      className="font-semibold flex items-center gap-2 text-primary text-sm transition-colors duration-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-sm"
                      aria-label={`View articles about ${category.title}`}
                    >
                      View articles{" "}
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                        aria-hidden="true"
                      >
                        &rarr;
                      </motion.span>
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Articles */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Popular Articles
          </h2>
          <div className="space-y-4" role="list">
            <Card
              className="p-6 hover:shadow-md hover:border-primary/50 transition-all duration-300"
              role="listitem"
            >
              <h3 className="text-lg font-semibold mb-2 text-foreground">
                How do I connect my social media accounts?
              </h3>
              <p className="text-muted-foreground">
                Learn how to securely connect Facebook, Instagram, Twitter, and
                LinkedIn to Trounce.
              </p>
            </Card>
            <Card
              className="p-6 hover:shadow-md hover:border-primary/50 transition-all duration-300"
              role="listitem"
            >
              <h3 className="text-lg font-semibold mb-2 text-foreground">
                How to schedule posts across multiple platforms?
              </h3>
              <p className="text-muted-foreground">
                Step-by-step guide to creating and scheduling content for all
                your social channels.
              </p>
            </Card>
            <Card
              className="p-6 hover:shadow-md hover:border-primary/50 transition-all duration-300"
              role="listitem"
            >
              <h3 className="text-lg font-semibold mb-2 text-foreground">
                Understanding AI-generated content
              </h3>
              <p className="text-muted-foreground">
                Discover how to use our AI tools to create engaging captions and
                hashtags.
              </p>
            </Card>
            <Card
              className="p-6 hover:shadow-md hover:border-primary/50 transition-all duration-300"
              role="listitem"
            >
              <h3 className="text-lg font-semibold mb-2 text-foreground">
                Managing team members and permissions
              </h3>
              <p className="text-muted-foreground">
                Learn how to invite team members and set up role-based access
                control.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Still need help?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Our support team is here to assist you with any questions.
          </p>
          <Button size="lg" asChild>
            <Link href="/contact">Contact Support</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
