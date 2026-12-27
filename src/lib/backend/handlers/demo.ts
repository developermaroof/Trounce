import { NextRequest } from "next/server";
import { createHash, timingSafeEqual } from "crypto";
import bcrypt from "bcryptjs";
import { connectDB } from "../db";
import { User, UserRole } from "../models";
import { getBearerToken, signToken } from "../auth";
import {
  ensureDemoWorkspace,
  isWorkspaceEmpty,
  resetDemoData,
  seedDemoData,
} from "../demo-data";

const DEMO_SUPERADMIN_EMAIL = "superadmin@trounce.dev";
const DEMO_SUPERADMIN_PASSWORD = "superadmin1234";

// Fails closed: with no CRON_SECRET set, nobody gets in.
function isCronRequest(request: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  const token = getBearerToken(request.headers.get("authorization"));
  if (!secret || !token) return false;
  const sha = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(sha(token), sha(secret));
}

// POST /api/demo/login — idempotent: creates the demo user + agency + workspace
// on first call, then returns a ready-to-use JWT and the full "logged-in" envelope.
// An empty demo workspace is filled with sample data on the way in.
// Lets portfolio visitors enter the dashboard with zero typing.
export async function demoHandler(
  method: string,
  path: string[],
  request: NextRequest
): Promise<Response | null> {
  if (path[0] !== "demo") return null;

  // GET /api/demo/reset: called once a day by the Vercel cron in vercel.json.
  // Checked before connecting, so refused requests never reach the database.
  if (path[1] === "reset") {
    if (method !== "GET" || !isCronRequest(request)) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }
    await connectDB();
    return Response.json({ success: true, seeded: await resetDemoData() });
  }

  await connectDB();

  if (method === "POST" && path[1] === "login") {
    const { user, agency, workspace } = await ensureDemoWorkspace();
    if (await isWorkspaceEmpty(workspace._id)) {
      await seedDemoData(workspace._id, user._id);
    }

    const jwt = signToken({ userId: String(user._id), email: user.email });
    return Response.json({
      data: {
        message: "Logged in",
        token: jwt,
        userType: "Existing user",
        userID: String(user._id),
        userId: String(user._id),
        agencyId: String(agency._id),
        agencyName: agency.name,
        workspaceId: String(workspace._id),
        workspaceName: workspace.name,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        fullName: `${user.firstName} ${user.lastName}`,
        isPaymentVerified: true,
        userRole: "user",
      },
    });
  }

  // POST /api/demo/superadmin-login — idempotent seed + login for the demo
  // superadmin. Returns the same envelope the real /superAdmin/loginAdmin
  // returns (userToken.token + user._id) so /superadminlogin can consume it.
  if (method === "POST" && path[1] === "superadmin-login") {
    let user = await User.findOne({ email: DEMO_SUPERADMIN_EMAIL });
    if (!user) {
      const hashed = await bcrypt.hash(DEMO_SUPERADMIN_PASSWORD, 10);
      user = await User.create({
        email: DEMO_SUPERADMIN_EMAIL,
        password: hashed,
        firstName: "Demo",
        lastName: "Superadmin",
        isSuperAdmin: true,
      });
      await UserRole.create({
        role: "superadmin",
        roleType: "admin",
        description: "Demo Super Admin",
        userId: user._id,
      });
    } else if (!user.isSuperAdmin) {
      // If somebody logged in as a regular user with this email before, fix it.
      user.isSuperAdmin = true;
      await user.save();
    }

    const jwt = signToken({
      userId: String(user._id),
      email: user.email,
      type: "superadmin",
    });
    return Response.json({
      user: {
        _id: String(user._id),
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
      },
      userToken: { token: jwt, userId: String(user._id) },
    });
  }

  return null;
}
