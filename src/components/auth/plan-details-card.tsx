"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { PlanData, SelectedPlanData } from "@/store/use-auth-user-store";

export function PlanDetailsCard({
  plan,
  selected,
}: {
  plan: PlanData;
  selected: SelectedPlanData;
}) {
  return (
    <Card className="w-full mx-auto shadow-xl rounded-2xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold">
          Current Plan: {plan.name}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 text-muted-foreground">
        <div className="text-2xl font-semibold text-foreground">
          ${selected.amount}/{selected.paymentPlan === "monthly" ? "mo" : "yr"}
        </div>

        <div>
          <span className="font-medium text-foreground">Billing Cycle: </span>
          <Badge variant="outline" className="capitalize">
            {selected.paymentPlan}
          </Badge>
        </div>

        <ul className="mt-4 space-y-1 text-sm list-disc pl-5">
          <li>
            <strong>{plan.details.userCount}</strong> Users
          </li>
          <li>
            <strong>{plan.details.workspaceCount}</strong> Workspaces
          </li>
          <li>
            <strong>{plan.details.products}</strong> Products
          </li>
          <li>
            <strong>{plan.details.socialProfiles}</strong> Social Profiles
          </li>
          <li>
            <strong>{plan.details.automationRuns}</strong> Automation Runs
          </li>
          <li>
            <strong>{plan.details.AiCredits}</strong> AI Credits
          </li>
        </ul>
      </CardContent>

      <CardFooter className="text-xs text-muted-foreground">
        Plan active. You can upgrade or cancel anytime.
      </CardFooter>
    </Card>
  );
}
