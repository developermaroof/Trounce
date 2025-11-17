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

import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { Card } from "../ui/card";
import { UseStripePaymentExecution } from "@/services/payment-plan.service";
import { useRouter } from "next/navigation";
import AuthLoading from "@/app/(auth)/loading";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  address: z.string().min(1, "Address is required"),
  country: z.string().min(2, "Country is required"),
});

type FormValues = z.infer<typeof formSchema>;

interface StripePaymentFormProps {
  agencyId: string;
  amount: number;
  paymentPlanId: string;
}

/* ------------------------------------------------------------------ */
/* ✔ SAFE COLOR EXTRACTOR - Filters out OKLCH, LAB, LCH, etc.         */
/* ------------------------------------------------------------------ */
const safeColor = (variable: string, fallback: string) => {
  if (typeof window === "undefined") return fallback;

  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(variable)
    .trim();

  // Stripe only accepts HEX, RGB, HSL
  if (
    value.startsWith("oklch") ||
    value.startsWith("oklab") ||
    value.startsWith("lch") ||
    value.startsWith("lab")
  ) {
    return fallback;
  }

  return value || fallback;
};

export const StripePaymentForm = ({
  agencyId,
  amount,
  paymentPlanId,
}: StripePaymentFormProps) => {
  const stripe = useStripe();
  const elements = useElements();

  const [cardError, setCardError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();
  const stripePaymentExecutionMutation = UseStripePaymentExecution();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      address: "",
      country: "",
    },
  });

  /* ------------------------------------------------------------------ */
  /* 🎯 FORM SUBMIT HANDLER                                              */
  /* ------------------------------------------------------------------ */
  const onSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    setCardError("");
    setSuccessMessage("");

    if (!stripe || !elements) {
      setCardError("Stripe is not loaded");
      setIsSubmitting(false);
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      setCardError("Card element not found");
      setIsSubmitting(false);
      return;
    }

    const { paymentMethod, error } = await stripe.createPaymentMethod({
      type: "card",
      card: cardElement,
      billing_details: {
        name: values.name,
        email: values.email,
        address: {
          line1: values.address,
          country: values.country,
        },
      },
    });

    if (error) {
      setCardError(error.message || "Card error");
      setIsSubmitting(false);
      return;
    }

    const payload = {
      agencyId,
      token: {
        ...values,
      },
      paymentMethodId: paymentMethod!.id,
      amount,
      paymentPlanId,
      paymentPlan: "Diamond",
      paymentType: "Monthly/yearly",
    };

    stripePaymentExecutionMutation.mutate(payload, {
      onSuccess: () => {
        setSuccessMessage("Payment successful!");
        setCardError("");
        router.replace("/dashboard");
      },
      onError: () => {
        setCardError("Payment failed. Try again.");
      },
    });

    setIsSubmitting(false);
  };

  /* ------------------------------------------------------------------ */
  /* 🎨 SAFE COLORS FOR STRIPE STYLING                                   */
  /* ------------------------------------------------------------------ */

  const stripeStyles = {
    base: {
      fontSize: "16px",
      color: safeColor("--foreground", "#000000"),
      iconColor: safeColor("--foreground", "#000000"),
      backgroundColor: safeColor("--card", "#ffffff"),
      "::placeholder": {
        color: safeColor("--muted-foreground", "#888888"),
      },
    },
    invalid: {
      color: "#ff4d4f",
      iconColor: "#ff4d4f",
    },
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
              {/* ---------------------------------------------------------- */}
              {/* USER FIELDS                                                */}
              {/* ---------------------------------------------------------- */}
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

              {/* ---------------------------------------------------------- */}
              {/* CARD ELEMENT                                               */}
              {/* ---------------------------------------------------------- */}
              <div className="mt-4">
                <label className="block text-sm font-medium mb-2 text-foreground">
                  Card Information
                </label>
                <div className="p-3 border border-border rounded-md bg-card">
                  <CardElement
                    options={{
                      style: stripeStyles,
                    }}
                  />
                </div>
              </div>

              {/* ---------------------------------------------------------- */}
              {/* ERRORS / STATUS                                            */}
              {/* ---------------------------------------------------------- */}
              {cardError && <p className="text-sm text-red-500">{cardError}</p>}
              {successMessage && (
                <p className="text-sm text-green-500">{successMessage}</p>
              )}

              {/* ---------------------------------------------------------- */}
              {/* SUBMIT BUTTON                                              */}
              {/* ---------------------------------------------------------- */}
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? "Processing..." : `Pay $${amount}.00`}
              </Button>
            </form>
          </Card>
        </Form>
      )}
    </>
  );
};