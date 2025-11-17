import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingCart, Package, DollarSign, BarChart3 } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ecommerce Integration - Trounce",
  description: "Integrate your store and sell directly through social media.",
};

export default function EcommercePage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">Ecommerce Integration</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Integrate your online store and create professional product graphics in seconds. 
              Turn your social media into a sales machine.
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

      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Ecommerce Features</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <ShoppingCart className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Store Integration</h3>
              <p className="text-muted-foreground">
                Connect your Shopify, WooCommerce, or any ecommerce platform. 
                Sync products automatically and create posts instantly.
              </p>
            </Card>

            <Card className="p-8">
              <Package className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Product Showcase</h3>
              <p className="text-muted-foreground">
                Generate beautiful product posts with professional templates. 
                Highlight features, prices, and special offers automatically.
              </p>
            </Card>

            <Card className="p-8">
              <DollarSign className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Shoppable Posts</h3>
              <p className="text-muted-foreground">
                Create posts that link directly to your product pages. 
                Make it easy for customers to buy what they see.
              </p>
            </Card>

            <Card className="p-8">
              <BarChart3 className="h-12 w-12 mb-4 text-primary" />
              <h3 className="text-2xl font-semibold mb-3">Sales Analytics</h3>
              <p className="text-muted-foreground">
                Track which posts drive the most sales. Understand your ROI 
                and optimize your social commerce strategy.
              </p>
            </Card>
          </div>
        </div>
      </section>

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

