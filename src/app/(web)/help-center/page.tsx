import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Book, MessageCircle, Video, FileQuestion } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help Center - Trounce",
  description: "Get support and find answers to common questions about Trounce.",
};

export default function HelpCenterPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-6">How can we help you?</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Search our knowledge base or browse categories below
            </p>
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                type="search"
                placeholder="Search for help articles..."
                className="pl-12 py-6 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Help Categories */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Browse by Category</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <Book className="h-10 w-10 mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-3">Getting Started</h3>
              <p className="text-muted-foreground mb-4">
                Learn the basics and set up your account in minutes.
              </p>
              <Link href="#" className="text-primary hover:underline">
                View articles →
              </Link>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <MessageCircle className="h-10 w-10 mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-3">Account & Billing</h3>
              <p className="text-muted-foreground mb-4">
                Manage your subscription, payments, and account settings.
              </p>
              <Link href="#" className="text-primary hover:underline">
                View articles →
              </Link>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <Video className="h-10 w-10 mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-3">Video Tutorials</h3>
              <p className="text-muted-foreground mb-4">
                Watch step-by-step video guides for common tasks.
              </p>
              <Link href="#" className="text-primary hover:underline">
                Watch videos →
              </Link>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <FileQuestion className="h-10 w-10 mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-3">Troubleshooting</h3>
              <p className="text-muted-foreground mb-4">
                Find solutions to common issues and error messages.
              </p>
              <Link href="#" className="text-primary hover:underline">
                View articles →
              </Link>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <Search className="h-10 w-10 mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-3">Features</h3>
              <p className="text-muted-foreground mb-4">
                Deep dive into features and learn advanced techniques.
              </p>
              <Link href="#" className="text-primary hover:underline">
                View articles →
              </Link>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <MessageCircle className="h-10 w-10 mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-3">API Documentation</h3>
              <p className="text-muted-foreground mb-4">
                Technical documentation for developers and integrations.
              </p>
              <Link href="/api" className="text-primary hover:underline">
                View docs →
              </Link>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Articles */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">Popular Articles</h2>
          <div className="space-y-4">
            <Card className="p-6 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold mb-2">
                How do I connect my social media accounts?
              </h3>
              <p className="text-muted-foreground">
                Learn how to securely connect Facebook, Instagram, Twitter, and LinkedIn to Trounce.
              </p>
            </Card>
            <Card className="p-6 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold mb-2">
                How to schedule posts across multiple platforms?
              </h3>
              <p className="text-muted-foreground">
                Step-by-step guide to creating and scheduling content for all your social channels.
              </p>
            </Card>
            <Card className="p-6 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold mb-2">
                Understanding AI-generated content
              </h3>
              <p className="text-muted-foreground">
                Discover how to use our AI tools to create engaging captions and hashtags.
              </p>
            </Card>
            <Card className="p-6 hover:shadow-md transition-shadow">
              <h3 className="text-lg font-semibold mb-2">
                Managing team members and permissions
              </h3>
              <p className="text-muted-foreground">
                Learn how to invite team members and set up role-based access control.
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

