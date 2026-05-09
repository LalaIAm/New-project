import { describe, expect, it } from "vitest";
import { applyEdit, createTrip, saveOptions } from "@/lib/services/store";
import type { TripInput } from "@/lib/types";

const input: TripInput = {
  originLat: 41,
  originLng: -87,
  startDate: "2026-06-01",
  endDate: "2026-06-02",
  maxDriveHours: 4,
  budgetBand: "low",
  partyType: "solo",
  preferences: [{ category: "food", weight: 0.8 }]
};

describe("trip edits", () => {
  it("removes a stop", () => {
    const trip = createTrip("u1", input);
    saveOptions(trip.id, [
      {
        id: "opt1",
        optionType: "Balanced",
        totalDriveMinutes: 120,
        totalEstCost: 100,
        score: 0.9,
        days: [
          {
            dayIndex: 0,
            summaryText: "",
            stops: [
              {
                poiId: "a",
                name: "A",
                category: "food",
                arrivalTime: new Date().toISOString(),
                durationMinutes: 60,
                rationaleText: "",
                confidence: 0.8
              },
              {
                poiId: "b",
                name: "B",
                category: "food",
                arrivalTime: new Date().toISOString(),
                durationMinutes: 60,
                rationaleText: "",
                confidence: 0.8
              }
            ]
          }
        ]
      }
    ]);

    const updated = applyEdit(trip.id, "opt1", { type: "remove", dayIndex: 0, stopIndex: 0 });
    expect(updated?.days[0].stops).toHaveLength(1);
    expect(updated?.days[0].stops[0].name).toBe("B");
  });
});
