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
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">Ecommerce Integration</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Integrate your online store and create professional product graphics in seconds. Turn your social media into a sales machine.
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

      {/* Premium Styled Ecommerce Features */}
      <section className="relative py-16 px-4 overflow-hidden">
        {/* Linear Executive Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="relative container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Ecommerce Features</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative p-10 rounded-3xl bg-white border border-slate-200 shadow-xl hover:shadow-2xl transition-all duration-700"
              >
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-indigo-500/10 via-cyan-500/10 to-purple-500/10" />

                <div className="relative z-10">
                  <div className="mb-6 w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 shadow-lg text-white">
                    {feature.icon}
                  </div>

                  <h3 className="text-2xl font-semibold mb-4 text-slate-900">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-base">{feature.desc}</p>

                  <div className="mt-10 flex items-center justify-between">
                    <span className="text-sm text-slate-400">{String(index + 1).padStart(2, "0")}</span>
                    <span className="text-indigo-400 text-sm font-medium tracking-wide group-hover:translate-x-2 transition-transform duration-500">Learn More →</span>
                  </div>

                  <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-6">Turn followers into customers</h2>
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