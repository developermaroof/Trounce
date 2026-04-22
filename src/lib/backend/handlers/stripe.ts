import { NextRequest } from "next/server";
import { connectDB } from "../db";

// Stripe pay - placeholder for demo. In production you would use Stripe SDK.
export async function stripeHandler(
  method: string,
  path: string[],
  request: NextRequest
): Promise<Response | null> {
  if (path[0] !== "stripe") return null;

  await connectDB();

  // POST /stripe/pay
  if (method === "POST" && path[1] === "pay") {
    const body = await request.json().catch(() => ({}));
    const { agencyId, amount, paymentPlanId } = body;
    if (!agencyId) {
      return Response.json({ error: "agencyId required" }, { status: 400 });
    }
    // Demo: accept payment without real Stripe. For production add Stripe SDK and use paymentMethodId.
    return Response.json({
      success: true,
      message: "Payment successful (demo)",
      clientSecret: null,
    });
  }

  return null;
}
