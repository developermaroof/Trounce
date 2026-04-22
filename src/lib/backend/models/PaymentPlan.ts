import mongoose from "mongoose";

const paymentPlanDetailsSchema = new mongoose.Schema(
  {
    paymentPlanId: { type: mongoose.Schema.Types.ObjectId, ref: "PaymentPlan" },
    socialProfiles: { type: Number, default: 0 },
    AiCredits: { type: Number, default: 0 },
    automationRuns: { type: Number, default: 0 },
    products: { type: Number, default: 0 },
    postingCount: { type: Number, default: 0 },
    workspaceCount: { type: Number, default: 0 },
    userCount: { type: Number, default: 0 },
    description: { type: String, default: "" },
    daysLimitations: { type: Number, default: 30 },
  },
  { timestamps: true }
);

export const PaymentPlanDetails =
  mongoose.models.PaymentPlanDetails ||
  mongoose.model("PaymentPlanDetails", paymentPlanDetailsSchema);

const paymentPlanSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    monthlyPrice: { type: Number, required: true },
    annualPrice: { type: Number, required: true },
  },
  { timestamps: true }
);

export const PaymentPlan =
  mongoose.models.PaymentPlan || mongoose.model("PaymentPlan", paymentPlanSchema);
