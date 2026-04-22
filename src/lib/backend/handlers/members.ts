import { NextRequest } from "next/server";
import { connectDB } from "../db";
import { Member } from "../models";
import { getBearerToken, verifyToken } from "../auth";

export async function membersHandler(
  method: string,
  path: string[],
  request: NextRequest
): Promise<Response | null> {
  if (path[0] !== "members") return null;

  await connectDB();

  const token = getBearerToken(request.headers.get("authorization"));
  if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (!verifyToken(token)) return Response.json({ error: "Invalid token" }, { status: 401 });

  // GET /members/getallmember/:workspaceId
  if (method === "GET" && path[1] === "getallmember" && path[2]) {
    const members = await Member.find({ workspaceId: path[2] }).lean();
    return Response.json(
      members.map((m) => ({
        _id: m._id,
        name: m.name,
        email: m.email,
        role: m.role,
        workspaceId: m.workspaceId,
        createdAt: m.createdAt,
      }))
    );
  }

  // POST /members/createmember
  if (method === "POST" && path[1] === "createmember") {
    const body = await request.json().catch(() => ({}));
    const { name, email, workspaceId, role } = body;
    if (!name || !email || !workspaceId) {
      return Response.json({ error: "name, email, workspaceId required" }, { status: 400 });
    }
    const member = await Member.create({
      name,
      email,
      workspaceId,
      role: role ?? "member",
    });
    return Response.json(member);
  }

  // PUT /members/updatemember/:id
  if (method === "PUT" && path[1] === "updatemember" && path[2]) {
    const body = await request.json().catch(() => ({}));
    const member = await Member.findByIdAndUpdate(
      path[2],
      {
        name: body.name,
        email: body.email,
        role: body.role,
      },
      { new: true }
    ).lean();
    if (!member) return Response.json({ error: "Not found" }, { status: 404 });
    return Response.json(member);
  }

  // DELETE /members/deletemember/:id
  if (method === "DELETE" && path[1] === "deletemember" && path[2]) {
    await Member.findByIdAndDelete(path[2]);
    return Response.json({ success: true });
  }

  return null;
}
