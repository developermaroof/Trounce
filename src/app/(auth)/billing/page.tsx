"use client";

import Pricing from "@/components/web/pricing";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { PlanDetailsCard } from "@/components/auth/plan-details-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function Billing() {
  const user = useUserAuthStore((state) => state.user);
  const plan = useUserAuthStore((state) => state.plan);
  const selectedPlan = useUserAuthStore((state) => state.selectedPlan);

  // If user has already verified payment, show subscription status
  if (user?.isPaymentVerified && plan && selectedPlan) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <CheckCircle2 className="h-8 w-8 text-green-500" />
              <div>
                <h1 className="text-4xl font-bold">Active Subscription</h1>
                <p className="text-muted-foreground">
                  Your {plan.name} plan is active and ready to use
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Current Plan Card */}
              <PlanDetailsCard plan={plan} selected={selectedPlan} />

              {/* Plan Actions */}
              <div className="flex flex-col gap-4">
                <div className="p-6 border rounded-lg bg-green-50 dark:bg-green-950/20">
                  <Badge className="mb-3 bg-green-600">Active</Badge>
                  <h3 className="text-xl font-semibold mb-2">
                    Subscription Active
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Your subscription is active. You have full access to all
                    features.
                  </p>
                  <Button asChild className="w-full">
                    <Link href="/dashboard">Go to Dashboard</Link>
                  </Button>
                </div>

                <div className="p-6 border rounded-lg">
                  <h3 className="text-xl font-semibold mb-4">Upgrade Plan</h3>
                  <p className="text-muted-foreground mb-6">
                    Need more features? Upgrade to a higher plan.
                  </p>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      document
                        .getElementById("pricing-plans")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    View All Plans
                  </Button>
                </div>
              </div>
            </div>

            {/* All Plans Section */}
            <div id="pricing-plans" className="mt-16">
              <h2 className="text-3xl font-bold mb-8">Upgrade Your Plan</h2>
              <Pricing />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If a plan is selected but payment not verified
  if (plan && selectedPlan) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-2">
              Complete Your Subscription
            </h1>
            <p className="text-muted-foreground mb-8">
              You're almost there! Complete payment to activate your plan
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Selected Plan Card */}
              <PlanDetailsCard plan={plan} selected={selectedPlan} />

              {/* Payment Actions */}
              <div className="flex flex-col gap-4">
                <div className="p-6 border rounded-lg border-primary bg-primary/5">
                  <Badge className="mb-3">Selected Plan</Badge>
                  <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                  <p className="text-2xl font-bold mb-4">
                    ${selectedPlan.amount}
                    <span className="text-sm font-normal text-muted-foreground">
                      /
                      {selectedPlan.paymentPlan === "monthly"
                        ? "month"
                        : "year"}
                    </span>
                  </p>
                  <Button asChild className="w-full" size="lg">
                    <Link href="/stripe-payment-execution">
                      Complete Payment
                    </Link>
                  </Button>
                </div>

                <div className="p-6 border rounded-lg">
                  <h3 className="text-xl font-semibold mb-4">Change Plan</h3>
                  <p className="text-muted-foreground mb-6">
                    Want to select a different plan?
                  </p>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      document
                        .getElementById("pricing-plans")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Browse All Plans
                  </Button>
                </div>
              </div>
            </div>

            {/* All Plans Section */}
            <div id="pricing-plans" className="mt-16">
              <h2 className="text-3xl font-bold mb-8">All Available Plans</h2>
              <Pricing />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If no plan selected, show pricing options
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-16 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Choose Your Plan</h1>
          <p className="text-xl text-muted-foreground">
            Select a plan to get started with Trounce
          </p>
        </div>
        <Pricing />
      </div>
    </div>
  );
}
