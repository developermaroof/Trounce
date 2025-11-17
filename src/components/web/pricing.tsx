"use client";

import { Check } from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useAllPaymentPlans } from "@/services/payment-plan.service";
import AuthLoading from "@/app/(auth)/loading";
import Link from "next/link";
import { paymentPlan } from "@/types/auth/payment-plan";
import { useUserAuthStore } from "@/store/use-auth-user-store";

const Pricing = () => {
  const [isAnnually, setIsAnnually] = useState(false);
  const { data, isLoading } = useAllPaymentPlans();

  if (isLoading) return <AuthLoading />;

  return (
    <section id="pricing" className="py-32 px-4">
      <div className="container mx-auto">
        <div className=" flex  flex-col gap-6">
          <h2 className="text-pretty text-4xl font-bold lg:text-6xl">
            Pricing
          </h2>
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <p className="text-muted-foreground max-w-3xl lg:text-xl">
              Choose a plan that suits your needs. Upgrade anytime.
            </p>
            <div className="bg-muted flex h-11 w-fit shrink-0 items-center rounded-md p-1 text-lg">
              <RadioGroup
                defaultValue="monthly"
                className="h-full grid-cols-2"
                onValueChange={(value) => {
                  setIsAnnually(value === "annually");
                }}
              >
                <div className='has-[button[data-state="checked"]]:bg-background h-full rounded-md transition-all'>
                  <RadioGroupItem
                    value="monthly"
                    id="monthly"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="monthly"
                    className="text-muted-foreground peer-data-[state=checked]:text-primary flex h-full cursor-pointer items-center justify-center px-7 font-semibold"
                  >
                    Monthly
                  </Label>
                </div>
                <div className='has-[button[data-state="checked"]]:bg-background h-full rounded-md transition-all'>
                  <RadioGroupItem
                    value="annually"
                    id="annually"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="annually"
                    className="text-muted-foreground peer-data-[state=checked]:text-primary flex h-full cursor-pointer items-center justify-center gap-1 px-7 font-semibold"
                  >
                    Yearly
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>
          <div className="flex w-full justify-between flex-wrap gap-6">
            {data?.plans?.map((plan: paymentPlan) => {
              const { name, monthlyPrice, annualPrice, details } = plan;

              const amount = isAnnually ? annualPrice : monthlyPrice;
              const paymentPlan = isAnnually ? "yearly" : "monthly";

              return (
                <div
                  key={details.paymentPlanId}
                  className="w-full  lg:flex-1 md:flex-1/3 flex flex-col rounded-lg border p-6 text-left"
                >
                  <Badge className="mb-8 block w-fit text-base px-3 py-1 font-semibold">
                    {name}
                  </Badge>
                  <span className="text-4xl font-medium">
                    ${isAnnually ? annualPrice : monthlyPrice}
                  </span>
                  <p className="text-muted-foreground">
                    {isAnnually ? "Per year" : "Per month"}
                  </p>
                  <Separator className="my-6" />
                  <div className="flex h-full flex-col justify-between gap-20">
                    <ul className="text-muted-foreground space-y-4">
                      <li className="flex items-center gap-2">
                        <Check className="size-4" />
                        <span>{details?.socialProfiles} Social Profiles</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="size-4" />
                        <span>{details?.AiCredits} AI Credits</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="size-4" />
                        <span>{details?.automationRuns} Automation Runs</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="size-4" />
                        <span>{details?.products} Products</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="size-4" />
                        <span>{details?.workspaceCount} Workspaces</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Check className="size-4" />
                        <span>{details?.userCount} Users</span>
                      </li>
                    </ul>
                    <Link href="/stripe-payment-execution">
                      <Button
                        onClick={() => {
                          useUserAuthStore.getState().setSelectedPlanInfo(
                            {
                              name,
                              monthlyPrice,
                              annualPrice,
                              details,
                            },
                            {
                              paymentPlanId: details.paymentPlanId,
                              amount,
                              paymentPlan,
                            }
                          );
                        }}
                        className="w-full cursor-pointer"
                      >
                        Get Started
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
