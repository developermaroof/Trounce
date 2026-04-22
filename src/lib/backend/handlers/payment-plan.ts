import { NextRequest } from "next/server";
import { connectDB } from "../db";
import { PaymentPlan, PaymentPlanDetails } from "../models";

export async function paymentPlanHandler(
  method: string,
  path: string[],
  request: NextRequest
): Promise<Response | null> {
  if (path[0] !== "payment-plan") return null;

  await connectDB();

  // POST /payment-plan/InsertPaymentPlan
  if (method === "POST" && path[1] === "InsertPaymentPlan") {
    const body = await request.json().catch(() => ({}));
    const { Name, monthlyPrice, annualPrice, postingCount, workspaceCount, userCount, Description, DaysLimitations } = body;
    if (!Name || monthlyPrice == null || annualPrice == null) {
      return Response.json({ error: "Name, monthlyPrice, annualPrice required" }, { status: 400 });
    }
    const plan = await PaymentPlan.create({ name: Name, monthlyPrice, annualPrice });
    await PaymentPlanDetails.create({
      paymentPlanId: plan._id,
      postingCount: postingCount ?? 0,
      workspaceCount: workspaceCount ?? 0,
      userCount: userCount ?? 0,
      description: Description ?? "",
      daysLimitations: DaysLimitations ?? 30,
    });
    return Response.json({ plan, message: "Created" });
  }

  // GET /payment-plan/GetAllPaymentDetails
  if (method === "GET" && path[1] === "GetAllPaymentDetails") {
    const plans = await PaymentPlan.find().lean();
    const withDetails = await Promise.all(
      plans.map(async (p) => {
        const d = await PaymentPlanDetails.findOne({ paymentPlanId: p._id }).lean();
        return { ...p, details: d };
      })
    );
    return Response.json(withDetails);
  }

  // POST /payment-plan/InsertUserPaymentPlan
  if (method === "POST" && path[1] === "InsertUserPaymentPlan") {
    const body = await request.json().catch(() => ({}));
    const { userId, paymentPlanId } = body;
    if (!userId || !paymentPlanId) {
      return Response.json({ error: "userId, paymentPlanId required" }, { status: 400 });
    }
    const { UserPaymentPlan } = await import("../models");
    await UserPaymentPlan.findOneAndUpdate(
      { userId },
      { userId, paymentPlanId },
      { upsert: true }
    );
    return Response.json({ success: true });
  }

  return null;
}
