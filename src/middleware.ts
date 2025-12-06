import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Only apply to superadminlogin route
  if (request.nextUrl.pathname === "/superadminlogin") {
    // Get allowed IPs from environment variable
    const allowedIPs = process.env.NEXT_PUBLIC_SUPERADMIN_ALLOWED_IPS || "";

    // Debug logging for production (temporary)
    console.log("[Middleware] Raw allowedIPs from env:", allowedIPs);
    console.log("[Middleware] allowedIPs length:", allowedIPs.length);
    console.log("[Middleware] allowedIPs type:", typeof allowedIPs);

    if (!allowedIPs) {
      // If no IPs configured, redirect to regular login
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // Parse allowed IPs (comma-separated)
    // Handle potential quotes or encoding issues from Heroku
    const cleanedIPs = allowedIPs
      .replace(/^["']|["']$/g, "") // Remove surrounding quotes
      .replace(/\\,/g, ","); // Handle escaped commas
    
    const allowedIPList = cleanedIPs
      .split(",")
      .map((ip) => ip.trim())
      .filter(Boolean);

    console.log("[Middleware] Parsed allowedIPList:", allowedIPList);
    console.log("[Middleware] Number of allowed IPs:", allowedIPList.length);

    // Get user's IP from request headers (try multiple sources)
    const forwardedFor = request.headers.get("x-forwarded-for");
    const realIP = request.headers.get("x-real-ip");
    const cfConnectingIP = request.headers.get("cf-connecting-ip"); // Cloudflare

    // Debug logging
    console.log("[Middleware] Headers - x-forwarded-for:", forwardedFor);
    console.log("[Middleware] Headers - x-real-ip:", realIP);
    console.log("[Middleware] Headers - cf-connecting-ip:", cfConnectingIP);

    // Also try to get IP from the request URL hostname (for network access)
    const requestHost = request.nextUrl.hostname;

    // Extract IP from x-forwarded-for (can contain multiple IPs)
    let userIP =
      forwardedFor?.split(",")[0]?.trim() ||
      realIP?.trim() ||
      cfConnectingIP?.trim() ||
      null;

    console.log("[Middleware] Detected userIP:", userIP);

    // If no IP from headers and we're accessing via network IP, use the hostname
    // This helps when accessing via network IP like http://192.168.0.108:3000
    if (
      !userIP &&
      requestHost &&
      requestHost !== "localhost" &&
      requestHost !== "127.0.0.1"
    ) {
      // Check if hostname is a valid IP address
      const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
      if (ipRegex.test(requestHost)) {
        userIP = requestHost;
      }
    }

    // Normalize localhost addresses
    // ::1 is IPv6 localhost, 127.0.0.1 is IPv4 localhost
    if (userIP === "::1" || userIP === "127.0.0.1" || userIP === "localhost") {
      userIP = "127.0.0.1";
    }

    // In development, if we can't detect IP, allow access (for local testing)
    // In production, we should be more strict
    const isDevelopment = process.env.NODE_ENV === "development";

    // If no IP detected and we're in development, allow access
    // This helps with local development where IP headers might not be set
    if (!userIP && isDevelopment) {
      return NextResponse.next();
    }

    // In development, allow localhost access
    if (userIP === "127.0.0.1" && isDevelopment) {
      return NextResponse.next();
    }

    // If still no IP, deny access
    if (!userIP) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // In development, also check if accessing via an allowed IP hostname
    // This helps when accessing via http://192.168.0.108:3000 from the same machine
    if (isDevelopment && requestHost) {
      const hostnameMatches = allowedIPList.some((allowedIP) => {
        if (allowedIP.includes("*")) {
          const pattern = allowedIP.replace(/\./g, "\\.").replace(/\*/g, ".*");
          const regex = new RegExp(`^${pattern}$`);
          return regex.test(requestHost);
        }
        return requestHost === allowedIP;
      });

      if (hostnameMatches) {
        return NextResponse.next();
      }
    }

    // Check if user's IP is in the allowed list
    const isAllowed = allowedIPList.some((allowedIP) => {
      // Support wildcards (e.g., 192.168.0.*)
      if (allowedIP.includes("*")) {
        const pattern = allowedIP.replace(/\./g, "\\.").replace(/\*/g, ".*");
        const regex = new RegExp(`^${pattern}$`);
        const matches = regex.test(userIP);
        console.log(`[Middleware] Wildcard check: ${userIP} vs ${allowedIP} = ${matches}`);
        return matches;
      }
      const matches = userIP === allowedIP;
      console.log(`[Middleware] Exact match check: ${userIP} vs ${allowedIP} = ${matches}`);
      return matches;
    });

    console.log("[Middleware] Final isAllowed:", isAllowed);

    // If IP not allowed, redirect to regular login
    if (!isAllowed) {
      console.log("[Middleware] Access denied, redirecting to /login");
      return NextResponse.redirect(new URL("/login", request.url));
    }

    console.log("[Middleware] Access granted!");
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/superadminlogin"],
};
