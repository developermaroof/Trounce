import { NextRequest } from "next/server";
import { connectDB } from "../db";
import { Post, PostMedia } from "../models";
import { getBearerToken, verifyToken } from "../auth";

export async function postsHandler(
  method: string,
  path: string[],
  request: NextRequest
): Promise<Response | null> {
  if (path[0] !== "posts") return null;

  await connectDB();

  const token = getBearerToken(request.headers.get("authorization"));
  if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const payload = verifyToken(token);
  if (!payload) return Response.json({ error: "Invalid token" }, { status: 401 });

  // POST /posts/posting (multipart)
  if (method === "POST" && path[1] === "posting") {
    const formData = await request.formData().catch(() => null);
    if (!formData) return Response.json({ error: "Form data required" }, { status: 400 });

    const text = formData.get("text") as string ?? "";
    const labels = formData.get("labels") as string ?? "";
    const notes = formData.get("notes") as string ?? "";
    const boostBudget = Number(formData.get("boostBudget")) || 0;
    const userId = formData.get("userId") as string ?? payload.userId;
    const workspaceId = formData.get("workspaceId") as string;
    const platformsStr = formData.get("platforms") as string;
    if (!workspaceId) return Response.json({ error: "workspaceId required" }, { status: 400 });

    let platforms: Array<{ accountId: string; platform: string }> = [];
    try {
      platforms = platformsStr ? JSON.parse(platformsStr) : [];
    } catch {
      // ignore
    }

    const postMediaIds: unknown[] = [];
    const files = formData.getAll("files") as File[];
    if (files.length > 0) {
      const mediaFiles: { url: string; type: string; mimetype: string; filename: string }[] = [];
      for (const file of files) {
        const buf = await file.arrayBuffer();
        const base64 = Buffer.from(buf).toString("base64");
        const dataUrl = `data:${file.type || "application/octet-stream"};base64,${base64}`;
        mediaFiles.push({
          url: dataUrl,
          type: file.type.startsWith("video") ? "video" : "image",
          mimetype: file.type,
          filename: file.name,
        });
      }
      const pm = await PostMedia.create({ postId: null, files: mediaFiles });
      postMediaIds.push(pm._id);
    }

    const postDate = new Date(formData.get("postDate") as string || Date.now());
    const post = await Post.create({
      planning: "scheduled",
      postDate,
      platform: platforms[0]?.platform ?? "",
      platformId: platforms[0]?.accountId ?? "",
      caption: text,
      labels,
      notes,
      boostBudget,
      workspaceId,
      userId,
      postMedia: postMediaIds,
      approvalStatus: "pending",
    });

    if (postMediaIds.length > 0) {
      await PostMedia.updateOne({ _id: postMediaIds[0] }, { postId: post._id });
    }

    const results = platforms.map((p) => ({
      platform: p.platform,
      message: "Post scheduled",
    }));
    return Response.json({ data: results });
  }

  // POST /posts/getworkspacemonthlyposts
  if (method === "POST" && path[1] === "getworkspacemonthlyposts") {
    const body = await request.json().catch(() => ({}));
    const { workspaceId, month, year } = body;
    if (!workspaceId || !month || !year) {
      return Response.json({ error: "workspaceId, month, year required" }, { status: 400 });
    }
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0, 23, 59, 59);
    const posts = await Post.find({
      workspaceId,
      postDate: { $gte: start, $lte: end },
    })
      .populate("postMedia")
      .lean();

    const withMedia = posts.map((p) => ({
      _id: p._id,
      planning: p.planning,
      postDate: p.postDate,
      platform: p.platform,
      platformId: p.platformId,
      caption: p.caption,
      labels: p.labels,
      notes: p.notes,
      boostBudget: p.boostBudget,
      workspaceId: p.workspaceId,
      postMedia: p.postMedia,
      approvalStatus: p.approvalStatus,
      createdAt: p.createdAt,
      userId: p.userId,
      media: p.postMedia,
      socialMediaAccount: null,
    }));
    return Response.json(withMedia);
  }

  return null;
}
