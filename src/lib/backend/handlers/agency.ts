import { NextRequest } from "next/server";
import { connectDB } from "../db";
import { Agency, AgencyImage, Member, Workspace, WorkspaceUser, SocialAccount } from "../models";
import { getBearerToken, verifyToken } from "../auth";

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

export async function agencyHandler(
  method: string,
  path: string[],
  request: NextRequest
): Promise<Response | null> {
  if (path[0] !== "agency") return null;

  await connectDB();

  const token = getBearerToken(request.headers.get("authorization"));
  if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const payload = verifyToken(token);
  if (!payload) return Response.json({ error: "Invalid token" }, { status: 401 });

  // GET /agency/getagency/:id
  if (method === "GET" && path[1] === "getagency" && path[2]) {
    const agency = await Agency.findById(path[2])
      .populate("userId", "firstName lastName email")
      .lean();
    if (!agency) return Response.json({ error: "Agency not found" }, { status: 404 });
    const images = await AgencyImage.find({ agencyId: agency._id }).lean();
    return Response.json({
      ...toAgencyObj(agency),
      images: images.map((img) => ({
        _id: img._id,
        agencyId: img.agencyId,
        imageUrl: img.imageUrl,
        createdAt: img.createdAt,
        updatedAt: img.updatedAt,
        __v: img.__v,
      })),
    });
  }

  // POST /agency/upload-agency-image (multipart)
  if (method === "POST" && path[1] === "upload-agency-image") {
    const formData = await request.formData().catch(() => null);
    if (!formData) return Response.json({ error: "Form data required" }, { status: 400 });
    const image = formData.get("image") as File | null;
    const agencyId = formData.get("agencyId") as string | null;
    if (!image || !agencyId) {
      return Response.json({ error: "image and agencyId required" }, { status: 400 });
    }
    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const agency = await Agency.findById(agencyId);
    if (!agency) return Response.json({ error: "Agency not found" }, { status: 404 });
    const img = await AgencyImage.create({
      agencyId: agency._id,
      imageUrl: "temp",
      imageData: buffer,
    });
    await AgencyImage.findByIdAndUpdate(img._id, { imageUrl: "agency-image/" + String(img._id) });
    const updated = await AgencyImage.findById(img._id);
    const out = updated || img;
    const imageUrl = (out as { imageUrl?: string }).imageUrl ?? "agency-image/" + String(out._id);
    return Response.json({
      image: {
        _id: out._id,
        agencyId: out.agencyId,
        imageUrl,
        createdAt: out.createdAt,
        updatedAt: out.updatedAt,
        __v: out.__v,
      },
    });
  }

  // GET /agency/getAllWorkspaceOfAgency/:agencyId
  if (method === "GET" && path[1] === "getAllWorkspaceOfAgency" && path[2]) {
    const agencyId = path[2];
    const url = new URL(request.url);
    const details = url.searchParams.get("details") === "true";
    const workspaces = await Workspace.find({ agencyId }).lean();
    if (!details) {
      return Response.json({ success: true, length: workspaces.length });
    }
    return Response.json({
      success: true,
      length: workspaces.length,
      details: workspaces.map((w) => ({
        _id: w._id,
        name: w.name,
        userId: w.userId,
        agencyId: w.agencyId,
        isActive: w.isActive,
        createdAt: w.createdAt,
        __v: w.__v,
      })),
    });
  }

  // GET /agency/getAllAgencyUserByAgencyId/:agencyId
  if (method === "GET" && path[1] === "getAllAgencyUserByAgencyId" && path[2]) {
    const agencyId = path[2];
    const workspaces = await Workspace.find({ agencyId }).lean();
    const workspaceIds = workspaces.map((w) => w._id);
    const [users, members] = await Promise.all([
      WorkspaceUser.countDocuments({ workspaceId: { $in: workspaceIds } }),
      Member.countDocuments({ workspaceId: { $in: workspaceIds } }),
    ]);
    // Invited members plus the owner, as on the Team page.
    return Response.json({ success: true, totalCount: Math.max(users, 1) + members });
  }

  // GET /agency/getAllSocailConnectedAccountsOfAgency/:agencyId
  if (method === "GET" && path[1] === "getAllSocailConnectedAccountsOfAgency" && path[2]) {
    const agencyId = path[2];
    const workspaces = await Workspace.find({ agencyId }).lean();
    const workspaceIds = workspaces.map((w) => w._id);
    const count = await SocialAccount.countDocuments({ workspaceId: { $in: workspaceIds } });
    return Response.json({ success: true, totalConnectedAccounts: count });
  }

  return null;
}
