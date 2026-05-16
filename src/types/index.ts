export type Difficulty = "easy" | "moderate" | "hard";

export type BudgetTier = "budget" | "midrange" | "luxury";

export interface CostTier {
  budget: number;
  midrange: number;
  luxury: number;
}

export interface Destination {
  id: number;
  name: string;
  slug: string;
  region: string;
  tagline: string;
  description: string;
  highlights: string[];
  activities: string[];
  difficulty: Difficulty;
  bestMonths: number[];
  permits: string[];
  estimatedDaysMin: number;
  estimatedDaysMax: number;
  costPerDayUSD: CostTier;
  gettingThere: string;
  beforeYouGo: string[];
  commonMistakes: string[];
  gettingAround: string;
  whereToStay: {
    budget: string;
    midRange: string;
    luxury: string;
  };
  imageColor: string;
}

export interface Season {
  month: number;
  monthName: string;
  idealRegions: string[];
  notes: string;
}

export interface RegionCost {
  region: string;
  daily: CostTier;
  notes: string;
}

export interface ItineraryDay {
  day: number;
  destinationName: string;
  activity: string;
  overnight: string;
  estimatedCostUSD: number;
}

export interface Itinerary {
  destinations: Destination[];
  durationDays: number;
  budgetTier: BudgetTier;
  days: ItineraryDay[];
  totalEstimatedCostUSD: number;
}
