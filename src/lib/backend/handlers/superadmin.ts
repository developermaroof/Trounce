import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "../db";
import {
  User,
  UserRole,
  Agency,
  Workspace,
  WorkspaceUser,
  PaymentPlan,
  PaymentPlanDetails,
} from "../models";
import { signToken, getBearerToken, verifyToken } from "../auth";

function toUserObj(u: {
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
  createdAt?: unknown;
  __v?: number;
}) {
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

function toAgencyObj(a: { _id: unknown; name?: string; userId?: unknown; isPaymentVerified?: boolean; isActive?: boolean; createdAt?: unknown; __v?: number }) {
  return {
    _id: String(a._id),
    name: a.name ?? "",
    userId: a.userId,
    isPaymentVerified: a.isPaymentVerified ?? false,
    isActive: a.isActive ?? true,
    createdAt: a.createdAt,
    __v: a.__v ?? 0,
  };
}

function toWorkspaceObj(w: { _id: unknown; name?: string; agencyId?: unknown; userId?: unknown; isActive?: boolean; createdAt?: unknown; __v?: number }) {
  return {
    _id: String(w._id),
    name: w.name ?? "",
    userId: w.userId,
    agencyId: w.agencyId,
    isActive: w.isActive ?? true,
    createdAt: w.createdAt,
    __v: w.__v ?? 0,
  };
}

export async function superAdminHandler(
  method: string,
  path: string[],
  request: NextRequest
): Promise<Response | null> {
  if (path[0] !== "superAdmin") return null;

  await connectDB();

  // POST /superAdmin/loginAdmin
  if (method === "POST" && path[1] === "loginAdmin") {
    const body = await request.json().catch(() => ({}));
    const { email, password } = body;
    if (!email || !password) {
      return Response.json({ error: "Email and password required" }, { status: 400 });
    }
    const user = await User.findOne({ email, isSuperAdmin: true });
    if (!user) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }
    const match = await (user as { comparePassword: (c: string) => Promise<boolean> }).comparePassword(password);
    if (!match) {
      return Response.json({ error: "Invalid credentials" }, { status: 401 });
    }
    const jwt = signToken({ userId: String(user._id), email: user.email, type: "superadmin" });
    // Frontend reads response.data.userToken.token and response.data.user._id.
    return Response.json({
      user: toUserObj(user),
      userToken: { token: jwt, userId: String(user._id) },
    });
  }

  // Routes that don't require auth (superadmin panel used without Bearer for some)
  const noAuthPaths = ["getallagency", "createagency", "updateagency", "deleteagency", "updateAgencyStatus",
    "getAllworkspaceByAgencyId", "createWorkspace", "deleteWorkspace", "updateworkspace", "updateWorkspaceStatus",
    "getWorkspaceAllUsers", "workspaceUser", "updateWorkspaceUserData", "updateUserStatus", "deleteWorkspaceUser",
    "getAllSuperAdmin", "createAdmin", "updateSuperAdmin", "deleteSuperAdmin", "superAdminGetById", "superAdminLogout",
    "insertPaymentPlan", "updatePaymentPlan", "getAllPaymentPlan", "deletePaymentPlan"];
  const needsAuth = ["createAdmin"].includes(path[1] ?? "");
  let adminToken: string | null = null;
  if (needsAuth) {
    adminToken = getBearerToken(request.headers.get("authorization"));
    if (!adminToken) return Response.json({ error: "Unauthorized" }, { status: 401 });
    const payload = verifyToken(adminToken);
    if (!payload) return Response.json({ error: "Invalid token" }, { status: 401 });
  }

  // GET /superAdmin/getallagency
  if (method === "GET" && path[1] === "getallagency") {
    const agencies = await Agency.find().lean();
    return Response.json(agencies.map(toAgencyObj));
  }

  // POST /superAdmin/createagency
  if (method === "POST" && path[1] === "createagency") {
    const body = await request.json().catch(() => ({}));
    const { name, userId } = body;
    if (!name || !userId) return Response.json({ error: "name and userId required" }, { status: 400 });
    const agency = await Agency.create({ name, userId });
    return Response.json(toAgencyObj(agency));
  }

  // PUT /superAdmin/updateagency/:id
  if (method === "PUT" && path[1] === "updateagency" && path[2]) {
    const body = await request.json().catch(() => ({}));
    const agency = await Agency.findByIdAndUpdate(path[2], { name: body.name }, { new: true }).lean();
    if (!agency) return Response.json({ error: "Agency not found" }, { status: 404 });
    return Response.json(toAgencyObj(agency));
  }

  // DELETE /superAdmin/deleteagency/:id
  if (method === "DELETE" && path[1] === "deleteagency" && path[2]) {
    await Agency.findByIdAndDelete(path[2]);
    return Response.json({ message: "Deleted" });
  }

  // PUT /superAdmin/updateAgencyStatus/:id
  if (method === "PUT" && path[1] === "updateAgencyStatus" && path[2]) {
    const body = await request.json().catch(() => ({}));
    const agency = await Agency.findByIdAndUpdate(path[2], { isActive: body.isActive }, { new: true }).lean();
    if (!agency) return Response.json({ error: "Agency not found" }, { status: 404 });
    return Response.json({ success: true, message: "Updated", data: toAgencyObj(agency) });
  }

  // GET /superAdmin/getAllworkspaceByAgencyId/:agencyId
  if (method === "GET" && path[1] === "getAllworkspaceByAgencyId" && path[2]) {
    const workspaces = await Workspace.find({ agencyId: path[2] }).lean();
    return Response.json(workspaces.map(toWorkspaceObj));
  }

  // POST /superAdmin/createWorkspace
  if (method === "POST" && path[1] === "createWorkspace") {
    const body = await request.json().catch(() => ({}));
    const { name, userId, agencyId } = body;
    if (!name || !userId || !agencyId) {
      return Response.json({ error: "name, userId, agencyId required" }, { status: 400 });
    }
    const workspace = await Workspace.create({ name, userId, agencyId });
    return Response.json({ message: "Created", workspace: toWorkspaceObj(workspace) });
  }

  // DELETE /superAdmin/deleteWorkspace/:id
  if (method === "DELETE" && path[1] === "deleteWorkspace" && path[2]) {
    const workspace = await Workspace.findByIdAndDelete(path[2]).lean();
    if (!workspace) return Response.json({ error: "Not found" }, { status: 404 });
    return Response.json({ success: true, message: "Deleted", data: toWorkspaceObj(workspace) });
  }

  // PUT /superAdmin/updateworkspace/:id
  if (method === "PUT" && path[1] === "updateworkspace" && path[2]) {
    const body = await request.json().catch(() => ({}));
    const workspace = await Workspace.findByIdAndUpdate(path[2], { name: body.name }, { new: true }).lean();
    if (!workspace) return Response.json({ error: "Not found" }, { status: 404 });
    return Response.json({ success: true, message: "Updated", data: toWorkspaceObj(workspace) });
  }

  // PUT /superAdmin/updateWorkspaceStatus/:id
  if (method === "PUT" && path[1] === "updateWorkspaceStatus" && path[2]) {
    const body = await request.json().catch(() => ({}));
    const workspace = await Workspace.findByIdAndUpdate(path[2], { isActive: body.isActive }, { new: true }).lean();
    if (!workspace) return Response.json({ error: "Not found" }, { status: 404 });
    return Response.json({ success: true, message: "Updated", data: toWorkspaceObj(workspace) });
  }

  // GET /superAdmin/getWorkspaceAllUsers/:workspaceId
  if (method === "GET" && path[1] === "getWorkspaceAllUsers" && path[2]) {
    const wu = await WorkspaceUser.find({ workspaceId: path[2] }).populate("userId").lean();
    const users = wu.map((w) => {
      const u = (w as { userId?: Record<string, unknown> }).userId;
      if (!u) return null;
      return toUserObj(u as unknown as Parameters<typeof toUserObj>[0]);
    }).filter(Boolean);
    return Response.json(users);
  }

  // POST /superAdmin/workspaceUser
  if (method === "POST" && path[1] === "workspaceUser") {
    const body = await request.json().catch(() => ({}));
    const { workspaceId, firstName, lastName, email, password, address, city, state, zipCode, country, roleId, isPrimary } = body;
    if (!workspaceId || !email || !password) {
      return Response.json({ error: "workspaceId, email, password required" }, { status: 400 });
    }
    let user = await User.findOne({ email });
    if (!user) {
      const hashed = await bcrypt.hash(password, 10);
      user = await User.create({
        email,
        password: hashed,
        firstName: firstName ?? "",
        lastName: lastName ?? "",
        address: address ?? "",
        city: city ?? "",
        state: state ?? "",
        zipcode: zipCode ?? "",
        country: country ?? "",
      });
    }
    const wu = await WorkspaceUser.create({
      workspaceId,
      userId: user._id,
      isPrimary: isPrimary ?? false,
    });
    return Response.json({
      success: true,
      message: "Created",
      data: {
        user: toUserObj(user),
        workspaceUser: { _id: wu._id, workspaceId: wu.workspaceId, userId: wu.userId, isPrimary: wu.isPrimary, __v: wu.__v },
      },
    });
  }

  // PUT /superAdmin/updateWorkspaceUserData/:workspaceId
  if (method === "PUT" && path[1] === "updateWorkspaceUserData" && path[2]) {
    const body = await request.json().catch(() => ({}));
    const { userId, firstName, lastName, email, password, address, city, state, zipCode, country, roleId, isPrimary } = body;
    if (!userId) return Response.json({ error: "userId required" }, { status: 400 });
    const update: Record<string, unknown> = {
      firstName: firstName ?? "",
      lastName: lastName ?? "",
      email: email ?? "",
      address: address ?? "",
      city: city ?? "",
      state: state ?? "",
      zipcode: zipCode ?? "",
      country: country ?? "",
    };
    if (password) update.password = await bcrypt.hash(password, 10);
    await User.findByIdAndUpdate(userId, update);
    if (isPrimary !== undefined) {
      await WorkspaceUser.updateOne(
        { workspaceId: path[2], userId },
        { isPrimary }
      );
    }
    return Response.json({ success: true, message: "Updated" });
  }

  // PUT /superAdmin/updateUserStatus/:userId
  if (method === "PUT" && path[1] === "updateUserStatus" && path[2]) {
    const body = await request.json().catch(() => ({}));
    const user = await User.findByIdAndUpdate(path[2], { isActive: body.isActive }, { new: true }).lean();
    if (!user) return Response.json({ error: "User not found" }, { status: 404 });
    return Response.json({ success: true, message: "Updated", data: toUserObj(user) });
  }

  // DELETE /superAdmin/deleteWorkspaceUser/:userId
  if (method === "DELETE" && path[1] === "deleteWorkspaceUser" && path[2]) {
    const user = await User.findById(path[2]).lean();
    await WorkspaceUser.deleteMany({ userId: path[2] });
    if (!user) return Response.json({ error: "User not found" }, { status: 404 });
    return Response.json({
      message: "Deleted",
      user: toUserObj(user),
      workspaceUsersDeleted: { acknowledged: true, deletedCount: 1 },
    });
  }

  // GET /superAdmin/getAllSuperAdmin
  if (method === "GET" && path[1] === "getAllSuperAdmin") {
    const users = await User.find({ isSuperAdmin: true }).lean();
    return Response.json({ success: true, count: users.length, data: users.map(toUserObj) });
  }

  // POST /superAdmin/createAdmin (Bearer required)
  if (method === "POST" && path[1] === "createAdmin") {
    const body = await request.json().catch(() => ({}));
    const { email, firstName, lastName, password, address, city, state, zipCode, country } = body;
    if (!email || !password) return Response.json({ error: "email and password required" }, { status: 400 });
    const existing = await User.findOne({ email });
    if (existing) return Response.json({ error: "Email already exists" }, { status: 400 });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      email,
      password: hashed,
      firstName: firstName ?? "",
      lastName: lastName ?? "",
      address: address ?? "",
      city: city ?? "",
      state: state ?? "",
      zipcode: zipCode ?? "",
      country: country ?? "",
      isSuperAdmin: true,
    });
    const role = await UserRole.create({ role: "superadmin", roleType: "admin", description: "Super Admin", userId: user._id });
    return Response.json({
      message: "Created",
      createAdmin: toUserObj(user),
      userRole: { _id: role._id, createdAt: role.createdAt, role: role.role, roleType: role.roleType, description: role.description, userId: role.userId, __v: role.__v },
    });
  }

  // PUT /superAdmin/updateSuperAdmin/:id
  if (method === "PUT" && path[1] === "updateSuperAdmin" && path[2]) {
    const body = await request.json().catch(() => ({}));
    const update: Record<string, unknown> = {};
    if (body.firstName !== undefined) update.firstName = body.firstName;
    if (body.lastName !== undefined) update.lastName = body.lastName;
    if (body.email !== undefined) update.email = body.email;
    if (body.address !== undefined) update.address = body.address;
    if (body.city !== undefined) update.city = body.city;
    if (body.state !== undefined) update.state = body.state;
    if (body.zipcode !== undefined) update.zipcode = body.zipCode;
    if (body.country !== undefined) update.country = body.country;
    if (body.password) update.password = await bcrypt.hash(body.password, 10);
    const user = await User.findByIdAndUpdate(path[2], update, { new: true }).lean();
    if (!user) return Response.json({ error: "Not found" }, { status: 404 });
    return Response.json({ success: true, message: "Updated", data: toUserObj(user) });
  }

  // DELETE /superAdmin/deleteSuperAdmin/:id
  if (method === "DELETE" && path[1] === "deleteSuperAdmin" && path[2]) {
    const user = await User.findByIdAndDelete(path[2]).lean();
    if (!user) return Response.json({ error: "Not found" }, { status: 404 });
    return Response.json({ success: true, message: "Deleted", data: toUserObj(user) });
  }

  // GET /superAdmin/superAdminGetById/:userId
  if (method === "GET" && path[1] === "superAdminGetById" && path[2]) {
    const user = await User.findById(path[2]).lean();
    if (!user) return Response.json({ error: "Not found" }, { status: 404 });
    return Response.json({
      userType: "superadmin",
      message: "OK",
      result: { success: true, data: toUserObj(user) },
    });
  }

  // POST /superAdmin/superAdminLogout
  if (method === "POST" && path[1] === "superAdminLogout") {
    return Response.json({ message: "Logged out" });
  }

  // POST /superAdmin/insertPaymentPlan
  if (method === "POST" && path[1] === "insertPaymentPlan") {
    const body = await request.json().catch(() => ({}));
    const { name, monthlyPrice, annualPrice, daysLimitations, socialProfiles, AiCredits, automationRuns, products, postingCount, workspaceCount, userCount, description } = body;
    if (!name || monthlyPrice == null || annualPrice == null) {
      return Response.json({ error: "name, monthlyPrice, annualPrice required" }, { status: 400 });
    }
    const plan = await PaymentPlan.create({ name, monthlyPrice, annualPrice });
    const details = await PaymentPlanDetails.create({
      paymentPlanId: plan._id,
      socialProfiles: socialProfiles ?? 0,
      AiCredits: AiCredits ?? 0,
      automationRuns: automationRuns ?? 0,
      products: products ?? 0,
      postingCount: postingCount ?? 0,
      workspaceCount: workspaceCount ?? 0,
      userCount: userCount ?? 0,
      daysLimitations: daysLimitations ?? 30,
      description: description ?? "",
    });
    return Response.json({
      message: "Created",
      plan: { _id: plan._id, name: plan.name, monthlyPrice: plan.monthlyPrice, annualPrice: plan.annualPrice, __v: plan.__v },
      details: { _id: details._id, ...details.toObject(), __v: details.__v },
    });
  }

  // PUT /superAdmin/updatePaymentPlan/:id
  if (method === "PUT" && path[1] === "updatePaymentPlan" && path[2]) {
    const body = await request.json().catch(() => ({}));
    const plan = await PaymentPlan.findByIdAndUpdate(
      path[2],
      { name: body.name, monthlyPrice: body.monthlyPrice, annualPrice: body.annualPrice },
      { new: true }
    ).lean();
    if (!plan) return Response.json({ error: "Plan not found" }, { status: 404 });
    const details = await PaymentPlanDetails.findOneAndUpdate(
      { paymentPlanId: path[2] },
      {
        socialProfiles: body.socialProfiles,
        AiCredits: body.AiCredits,
        automationRuns: body.automationRuns,
        products: body.products,
        postingCount: body.postingCount,
        workspaceCount: body.workspaceCount,
        userCount: body.userCount,
        daysLimitations: body.daysLimitations,
        description: body.description,
      },
      { new: true }
    ).lean();
    return Response.json({
      message: "Updated",
      plan: { _id: plan._id, name: plan.name, monthlyPrice: plan.monthlyPrice, annualPrice: plan.annualPrice, __v: plan.__v },
      details: details ? { _id: details._id, ...details, __v: details.__v } : null,
    });
  }

  // GET /superAdmin/getAllPaymentPlan
  if (method === "GET" && path[1] === "getAllPaymentPlan") {
    const plans = await PaymentPlan.find().lean();
    const withDetails = await Promise.all(
      plans.map(async (p) => {
        const d = await PaymentPlanDetails.findOne({ paymentPlanId: p._id }).lean();
        return { ...p, details: d };
      })
    );
    return Response.json({ message: "OK", plans: withDetails });
  }

  // DELETE /superAdmin/deletePaymentPlan/:id
  if (method === "DELETE" && path[1] === "deletePaymentPlan" && path[2]) {
    const plan = await PaymentPlan.findByIdAndDelete(path[2]).lean();
    const details = await PaymentPlanDetails.findOneAndDelete({ paymentPlanId: path[2] }).lean();
    if (!plan) return Response.json({ error: "Plan not found" }, { status: 404 });
    return Response.json({
      message: "Deleted",
      deletedPlan: plan,
      deletedDetails: details,
    });
  }

  return null;
}
