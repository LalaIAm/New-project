import { createShareToken } from "@/lib/services/store";
import { logEvent } from "@/lib/services/metrics";
import { NextResponse } from "next/server";

export async function POST(_: Request, { params }: { params: { id: string } }) {
  const token = createShareToken(params.id);
  if (!token) return NextResponse.json({ error: "trip not found" }, { status: 404 });
  const shareUrl = `/share/${token}`;
  logEvent("trip_shared", { tripId: params.id });
  return NextResponse.json({ shareUrl, token });
}
