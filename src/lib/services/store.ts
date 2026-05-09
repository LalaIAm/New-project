import type { EditAction, ItineraryOptionDto, TripInput } from "@/lib/types";

interface TripRecord {
  id: string;
  userId: string;
  input: TripInput;
  options: ItineraryOptionDto[];
  selectedOptionId?: string;
  shareToken?: string;
}

const trips = new Map<string, TripRecord>();

export function createTrip(userId: string, input: TripInput): TripRecord {
  const id = crypto.randomUUID();
  const record: TripRecord = { id, userId, input, options: [] };
  trips.set(id, record);
  return record;
}

export function getTrip(id: string): TripRecord | undefined {
  return trips.get(id);
}

export function saveOptions(tripId: string, options: ItineraryOptionDto[]): void {
  const record = trips.get(tripId);
  if (!record) return;
  record.options = options;
}

export function applyEdit(tripId: string, optionId: string, action: EditAction): ItineraryOptionDto | null {
  const record = trips.get(tripId);
  if (!record) return null;
  const option = record.options.find((o) => o.id === optionId);
  if (!option) return null;
  const day = option.days.find((d) => d.dayIndex === action.dayIndex);
  if (!day) return null;

  if (action.type === "remove") day.stops.splice(action.stopIndex, 1);
  if (action.type === "reorder") {
    const [moved] = day.stops.splice(action.fromIndex, 1);
    if (moved) day.stops.splice(action.toIndex, 0, moved);
  }
  if (action.type === "replace") {
    const old = day.stops[action.stopIndex];
    if (old) {
      day.stops[action.stopIndex] = {
        ...old,
        poiId: `${old.poiId}-new`,
        name: action.categoryHint ? `${action.categoryHint} alternative` : "alternative stop",
        rationaleText: "Replaced with a nearby option that better fits your preferences."
      };
    }
  }
  if (action.type === "regenerate_day") {
    day.summaryText = "Regenerated day optimized for your selected preferences.";
  }

  return option;
}

export function createShareToken(tripId: string): string | null {
  const record = trips.get(tripId);
  if (!record) return null;
  const token = crypto.randomUUID();
  record.shareToken = token;
  return token;
}

export function getTripByToken(token: string): TripRecord | undefined {
  return [...trips.values()].find((t) => t.shareToken === token);
}
