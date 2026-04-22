"use client";
import React from "react";
import { StripePaymentForm } from "@/components/auth/credit-card";
import { useUserAuthStore } from "@/store/use-auth-user-store";
import { PlanDetailsCard } from "@/components/auth/plan-details-card";
import UserDetailsCard from "@/components/auth/user-details-card";

function StripePaymentExecution() {
  const user = useUserAuthStore((state) => state.user);
  const plan = useUserAuthStore((state) => state.plan);
  const selectedPlan = useUserAuthStore((state) => state.selectedPlan);

  return (
    <section className="container mx-auto min-h-screen flex flex-col items-center justify-center gap-4 p-4 md:flex-row md:items-center md:justify-center">
      <div className="flex w-full max-w-md flex-col gap-4 md:w-1/2">
        {plan && selectedPlan && (
          <PlanDetailsCard plan={plan} selected={selectedPlan} />
        )}
        {user && <UserDetailsCard user={user} />}
      </div>
      <div className="w-full max-w-md md:w-1/2">
        {user?.agencyId &&
          selectedPlan?.paymentPlanId &&
          selectedPlan?.amount && (
            <StripePaymentForm
              agencyId={user.agencyId}
              paymentPlanId={selectedPlan.paymentPlanId}
              amount={selectedPlan.amount}
            />
          )}
      </div>
    </section>
  );
}

export default StripePaymentExecution;
