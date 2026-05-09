import type { PoiCandidate, RankedPoi, TripInput } from "@/lib/types";

function preferenceWeight(trip: TripInput, category: string): number {
  return trip.preferences.find((p) => p.category === category)?.weight ?? 0.1;
}

export function scorePoi(trip: TripInput, poi: PoiCandidate): RankedPoi {
  const interestMatch = preferenceWeight(trip, poi.category);
  const novelty = 0.6;
  const quality = Math.min(1, poi.rating / 5) * 0.7 + Math.min(1, poi.reviewCount / 1000) * 0.3;
  const feasibility = 0.8;
  const diversityBonus = 0.4;

  const score = interestMatch * 0.35 + novelty * 0.2 + quality * 0.2 + feasibility * 0.2 + diversityBonus * 0.05;

  return { ...poi, score, confidence: Math.min(1, score + 0.1) };
}

export function rankPois(trip: TripInput, candidates: PoiCandidate[]): RankedPoi[] {
  return candidates.map((c) => scorePoi(trip, c)).sort((a, b) => b.score - a.score);
}
