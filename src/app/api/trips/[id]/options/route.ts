import { getTrip } from "@/lib/services/store";
import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const trip = getTrip(params.id);
  if (!trip) return NextResponse.json({ error: "trip not found" }, { status: 404 });
  return NextResponse.json({ options: trip.options });
}
