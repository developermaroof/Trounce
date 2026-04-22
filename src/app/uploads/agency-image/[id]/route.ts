import { NextRequest } from "next/server";
import { connectDB } from "@/lib/backend/db";
import { AgencyImage } from "@/lib/backend/models";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (!id) {
    return new Response("Not Found", { status: 404 });
  }
  await connectDB();
  const doc = await AgencyImage.findById(id).lean();
  if (!doc || !(doc as { imageData?: Buffer }).imageData) {
    return new Response("Not Found", { status: 404 });
  }
  const buffer = (doc as { imageData: Buffer }).imageData;
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000",
    },
  });
}
