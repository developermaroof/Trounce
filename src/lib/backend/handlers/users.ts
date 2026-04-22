import { NextRequest } from "next/server";
import { connectDB } from "../db";
import { User, UserRole, WorkspaceUser, Workspace, Agency } from "../models";
import { signToken, getBearerToken, verifyToken } from "../auth";
import bcrypt from "bcryptjs";

type UserDoc = {
  _id: unknown;
  email?: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
  address?: string;
  city?: string;
  state?: string;
  zipcode?: string;
  country?: string;
  isActive?: boolean;
  isBlocked?: boolean;
  failedLoginAttempts?: number;
  userRoleId?: unknown;
  isSuperAdmin?: boolean;
  createdAt?: unknown;
  __v?: number;
};

function toUserObj(u: UserDoc) {
  return {
    _id: String(u._id),
    email: u.email ?? "",
    firstName: u.firstName ?? "",
    lastName: u.lastName ?? "",
    profileImageUrl: u.profileImageUrl ?? "",
    address: u.address ?? "",
    city: u.city ?? "",
    state: u.state ?? "",
    zipcode: u.zipcode ?? "",
    country: u.country ?? "",
    isActive: u.isActive ?? true,
    isBlocked: u.isBlocked ?? false,
    failedLoginAttempts: u.failedLoginAttempts ?? 0,
    userRoleId: u.userRoleId,
    createdAt: u.createdAt,
    __v: u.__v ?? 0,
  };
}

// The frontend reads response.data.data everywhere (login-form, dashboard-guard, etc).
// This helper assembles the "logged-in" envelope with agency + primary workspace joined in.
async function loggedInEnvelope(user: UserDoc, bearerToken: string, message: string) {
  const userId = (user as { _id: unknown })._id;
  const agency = (await Agency.findOne({ userId }).lean()) as
    | { _id: unknown; name?: string }
    | null;
  let workspace: { _id: unknown; name?: string } | null = null;
  if (agency) {
    workspace = (await Workspace.findOne({ agencyId: agency._id })
      .lean()) as { _id: unknown; name?: string } | null;
  }
  if (!workspace) {
    const wu = (await WorkspaceUser.findOne({ userId })
      .populate("workspaceId")
      .lean()) as { workspaceId?: { _id: unknown; name?: string } } | null;
    if (wu?.workspaceId) workspace = wu.workspaceId;
  }

  return {
    data: {
      ...toUserObj(user),
      message,
      token: bearerToken,
      userType: "Existing user",
      userID: String(userId),
      userId: String(userId),
      agencyId: agency ? String(agency._id) : "",
      agencyName: agency?.name ?? "",
      workspaceId: workspace ? String(workspace._id) : "",
      workspaceName: workspace?.name ?? "",
      fullName: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
      isPaymentVerified: true, // demo mode: no real billing gate
      userRole: user.isSuperAdmin ? "superadmin" : "user",
    },
  };
}

export async function usersHandler(
  method: string,
  path: string[],
  request: NextRequest
): Promise<Response | null> {
  if (path[0] !== "users") return null;

  await connectDB();

  // GET /users/details-by-token
  if (method === "GET" && path[1] === "details-by-token") {
    const token = getBearerToken(request.headers.get("authorization"));
    if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const payload = verifyToken(token);
    if (!payload) return Response.json({ error: "Invalid token" }, { status: 401 });
    const user = await User.findById(payload.userId).lean();
    if (!user) return Response.json({ error: "User not found" }, { status: 404 });
    return Response.json(await loggedInEnvelope(user, token, "Token is Verified"));
  }

  // POST /users/details-by-token { token }
  if (method === "POST" && path[1] === "details-by-token") {
    const body = await request.json().catch(() => ({}));
    const token = body?.token;
    if (!token) return Response.json({ error: "Token required" }, { status: 400 });
    const payload = verifyToken(token);
    if (!payload) return Response.json({ error: "Invalid token" }, { status: 401 });
    const user = await User.findById(payload.userId).lean();
    if (!user) return Response.json({ error: "User not found" }, { status: 404 });
    return Response.json(await loggedInEnvelope(user, token, "Token is Verified"));
  }

  // POST /users/signUpEmail
  if (method === "POST" && path[1] === "signUpEmail") {
    const body = await request.json().catch(() => ({}));
    const { email, password, firstName, lastName } = body;
    if (!email || !password) {
      return Response.json({ error: "Email and password required" }, { status: 400 });
    }
    const existing = await User.findOne({ email }).lean();
    if (existing) {
      return Response.json({ error: "Email already registered" }, { status: 400 });
    }
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      email,
      password: hashed,
      firstName: firstName ?? "",
      lastName: lastName ?? "",
    });
    const jwt = signToken({ userId: String(user._id), email: user.email });
    return Response.json(await loggedInEnvelope(user, jwt, "Signed up"));
  }

  // POST /users/login
  if (method === "POST" && path[1] === "login") {
    const body = await request.json().catch(() => ({}));
    const { email, password } = body;
    if (!email || !password) {
      return Response.json({ error: "Email and password required" }, { status: 400 });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }
    const match = await (user as { comparePassword: (c: string) => Promise<boolean> }).comparePassword(password);
    if (!match) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }
    if (user.isBlocked || !user.isActive) {
      return Response.json({ error: "Account disabled" }, { status: 403 });
    }
    const jwt = signToken({ userId: String(user._id), email: user.email });
    return Response.json(await loggedInEnvelope(user, jwt, "Logged in"));
  }

  // POST /users/google-login
  if (method === "POST" && path[1] === "google-login") {
    const body = await request.json().catch(() => ({}));
    const { email, firstName, lastName } = body;
    if (!email) return Response.json({ error: "Email required" }, { status: 400 });
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        email,
        password: await bcrypt.hash(String(Math.random()), 10),
        firstName: firstName ?? "",
        lastName: lastName ?? "",
      });
    }
    const jwt = signToken({ userId: String(user._id), email: user.email });
    return Response.json(await loggedInEnvelope(user, jwt, "Logged in"));
  }

  // POST /users/facebook-login
  if (method === "POST" && path[1] === "facebook-login") {
    const body = await request.json().catch(() => ({}));
    const { email, firstName, lastName } = body;
    if (!email) return Response.json({ error: "Email required" }, { status: 400 });
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        email,
        password: await bcrypt.hash(String(Math.random()), 10),
        firstName: firstName ?? "",
        lastName: lastName ?? "",
      });
    }
    const jwt = signToken({ userId: String(user._id), email: user.email });
    return Response.json(await loggedInEnvelope(user, jwt, "Logged in"));
  }

  // PUT /users/updateUser/:userId
  if (method === "PUT" && path[1] === "updateUser" && path[2]) {
    const userId = path[2];
    const token = getBearerToken(request.headers.get("authorization"));
    if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const payload = verifyToken(token);
    if (!payload) return Response.json({ error: "Invalid token" }, { status: 401 });
    const body = await request.json().catch(() => ({}));
    const update: Record<string, unknown> = {};
    for (const key of ["firstName", "lastName", "email", "address", "city", "state", "zipcode", "country"]) {
      if (body[key] !== undefined) update[key] = body[key];
    }
    const user = await User.findByIdAndUpdate(userId, update, { new: true }).lean();
    if (!user) return Response.json({ error: "User not found" }, { status: 404 });
    return Response.json({ data: toUserObj(user) });
  }

  // PUT /users/updatePassword/:userId
  if (method === "PUT" && path[1] === "updatePassword" && path[2]) {
    const userId = path[2];
    const token = getBearerToken(request.headers.get("authorization"));
    if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const payload = verifyToken(token);
    if (!payload) return Response.json({ error: "Invalid token" }, { status: 401 });
    const body = await request.json().catch(() => ({}));
    const { password } = body;
    if (!password) return Response.json({ error: "Password required" }, { status: 400 });
    const hashed = await bcrypt.hash(password, 10);
    await User.findByIdAndUpdate(userId, { password: hashed });
    return Response.json({ data: { message: "Password updated" } });
  }

  // GET /users/getAllUserDetails
  if (method === "GET" && path[1] === "getAllUserDetails") {
    const token = getBearerToken(request.headers.get("authorization"));
    if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const users = await User.find({ isSuperAdmin: { $ne: true } }).lean();
    return Response.json({ data: users.map(toUserObj) });
  }

  // GET /users/getallworkspacebyuserid?userId=
  if (method === "GET" && path[1] === "getallworkspacebyuserid") {
    const url = new URL(request.url);
    const userId = url.searchParams.get("userId");
    if (!userId) return Response.json({ error: "userId required" }, { status: 400 });
    const token = getBearerToken(request.headers.get("authorization"));
    if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const wu = await WorkspaceUser.find({ userId }).populate("workspaceId").lean();
    const workspaces = wu
      .map((w) => (w as { workspaceId?: { _id: unknown; name?: string; agencyId?: unknown } }).workspaceId)
      .filter(Boolean);
    return Response.json({ data: workspaces });
  }

  // POST /users/logoutUser
  if (method === "POST" && path[1] === "logoutUser") {
    return Response.json({ data: { message: "Logged out" } });
  }

  return null;
}
