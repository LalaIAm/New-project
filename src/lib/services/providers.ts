import type { InterestCategory, PoiCandidate, TripInput } from "@/lib/types";
import { cache } from "@/lib/cache";

const fallbackCategories: InterestCategory[] = ["nature", "sports", "art", "museums", "culture", "food", "music", "history"];

export async function fetchCandidatePois(trip: TripInput): Promise<{ data: PoiCandidate[]; warnings: string[] }> {
  const key = `pois:${trip.originLat}:${trip.originLng}:${trip.startDate}:${trip.endDate}`;
  const cached = await cache.get(key);
  if (cached) {
    return { data: JSON.parse(cached) as PoiCandidate[], warnings: [] };
  }

  try {
    // Stubbed provider adapter for MVP scaffold.
    const items: PoiCandidate[] = Array.from({ length: 20 }).map((_, i) => {
      const category = fallbackCategories[i % fallbackCategories.length];
      return {
        id: `poi-${i + 1}`,
        name: `${category} stop ${i + 1}`,
        category,
        lat: trip.originLat + i * 0.01,
        lng: trip.originLng + i * 0.01,
        rating: 3.8 + (i % 10) * 0.1,
        reviewCount: 50 + i * 20
      };
    });
    await cache.set(key, JSON.stringify(items), 300);
    return { data: items, warnings: [] };
  } catch {
    return {
      data: [
        {
          id: "fallback-1",
          name: "Fallback Scenic Stop",
          category: "nature",
          lat: trip.originLat,
          lng: trip.originLng,
          rating: 4.2,
          reviewCount: 20
        }
      ],
      warnings: ["Place provider unavailable. Showing partial itinerary results."]
    };
  }
}
