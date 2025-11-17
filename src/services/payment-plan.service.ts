import { useMutation, useQuery } from "@tanstack/react-query";
import {
  insertPaymentPlan,
  getAllPaymentPlans,
  insertUserPaymentPlan,
  stripePaymentExecution,
} from "@/routes/payment-plan.api";

// Create a payment plan
export const useInsertPaymentPlan = () =>
  useMutation({
    mutationFn: insertPaymentPlan,
  });

// Get all payment plans
export const useAllPaymentPlans = () =>
  useQuery({
    queryKey: ["allPaymentPlans"],
    queryFn: () => getAllPaymentPlans().then((res) => res.data),
  });

// Assign plan to user
export const useInsertUserPaymentPlan = () =>
  useMutation({
    mutationFn: insertUserPaymentPlan,
  });

// stripePaymentExecution;
export const UseStripePaymentExecution = () =>
  useMutation({
    mutationFn: stripePaymentExecution,
  });
