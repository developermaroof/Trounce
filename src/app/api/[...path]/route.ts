import { NextRequest } from "next/server";
import { route } from "@/lib/backend/router";

type RouteParams = { path: string[] };

export async function GET(request: NextRequest, { params }: { params: Promise<RouteParams> }) {
  const { path } = await params;
  return route("GET", path, request);
}

export async function POST(request: NextRequest, { params }: { params: Promise<RouteParams> }) {
  const { path } = await params;
  return route("POST", path, request);
}

export async function PUT(request: NextRequest, { params }: { params: Promise<RouteParams> }) {
  const { path } = await params;
  return route("PUT", path, request);
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<RouteParams> }) {
  const { path } = await params;
  return route("DELETE", path, request);
}
