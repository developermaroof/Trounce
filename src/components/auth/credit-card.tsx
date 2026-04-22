"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "../ui/card";
import { UseStripePaymentExecution } from "@/services/payment-plan.service";
import { useRouter } from "next/navigation";
import AuthLoading from "@/app/(auth)/loading";
import { AlertCircle } from "lucide-react";

// Demo payment form — no real Stripe SDK, no real card processing. The server
// handler at /stripe/pay accepts any submission and returns success. This is
// intentional for the portfolio build.

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  address: z.string().min(1, "Address is required"),
  country: z.string().min(2, "Country is required"),
  cardNumber: z
    .string()
    .regex(/^[0-9 ]{12,23}$/, "Enter 12–19 digits"),
  cardExpiry: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/, "MM/YY"),
  cardCvc: z.string().regex(/^\d{3,4}$/, "3–4 digits"),
});

type FormValues = z.infer<typeof formSchema>;

interface StripePaymentFormProps {
  agencyId: string;
  amount: number;
  paymentPlanId: string;
}

export const StripePaymentForm = ({
  agencyId,
  amount,
  paymentPlanId,
}: StripePaymentFormProps) => {
  const [submitError, setSubmitError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const router = useRouter();
  const stripePaymentExecutionMutation = UseStripePaymentExecution();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      address: "",
      country: "",
      cardNumber: "4242 4242 4242 4242",
      cardExpiry: "12 / 34",
      cardCvc: "123",
    },
  });

  const onSubmit = (values: FormValues) => {
    setSubmitError("");
    setSuccessMessage("");

    const payload = {
      agencyId,
      token: {
        name: values.name,
        email: values.email,
        address: values.address,
        country: values.country,
      },
      paymentMethodId: `demo-${Date.now()}`,
      amount,
      paymentPlanId,
      paymentPlan: "Diamond",
      paymentType: "Monthly/yearly",
    };

    stripePaymentExecutionMutation.mutate(payload, {
      onSuccess: () => {
        setSuccessMessage("Payment successful (demo)");
        router.replace("/dashboard");
      },
      onError: () => {
        setSubmitError("Demo payment failed — please try again.");
      },
    });
  };

  return (
    <>
      {stripePaymentExecutionMutation.isPending ? (
        <AuthLoading />
      ) : (
        <Form {...form}>
          <Card className="shadow-xl">
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-6 p-6 rounded-xl w-full max-w-xl"
            >
              <div className="flex items-start gap-2 p-3 rounded-md border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-sm">
                <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-medium">Demo mode:</span> this form does
                  not process real payments. Any card details work — the test
                  number <code className="font-mono">4242 4242 4242 4242</code>{" "}
                  is pre-filled for you.
                </div>
              </div>

              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="john@example.com"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address</FormLabel>
                      <FormControl>
                        <Input placeholder="123 Main Street" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Country</FormLabel>
                      <FormControl>
                        <Input placeholder="US" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="mt-4 space-y-4">
                <label className="block text-sm font-medium text-foreground">
                  Card Information
                </label>
                <FormField
                  control={form.control}
                  name="cardNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          placeholder="1234 1234 1234 1234"
                          inputMode="numeric"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="cardExpiry"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input placeholder="MM / YY" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="cardCvc"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            placeholder="CVC"
                            inputMode="numeric"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {submitError && (
                <p className="text-sm text-red-500">{submitError}</p>
              )}
              {successMessage && (
                <p className="text-sm text-green-500">{successMessage}</p>
              )}

              <Button type="submit" className="w-full">
                {`Pay $${amount}.00 (demo)`}
              </Button>
            </form>
          </Card>
        </Form>
      )}
    </>
  );
};
