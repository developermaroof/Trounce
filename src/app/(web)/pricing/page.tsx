import Pricing from "@/components/web/pricing";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing - Trounce",
  description: "Choose the perfect plan for your social media management needs.",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Pricing />
    </div>
  );
}

