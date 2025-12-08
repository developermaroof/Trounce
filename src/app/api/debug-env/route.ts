import { NextRequest, NextResponse } from "next/server";

/**
 * Debug endpoint to check environment variable configuration
 * This helps diagnose issues with comma-separated IPs on Heroku
 * 
 * Access: GET /api/debug-env
 */
export async function GET(request: NextRequest) {
  // Get the raw environment variable
  const rawEnvValue = process.env.NEXT_PUBLIC_SUPERADMIN_ALLOWED_IPS || "";

  // Parse it
  const cleanedIPs = rawEnvValue
    .replace(/^["']|["']$/g, "") // Remove surrounding quotes
    .replace(/\\,/g, ","); // Handle escaped commas
  
  const parsedArray = cleanedIPs
    .split(",")
    .map((ip) => ip.trim())
    .filter(Boolean);

  // Get user's IP
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIP = request.headers.get("x-real-ip");
  const cfConnectingIP = request.headers.get("cf-connecting-ip");
  
  let userIP =
    forwardedFor?.split(",")[0]?.trim() ||
    realIP?.trim() ||
    cfConnectingIP?.trim() ||
    "unknown";

  // Normalize localhost
  if (userIP === "::1" || userIP === "127.0.0.1" || userIP === "localhost") {
    userIP = "127.0.0.1";
  }

  return NextResponse.json({
    environment: process.env.NODE_ENV,
    yourCurrentIP: userIP,
    envVariable: {
      name: "NEXT_PUBLIC_SUPERADMIN_ALLOWED_IPS",
      rawValue: rawEnvValue,
      rawLength: rawEnvValue.length,
      rawType: typeof rawEnvValue,
      hasQuotes: /^["'].*["']$/.test(rawEnvValue),
      hasCommas: rawEnvValue.includes(","),
      cleanedValue: cleanedIPs,
      parsedArray: parsedArray,
      parsedCount: parsedArray.length,
    },
    headers: {
      "x-forwarded-for": forwardedFor,
      "x-real-ip": realIP,
      "cf-connecting-ip": cfConnectingIP,
      host: request.headers.get("host"),
    },
    matchResults: parsedArray.map((allowedIP) => {
      let matches = false;
      if (allowedIP.includes("*")) {
        const pattern = allowedIP.replace(/\./g, "\\.").replace(/\*/g, ".*");
        const regex = new RegExp(`^${pattern}$`);
        matches = regex.test(userIP);
      } else {
        matches = userIP === allowedIP;
      }
      return {
        allowedIP,
        matches,
        matchType: allowedIP.includes("*") ? "wildcard" : "exact",
      };
    }),
  });
}


