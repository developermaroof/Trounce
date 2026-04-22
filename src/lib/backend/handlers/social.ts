import { NextRequest } from "next/server";
import { connectDB } from "../db";
import { SocialAccount } from "../models";

// Portfolio-demo OAuth handlers.
//
// There's no real Facebook/Twitter/LinkedIn app behind this build, so instead
// of sending users on an OAuth round-trip that would 404 on the provider's
// side, each "login" call:
//   1) resolves a target workspace from the request (body param, query param,
//      or, failing that, the most recent SocialAccount's workspace)
//   2) creates a mock SocialAccount for that platform
//   3) returns a same-origin "authorize URL" of /accounts?success=X_connected
//
// The dashboard's accounts-sheet already redirects to that URL and reads the
// success flag — the UI behaves exactly as if a real OAuth flow had completed.

const DEMO_USERNAMES: Record<string, string> = {
  facebook: "Acme Studio FB",
  twitter: "@acmestudio",
  linkedin: "Acme Studio",
};

async function resolveWorkspaceId(
  body: Record<string, unknown>,
  url: URL
): Promise<string | undefined> {
  const fromBody = (body.workspaceId as string | undefined) ?? undefined;
  if (fromBody) return fromBody;
  const fromQuery = url.searchParams.get("workspaceId") ?? undefined;
  if (fromQuery) return fromQuery;
  const latest = (await SocialAccount.findOne().sort({ createdAt: -1 }).lean()) as
    | { workspaceId?: unknown }
    | null;
  return latest?.workspaceId ? String(latest.workspaceId) : undefined;
}

async function createDemoAccount(platform: string, workspaceId: string | undefined) {
  if (!workspaceId) return null;
  return SocialAccount.create({
    workspaceId,
    platform,
    accountId: `demo-${platform}-${Date.now()}`,
    username: DEMO_USERNAMES[platform] ?? `demo_${platform}`,
  });
}

export async function socialHandler(
  method: string,
  path: string[],
  request: NextRequest
): Promise<Response | null> {
  const platform = path[0];
  if (!["facebook", "twitter", "linkedin"].includes(platform)) return null;

  await connectDB();
  const url = new URL(request.url);

  // ── Facebook ──────────────────────────────────────────────────────────
  if (platform === "facebook" && path[1] === "login") {
    // Frontend issues GET /facebook/login and reads the response body as a
    // plain string URL. We return a same-origin redirect that lands on the
    // callback, which does the actual account creation.
    const redirect = "/accounts?success=facebook_connected";
    return new Response(JSON.stringify(redirect), {
      headers: { "Content-Type": "text/plain" },
    });
  }
  if (platform === "facebook" && path[1] === "callback") {
    const workspaceId = await resolveWorkspaceId({}, url);
    const account = await createDemoAccount("facebook", workspaceId);
    return Response.json({
      success: true,
      account: account
        ? { _id: account._id, platform: account.platform, username: account.username }
        : null,
    });
  }
  if (platform === "facebook" && method === "POST" && path[1] === "post") {
    return Response.json({ success: true, message: "Post created (demo)" });
  }

  // ── Twitter ───────────────────────────────────────────────────────────
  if (platform === "twitter" && path[1] === "login") {
    // Frontend expects { authorizeUrl }. Immediately create a demo account
    // so that by the time the user lands on /accounts?success=... it's there.
    const body = method === "POST"
      ? await request.json().catch(() => ({}))
      : {};
    const workspaceId = await resolveWorkspaceId(body, url);
    await createDemoAccount("twitter", workspaceId);
    return Response.json({ authorizeUrl: "/accounts?success=twitter_connected" });
  }
  if (platform === "twitter" && method === "POST" && path[1] === "callback") {
    const body = await request.json().catch(() => ({}));
    const workspaceId = await resolveWorkspaceId(body, url);
    const account = await createDemoAccount("twitter", workspaceId);
    return Response.json({
      success: true,
      account: account
        ? { _id: account._id, platform: account.platform, username: account.username }
        : null,
    });
  }

  // ── LinkedIn ──────────────────────────────────────────────────────────
  if (platform === "linkedin" && method === "POST" && path[1] === "login") {
    const body = await request.json().catch(() => ({}));
    const workspaceId = await resolveWorkspaceId(body, url);
    await createDemoAccount("linkedin", workspaceId);
    return Response.json({ authURL: "/accounts?success=linkedin_connected" });
  }
  if (platform === "linkedin" && method === "POST" && path[1] === "callback") {
    const body = await request.json().catch(() => ({}));
    const workspaceId = await resolveWorkspaceId(body, url);
    const account = await createDemoAccount("linkedin", workspaceId);
    return Response.json({
      success: true,
      account: account
        ? { _id: account._id, platform: account.platform, username: account.username }
        : null,
    });
  }

  return null;
}
