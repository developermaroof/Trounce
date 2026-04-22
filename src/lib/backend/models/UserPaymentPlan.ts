import mongoose from "mongoose";

const userPaymentPlanSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    paymentPlanId: { type: mongoose.Schema.Types.ObjectId, ref: "PaymentPlan", required: true },
  },
  { timestamps: true }
);

export const UserPaymentPlan =
  mongoose.models.UserPaymentPlan || mongoose.model("UserPaymentPlan", userPaymentPlanSchema);
