import { editActionSchema } from "@/lib/schemas";
import { applyEdit, getTrip } from "@/lib/services/store";
import { logEvent } from "@/lib/services/metrics";
import { NextResponse } from "next/server";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const body = await req.json();
  const parsed = editActionSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const trip = getTrip(params.id);
  if (!trip) return NextResponse.json({ error: "trip not found" }, { status: 404 });
  const optionId = req.headers.get("x-option-id") || trip.options[0]?.id;
  if (!optionId) return NextResponse.json({ error: "no option to edit" }, { status: 400 });

  const option = applyEdit(params.id, optionId, parsed.data);
  if (!option) return NextResponse.json({ error: "edit failed" }, { status: 400 });

  logEvent("trip_edited", { tripId: params.id, actionType: parsed.data.type });
  return NextResponse.json({ option });
}
