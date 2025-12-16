"use client";

import { Button } from "@/components/ui/button";
import { ShoppingCart, Package, DollarSign, BarChart3 } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
// import type { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "Ecommerce Integration - Trounce",
//   description: "Integrate your store and sell directly through social media.",
// };

export default function EcommercePage() {
  const features = [
    {
      title: "Store Integration",
      desc: "Connect your Shopify, WooCommerce, or any ecommerce platform. Sync products automatically and create posts instantly.",
      icon: <ShoppingCart size={26} />,
    },
    {
      title: "Product Showcase",
      desc: "Generate beautiful product posts with professional templates. Highlight features, prices, and special offers automatically.",
      icon: <Package size={26} />,
    },
    {
      title: "Shoppable Posts",
      desc: "Create posts that link directly to your product pages. Make it easy for customers to buy what they see.",
      icon: <DollarSign size={26} />,
    },
    {
      title: "Sales Analytics",
      desc: "Track which posts drive the most sales. Understand your ROI and optimize your social commerce strategy.",
      icon: <BarChart3 size={26} />,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-30 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-2">
            <h1 className="text-5xl font-bold mb-2">Ecommerce Integration</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Integrate your online store and create professional product
              graphics in seconds. Turn your social media into a sales machine.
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

      {/* Premium Styled Ecommerce Features */}
      <section className="relative px-4 overflow-hidden">
        {/* Linear Executive Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.03)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="relative container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-8">
            Ecommerce Features
          </h2>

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
          <h2 className="text-4xl font-bold mb-6">
            Turn followers into customers
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Start selling directly from your social media posts today.
          </p>
          <Button size="lg" asChild>
            <Link href="/signup">Connect Your Store</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
