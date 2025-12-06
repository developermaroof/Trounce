import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // Get user's IP from request headers (try multiple sources)
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIP = request.headers.get("x-real-ip");
  const cfConnectingIP = request.headers.get("cf-connecting-ip"); // Cloudflare

  // Extract IP from x-forwarded-for (can contain multiple IPs)
  let userIP =
    forwardedFor?.split(",")[0]?.trim() ||
    realIP?.trim() ||
    cfConnectingIP?.trim() ||
    "unknown";

  // Normalize localhost addresses
  // ::1 is IPv6 localhost, 127.0.0.1 is IPv4 localhost
  if (userIP === "::1" || userIP === "127.0.0.1" || userIP === "localhost") {
    userIP = "127.0.0.1";
  }

  // Get allowed IPs from environment variable
  const allowedIPs = process.env.NEXT_PUBLIC_SUPERADMIN_ALLOWED_IPS || "";

  // Debug logging
  console.log("[check-ip API] Raw allowedIPs from env:", allowedIPs);
  console.log("[check-ip API] allowedIPs length:", allowedIPs.length);

  if (!allowedIPs) {
    return NextResponse.json({
      allowed: false,
      ip: userIP,
      message: "No allowed IPs configured",
    });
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

  console.log("[check-ip API] Parsed allowedIPList:", allowedIPList);
  console.log("[check-ip API] Number of allowed IPs:", allowedIPList.length);

  // Get request hostname for additional check in development
  const requestHost = request.headers.get("host")?.split(":")[0] || null;
  const isDevelopment = process.env.NODE_ENV === "development";

  // In development, allow localhost access
  if (userIP === "127.0.0.1" && isDevelopment) {
    return NextResponse.json({
      allowed: true,
      ip: userIP,
      message: "Localhost access allowed in development",
    });
  }

  // In development, also check if accessing via an allowed IP hostname
  // This helps when accessing via http://192.168.0.108:3000 from the same machine
  let hostnameMatches = false;
  if (isDevelopment && requestHost) {
    hostnameMatches = allowedIPList.some((allowedIP) => {
      if (allowedIP.includes("*")) {
        const pattern = allowedIP.replace(/\./g, "\\.").replace(/\*/g, ".*");
        const regex = new RegExp(`^${pattern}$`);
        return regex.test(requestHost);
      }
      return requestHost === allowedIP;
    });
  }

  // Check if user's IP is in the allowed list
  const isAllowed = allowedIPList.some((allowedIP) => {
    // Support wildcards (e.g., 192.168.0.*)
    if (allowedIP.includes("*")) {
      const pattern = allowedIP.replace(/\./g, "\\.").replace(/\*/g, ".*");
      const regex = new RegExp(`^${pattern}$`);
      return regex.test(userIP);
    }
    return userIP === allowedIP;
  });

  // In development, allow if hostname matches even if IP doesn't
  const finalAllowed = isAllowed || (isDevelopment && hostnameMatches);

  return NextResponse.json({
    allowed: finalAllowed,
    ip: userIP,
  });
}
