import { describe, expect, it } from "vitest";
import { scorePoi } from "@/lib/services/ranking";
import type { TripInput } from "@/lib/types";

const trip: TripInput = {
  originLat: 41.87,
  originLng: -87.62,
  startDate: "2026-06-01",
  endDate: "2026-06-03",
  maxDriveHours: 4,
  budgetBand: "medium",
  partyType: "couple",
  preferences: [
    { category: "nature", weight: 0.9 },
    { category: "museums", weight: 0.2 }
  ]
};

describe("scorePoi", () => {
  it("prefers categories with higher user weight", () => {
    const nature = scorePoi(trip, {
      id: "1",
      name: "Forest Walk",
      category: "nature",
      lat: 0,
      lng: 0,
      rating: 4.8,
      reviewCount: 300
    });
    const museum = scorePoi(trip, {
      id: "2",
      name: "History Museum",
      category: "museums",
      lat: 0,
      lng: 0,
      rating: 4.8,
      reviewCount: 300
    });
    expect(nature.score).toBeGreaterThan(museum.score);
  });
});
