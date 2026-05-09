import { rankPois } from "@/lib/services/ranking";
import { fetchCandidatePois } from "@/lib/services/providers";
import type { ItineraryDayDto, ItineraryOptionDto, OptionType, RankedPoi, TripInput } from "@/lib/types";

const optionTypes: OptionType[] = ["Balanced", "Adventure-heavy", "Culture-heavy"];

function buildDays(trip: TripInput, ranked: RankedPoi[]): ItineraryDayDto[] {
  const totalDays = Math.max(
    1,
    Math.ceil((new Date(trip.endDate).getTime() - new Date(trip.startDate).getTime()) / (1000 * 60 * 60 * 24))
  );
  const days: ItineraryDayDto[] = [];
  let cursor = 0;

  for (let day = 0; day < totalDays; day += 1) {
    const dayStops = ranked.slice(cursor, cursor + 3).map((poi, idx) => ({
      poiId: poi.id,
      name: poi.name,
      category: poi.category,
      arrivalTime: new Date(Date.now() + idx * 60 * 60 * 1000).toISOString(),
      durationMinutes: 90,
      rationaleText: `Recommended because it matches your ${poi.category} interest.`,
      confidence: poi.confidence
    }));
    cursor += 3;
    days.push({ dayIndex: day, summaryText: "Balanced day with discoverable local highlights.", stops: dayStops });
  }
  return days;
}

export async function generateOptions(trip: TripInput): Promise<ItineraryOptionDto[]> {
  const { data, warnings } = await fetchCandidatePois(trip);
  const ranked = rankPois(trip, data);
  const baseDays = buildDays(trip, ranked);

  return optionTypes.map((optionType, i) => ({
    id: crypto.randomUUID(),
    optionType,
    totalDriveMinutes: 180 + i * 30,
    totalEstCost: trip.budgetBand === "low" ? 250 : trip.budgetBand === "medium" ? 500 : 900,
    score: Math.max(0.5, 0.9 - i * 0.1),
    days: baseDays,
    warnings
  }));
}
