import { NextRequest } from "next/server";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcryptjs";
import { connectDB } from "../db";
import { User, Agency, Workspace, WorkspaceUser, TempToken } from "../models";
import { signToken } from "../auth";

// The magic-link flow has two steps:
// 1) POST /tempuser/signup { email } — issue a temp token (no real email is sent in demo)
// 2) POST /tempuser/temptoken { token, password, firstName, ... } — complete signup
//    and return the "logged in" envelope the frontend expects at response.data.data.
export async function tempuserHandler(
  method: string,
  path: string[],
  request: NextRequest
): Promise<Response | null> {
  if (path[0] !== "tempuser") return null;

  await connectDB();

  // POST /tempuser/signup { email }
  if (method === "POST" && path[1] === "signup") {
    const body = await request.json().catch(() => ({}));
    const { email } = body;
    if (!email) {
      return Response.json({ error: "Email required" }, { status: 400 });
    }
    const token = uuidv4();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);
    await TempToken.create({ token, email, expiresAt });
    return Response.json({ data: { token, email, expiresAt } });
  }

  // POST /tempuser/temptoken { token, firstName, ..., password }
  if (method === "POST" && path[1] === "temptoken") {
    const body = await request.json().catch(() => ({}));
    const { token, firstName, lastName, password, agencyName, workspaceName } = body;

    // Look up the temp token (if provided). If missing/invalid, still allow signup
    // so portfolio visitors who bypass the email step can complete registration.
    const temp = token ? await TempToken.findOne({ token }).lean() : null;
    const email = (temp as { email?: string } | null)?.email || body.email;
    if (!email) {
      return Response.json({ error: "Email required" }, { status: 400 });
    }
    if (!password) {
      return Response.json({ error: "Password required" }, { status: 400 });
    }

    const existing = await User.findOne({ email });
    let user = existing;
    if (!user) {
      const hashed = await bcrypt.hash(password, 10);
      user = await User.create({
        email,
        password: hashed,
        firstName: firstName ?? "",
        lastName: lastName ?? "",
        address: body.streetAddress ?? "",
        city: body.city ?? "",
        state: body.state ?? "",
        zipcode: body.zipCode ?? "",
        country: body.country ?? "",
      });
    }
    let agency = await Agency.findOne({ userId: user._id });
    if (!agency) {
      agency = await Agency.create({
        name: agencyName || "My Agency",
        userId: user._id,
      });
    }
    let workspace = await Workspace.findOne({ agencyId: agency._id });
    if (!workspace) {
      workspace = await Workspace.create({
        name: workspaceName || "My Workspace",
        userId: user._id,
        agencyId: agency._id,
      });
      await WorkspaceUser.create({
        workspaceId: workspace._id,
        userId: user._id,
        isPrimary: true,
      });
    }

    if (temp) {
      await TempToken.updateOne({ token }, { used: true });
    }

    const jwt = signToken({ userId: String(user._id), email: user.email });
    return Response.json({
      data: {
        message: "Registered",
        token: jwt,
        userType: "Existing user",
        userID: String(user._id),
        userId: String(user._id),
        agencyId: String(agency._id),
        agencyName: agency.name,
        workspaceId: String(workspace._id),
        workspaceName: workspace.name,
        email: user.email,
        firstName: user.firstName ?? "",
        lastName: user.lastName ?? "",
        fullName: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
        isPaymentVerified: true,
        userRole: "user",
      },
    });
  }

  return null;
}
