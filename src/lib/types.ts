export type InterestCategory =
  | "nature"
  | "sports"
  | "art"
  | "museums"
  | "culture"
  | "food"
  | "music"
  | "history";

export type OptionType = "Balanced" | "Adventure-heavy" | "Culture-heavy";

export type BudgetBand = "low" | "medium" | "high";
export type PartyType = "solo" | "couple" | "family" | "friends";

export interface TripInput {
  originLat: number;
  originLng: number;
  startDate: string;
  endDate: string;
  maxDriveHours: number;
  budgetBand: BudgetBand;
  partyType: PartyType;
  preferences: Array<{ category: InterestCategory; weight: number }>;
}

export interface PoiCandidate {
  id: string;
  name: string;
  category: InterestCategory;
  lat: number;
  lng: number;
  rating: number;
  reviewCount: number;
  openingHours?: string[];
}

export interface RankedPoi extends PoiCandidate {
  score: number;
  confidence: number;
}

export interface ItineraryStopDto {
  poiId: string;
  name: string;
  category: InterestCategory;
  arrivalTime: string;
  durationMinutes: number;
  rationaleText: string;
  confidence: number;
}

export interface ItineraryDayDto {
  dayIndex: number;
  summaryText: string;
  stops: ItineraryStopDto[];
}

export interface ItineraryOptionDto {
  id: string;
  optionType: OptionType;
  totalDriveMinutes: number;
  totalEstCost: number;
  score: number;
  days: ItineraryDayDto[];
  warnings?: string[];
}

export type EditAction =
  | { type: "remove"; dayIndex: number; stopIndex: number }
  | { type: "reorder"; dayIndex: number; fromIndex: number; toIndex: number }
  | { type: "replace"; dayIndex: number; stopIndex: number; categoryHint?: InterestCategory }
  | { type: "regenerate_day"; dayIndex: number };
