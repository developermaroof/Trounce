"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  MessageCircle,
  ShoppingCart,
  Mail,
  Zap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import facebookIcon from "@/assets/facebook.svg";
import instagramIcon from "@/assets/instagram.svg";
import twitterIcon from "@/assets/twitter.svg";
import linkedinIcon from "@/assets/linkedin.svg";
import pinterestIcon from "@/assets/pinterest.svg";
import Link from "next/link";

interface IntegrationItem {
  id: number;
  icon?: string;
  iconComponent?: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  category: "social" | "ecommerce" | "marketing" | "analytics";
}

const integrations: IntegrationItem[] = [
  {
    id: 1,
    icon: facebookIcon,
    iconComponent: <Facebook className="h-5 w-5" />,
    title: "Facebook",
    description:
      "Schedule and publish posts to your Facebook pages and groups automatically. Manage comments and engage with your audience.",
    features: [
      "Schedule posts and stories",
      "Manage multiple pages",
      "Auto-respond to comments",
      "Analytics and insights",
    ],
    category: "social",
  },
  {
    id: 2,
    icon: instagramIcon,
    iconComponent: <Instagram className="h-5 w-5" />,
    title: "Instagram",
    description:
      "Share photos, stories, reels, and carousels to Instagram with automatic scheduling. Perfect timing for maximum engagement.",
    features: [
      "Post photos and videos",
      "Schedule stories and reels",
      "Hashtag suggestions",
      "Engagement tracking",
    ],
    category: "social",
  },
  {
    id: 3,
    icon: twitterIcon,
    iconComponent: <Twitter className="h-5 w-5" />,
    title: "Twitter / X",
    description:
      "Tweet and manage your X (formerly Twitter) presence effortlessly. Thread support and media uploads included.",
    features: [
      "Schedule tweets and threads",
      "Media uploads",
      "Trending hashtags",
      "Reply management",
    ],
    category: "social",
  },
  {
    id: 4,
    icon: linkedinIcon,
    iconComponent: <Linkedin className="h-5 w-5" />,
    title: "LinkedIn",
    description:
      "Post professional content and engage with your network. Perfect for B2B marketing and professional branding.",
    features: [
      "Company page management",
      "Article publishing",
      "Network engagement",
      "Lead generation tools",
    ],
    category: "social",
  },
  {
    id: 5,
    icon: pinterestIcon,
    iconComponent: <MessageCircle className="h-5 w-5" />,
    title: "Pinterest",
    description:
      "Pin images and ideas to your Pinterest boards automatically. Drive traffic with visual content.",
    features: [
      "Board management",
      "Rich pins support",
      "Analytics dashboard",
      "SEO optimization",
    ],
    category: "social",
  },
  {
    id: 6,
    iconComponent: <Youtube className="h-5 w-5" />,
    title: "YouTube",
    description:
      "Schedule video uploads and manage your YouTube channel content. Thumbnails, descriptions, and tags included.",
    features: [
      "Video scheduling",
      "Thumbnail uploads",
      "Description templates",
      "View analytics",
    ],
    category: "social",
  },
  {
    id: 7,
    iconComponent: <ShoppingCart className="h-5 w-5" />,
    title: "Shopify",
    description:
      "Sync your Shopify store and create product posts automatically. Showcase your products across all platforms.",
    features: [
      "Product sync",
      "Auto-generated posts",
      "Inventory tracking",
      "Sales attribution",
    ],
    category: "ecommerce",
  },
  {
    id: 8,
    iconComponent: <Mail className="h-5 w-5" />,
    title: "Email Marketing",
    description:
      "Integrate with email platforms for comprehensive campaigns. Connect Mailchimp, SendGrid, and more.",
    features: [
      "Multi-platform support",
      "Campaign scheduling",
      "Subscriber management",
      "Performance tracking",
    ],
    category: "marketing",
  },
];

const categories = [
  { id: "all", name: "All Integrations", count: integrations.length },
  {
    id: "social",
    name: "Social Media",
    count: integrations.filter((i) => i.category === "social").length,
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    count: integrations.filter((i) => i.category === "ecommerce").length,
  },
  {
    id: "marketing",
    name: "Marketing",
    count: integrations.filter((i) => i.category === "marketing").length,
  },
];

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <Zap className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-5xl font-bold mb-6">Integrations</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Connect your favorite tools and platforms. Streamline your
              workflow with seamless integrations that work together.
            </p>
          </div>
        </div>
      </section>

      {/* Integration Categories */}
      <section className="py-12 px-4 border-b border-border">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant="outline"
                className="rounded-full"
              >
                {category.name} ({category.count})
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {integrations.map((integration) => (
              <Card
                key={integration.id}
                className="p-6 hover:shadow-lg hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted group-hover:bg-primary/10 transition-colors">
                    {integration.icon ? (
                      <Image
                        src={integration.icon}
                        alt={`${integration.title} icon`}
                        width={32}
                        height={32}
                        className="h-6 w-6 object-contain"
                      />
                    ) : (
                      <div className="text-muted-foreground group-hover:text-primary transition-colors">
                        {integration.iconComponent}
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2 text-foreground">
                      {integration.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {integration.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  {integration.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                >
                  Connect
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-4">
            Don't see your integration?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            We're constantly adding new integrations. Let us know what you'd
            like to see next, or check out our API documentation to build your
            own.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/contact">Request Integration</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/api">View API Docs</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Why integrate with Trounce?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our integrations are designed to save you time and streamline your
              workflow.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">One-Click Setup</h3>
              <p className="text-muted-foreground">
                Connect your accounts in seconds with secure OAuth
                authentication.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Always in Sync</h3>
              <p className="text-muted-foreground">
                Real-time synchronization ensures your content is always up to
                date.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                <ArrowRight className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                Automated Workflows
              </h3>
              <p className="text-muted-foreground">
                Set up automated workflows that work across all your connected
                platforms.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
