import { z } from "zod";

const categories = ["nature", "sports", "art", "museums", "culture", "food", "music", "history"] as const;
const budget = ["low", "medium", "high"] as const;
const party = ["solo", "couple", "family", "friends"] as const;

export const tripInputSchema = z.object({
  originLat: z.number().min(-90).max(90),
  originLng: z.number().min(-180).max(180),
  startDate: z.string(),
  endDate: z.string(),
  maxDriveHours: z.number().int().min(1).max(12),
  budgetBand: z.enum(budget),
  partyType: z.enum(party),
  preferences: z.array(z.object({ category: z.enum(categories), weight: z.number().min(0).max(1) })).min(1)
});

export const editActionSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("remove"), dayIndex: z.number().int().min(0), stopIndex: z.number().int().min(0) }),
  z.object({
    type: z.literal("reorder"),
    dayIndex: z.number().int().min(0),
    fromIndex: z.number().int().min(0),
    toIndex: z.number().int().min(0)
  }),
  z.object({
    type: z.literal("replace"),
    dayIndex: z.number().int().min(0),
    stopIndex: z.number().int().min(0),
    categoryHint: z.enum(categories).optional()
  }),
  z.object({ type: z.literal("regenerate_day"), dayIndex: z.number().int().min(0) })
]);
