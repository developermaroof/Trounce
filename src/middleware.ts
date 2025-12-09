import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Note: We don't block /superadminlogin in middleware anymore
  // The page itself will check IP and show unauthorized message if needed
  // This allows us to show a user-friendly message instead of redirecting

  return NextResponse.next();
}

export const config = {
  matcher: ["/superadminlogin"],
};
