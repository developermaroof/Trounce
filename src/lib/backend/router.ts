import { NextRequest } from "next/server";
import { usersHandler } from "./handlers/users";
import { tempuserHandler } from "./handlers/tempuser";
import { agencyHandler } from "./handlers/agency";
import { workspaceHandler } from "./handlers/workspace";
import { superAdminHandler } from "./handlers/superadmin";
import { membersHandler } from "./handlers/members";
import { postsHandler } from "./handlers/posts";
import { paymentPlanHandler } from "./handlers/payment-plan";
import { stripeHandler } from "./handlers/stripe";
import { socialHandler } from "./handlers/social";
import { demoHandler } from "./handlers/demo";
import { aiHandler } from "./handlers/ai";

const handlers = [
  demoHandler,
  aiHandler,
  usersHandler,
  tempuserHandler,
  agencyHandler,
  workspaceHandler,
  superAdminHandler,
  membersHandler,
  postsHandler,
  paymentPlanHandler,
  stripeHandler,
  socialHandler,
];

export async function route(
  method: string,
  pathSegments: string[],
  request: NextRequest
): Promise<Response> {
  for (const handler of handlers) {
    const res = await handler(method, pathSegments, request);
    if (res !== null) return res;
  }
  return new Response(
    JSON.stringify({ error: "Not Found", path: pathSegments.join("/") }),
    { status: 404, headers: { "Content-Type": "application/json" } }
  );
}
