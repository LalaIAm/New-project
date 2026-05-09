import { generateOptions } from "@/lib/services/generation";
import { checkRateLimit, getIdempotentResponse, setIdempotentResponse } from "@/lib/services/guardrails";
import { getTrip, saveOptions } from "@/lib/services/store";
import { logEvent } from "@/lib/services/metrics";
import { NextResponse } from "next/server";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`generate:${ip}`)) {
    return NextResponse.json({ error: "rate limited" }, { status: 429 });
  }
  const idemKey = req.headers.get("idempotency-key");
  if (idemKey) {
    const cached = getIdempotentResponse(idemKey);
    if (cached) return NextResponse.json(JSON.parse(cached));
  }

  const trip = getTrip(params.id);
  if (!trip) return NextResponse.json({ error: "trip not found" }, { status: 404 });
  const start = performance.now();
  const options = await generateOptions(trip.input);
  saveOptions(params.id, options);
  logEvent("trip_generated", { tripId: params.id, durationMs: performance.now() - start });
  const payload = { tripId: params.id, options };
  if (idemKey) setIdempotentResponse(idemKey, JSON.stringify(payload));
  return NextResponse.json(payload);
}
