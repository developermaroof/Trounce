import { NextRequest } from "next/server";
import { connectDB } from "../db";
import { Member, Workspace, WorkspaceUser, SocialAccount } from "../models";
import { getBearerToken, verifyToken } from "../auth";

function toWorkspaceObj(w: { _id: unknown; name?: string; agencyId?: unknown; userId?: unknown; createdAt?: unknown; updatedAt?: unknown; __v?: number }) {
  return {
    _id: String(w._id),
    name: w.name ?? "",
    agencyId: w.agencyId,
    userId: w.userId,
    createdAt: w.createdAt,
    updatedAt: w.updatedAt,
    __v: w.__v ?? 0,
  };
}

export async function workspaceHandler(
  method: string,
  path: string[],
  request: NextRequest
): Promise<Response | null> {
  if (path[0] !== "workspace") return null;

  await connectDB();

  // Routes that require auth
  const authRoutes = ["create", "getall", "getbyid", "update", "delete", "getworkspaceaccounts", "deleteworkspaceaccount", "getAllWorkspacesUser", "getAllConnectedAccountOfWorkspace"];
  const needsAuth = authRoutes.includes(path[1] ?? "");
  let payload: { userId: string } | null = null;
  if (needsAuth) {
    const token = getBearerToken(request.headers.get("authorization"));
    if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
    payload = verifyToken(token);
    if (!payload) return Response.json({ error: "Invalid token" }, { status: 401 });
  }

  // POST /workspace/create
  if (method === "POST" && path[1] === "create") {
    const body = await request.json().catch(() => ({}));
    const { name, agencyId } = body;
    if (!name || !agencyId) {
      return Response.json({ error: "name and agencyId required" }, { status: 400 });
    }
    const workspace = await Workspace.create({
      name,
      agencyId,
      userId: payload!.userId,
    });
    return Response.json({ success: true, data: toWorkspaceObj(workspace) });
  }

  // GET /workspace/getall
  if (method === "GET" && path[1] === "getall") {
    const workspaces = await Workspace.find({ userId: payload!.userId }).lean();
    return Response.json({ success: true, data: workspaces.map(toWorkspaceObj) });
  }

  // GET /workspace/getbyid/:id
  if (method === "GET" && path[1] === "getbyid" && path[2]) {
    const workspace = await Workspace.findById(path[2]).lean();
    if (!workspace) return Response.json({ error: "Workspace not found" }, { status: 404 });
    return Response.json({ success: true, data: toWorkspaceObj(workspace) });
  }

  // PUT /workspace/update/:id
  if (method === "PUT" && path[1] === "update" && path[2]) {
    const body = await request.json().catch(() => ({}));
    const workspace = await Workspace.findByIdAndUpdate(path[2], { name: body.name }, { new: true }).lean();
    if (!workspace) return Response.json({ error: "Workspace not found" }, { status: 404 });
    return Response.json({ success: true, data: toWorkspaceObj(workspace) });
  }

  // DELETE /workspace/delete/:id
  if (method === "DELETE" && path[1] === "delete" && path[2]) {
    await Workspace.findByIdAndDelete(path[2]);
    return Response.json({ success: true, message: "Deleted" });
  }

  // GET /workspace/getworkspaceaccounts/:workspaceId
  if (method === "GET" && path[1] === "getworkspaceaccounts" && path[2]) {
    const accounts = await SocialAccount.find({ workspaceId: path[2] }).lean();
    return Response.json({
      success: true,
      data: accounts.map((a) => ({
        id: String(a._id),
        name: a.username,
        platform: a.platform,
        username: a.username,
        accountId: a.accountId,
      })),
    });
  }

  // POST /workspace/deleteworkspaceaccount
  if (method === "POST" && path[1] === "deleteworkspaceaccount") {
    const body = await request.json().catch(() => ({}));
    const { id, platform } = body;
    if (id) await SocialAccount.findByIdAndDelete(id);
    return Response.json({ success: true });
  }

  // GET /workspace/getAllWorkspacesUser/:workspaceId
  if (method === "GET" && path[1] === "getAllWorkspacesUser" && path[2]) {
    const [users, members] = await Promise.all([
      WorkspaceUser.countDocuments({ workspaceId: path[2] }),
      Member.countDocuments({ workspaceId: path[2] }),
    ]);
    // Invited members plus the owner, as on the Team page.
    return Response.json({ length: Math.max(users, 1) + members });
  }

  // GET /workspace/getAllConnectedAccountOfWorkspace/:workspaceId
  if (method === "GET" && path[1] === "getAllConnectedAccountOfWorkspace" && path[2]) {
    const accounts = await SocialAccount.find({ workspaceId: path[2] }).lean();
    const counts = { twitter: 0, linkedin: 0, facebook: 0, instagram: 0 };
    accounts.forEach((a) => {
      const p = (a.platform ?? "").toLowerCase();
      if (p in counts) (counts as Record<string, number>)[p] += 1;
    });
    return Response.json({ success: true, counts });
  }

  return null;
}
