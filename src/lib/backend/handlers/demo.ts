import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "../db";
import { User, Agency, Workspace, WorkspaceUser } from "../models";
import { signToken } from "../auth";

const DEMO_EMAIL = "demo@trounce.dev";
const DEMO_PASSWORD = "demo1234";

// POST /api/demo/login — idempotent: creates the demo user + agency + workspace
// on first call, then returns a ready-to-use JWT and the full "logged-in" envelope.
// Lets portfolio visitors enter the dashboard with zero typing.
export async function demoHandler(
  method: string,
  path: string[],
  _request: NextRequest
): Promise<Response | null> {
  if (path[0] !== "demo") return null;

  await connectDB();

  if (method === "POST" && path[1] === "login") {
    let user = await User.findOne({ email: DEMO_EMAIL });
    if (!user) {
      const hashed = await bcrypt.hash(DEMO_PASSWORD, 10);
      user = await User.create({
        email: DEMO_EMAIL,
        password: hashed,
        firstName: "Demo",
        lastName: "User",
      });
    }
    let agency = await Agency.findOne({ userId: user._id });
    if (!agency) {
      agency = await Agency.create({
        name: "Demo Agency",
        userId: user._id,
      });
    }
    let workspace = await Workspace.findOne({ agencyId: agency._id });
    if (!workspace) {
      workspace = await Workspace.create({
        name: "Demo Workspace",
        userId: user._id,
        agencyId: agency._id,
      });
      await WorkspaceUser.create({
        workspaceId: workspace._id,
        userId: user._id,
        isPrimary: true,
      });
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

  return null;
}
