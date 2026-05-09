import { tripInputSchema } from "@/lib/schemas";
import { createTrip } from "@/lib/services/store";
import { logEvent } from "@/lib/services/metrics";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = tripInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const trip = createTrip("demo-user", parsed.data);
  logEvent("trip_created", { tripId: trip.id });
  return NextResponse.json({ tripId: trip.id });
}
