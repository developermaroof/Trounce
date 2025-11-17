import axios from "@/lib/axios";

// Types
export interface PaymentPlanPayload {
  Name: string;
  monthlyPrice: number;
  annualPrice: number;
  postingCount: number;
  workspaceCount: number;
  userCount: number;
  Description: string;
  DaysLimitations: number;
  [key: string]: unknown;
}

export interface UserPaymentPlanPayload {
  userId: string;
  paymentPlanId: string;
}

interface StripePaymentExecutionPayload {
  agencyId: string;
  token: {
    name: string;
    email: string;
    address: string;
    country: string;
  };
  paymentMethodId: string;
  amount: number;
  paymentPlanId: string;
  paymentPlan: string;
  paymentType: string;
}

// APIs
export const insertPaymentPlan = (data: PaymentPlanPayload) =>
  axios.post("/payment-plan/InsertPaymentPlan", data);

export const getAllPaymentPlans = () =>
  axios.get("/payment-plan/GetAllPaymentDetails");

export const insertUserPaymentPlan = (data: UserPaymentPlanPayload) =>
  axios.post("/payment-plan/InsertUserPaymentPlan", data);

export const stripePaymentExecution = (data: StripePaymentExecutionPayload) =>
  axios.post("/stripe/pay", data);
