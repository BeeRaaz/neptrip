import type { RegionCost } from "@/types";

export const regionCosts: RegionCost[] = [
  {
    region: "Kathmandu Valley",
    daily: { budget: 35, midrange: 85, luxury: 180 },
    notes: "Museums and heritage tickets add small daily extras.",
  },
  {
    region: "Pokhara",
    daily: { budget: 32, midrange: 78, luxury: 170 },
    notes: "Adventure activities like paragliding are priced separately.",
  },
  {
    region: "Chitwan",
    daily: { budget: 38, midrange: 92, luxury: 185 },
    notes: "Safari packages often bundle lodging, meals, and guides.",
  },
  {
    region: "Everest/Khumbu",
    daily: { budget: 48, midrange: 115, luxury: 240 },
    notes: "Costs rise with altitude due to porter and logistics expenses.",
  },
  {
    region: "Annapurna",
    daily: { budget: 42, midrange: 95, luxury: 190 },
    notes: "Longer circuits need permit fees and occasional transport days.",
  },
  {
    region: "Mustang",
    daily: { budget: 65, midrange: 145, luxury: 280 },
    notes: "Restricted permit fees are significant and paid in addition.",
  },
];
