import { asset } from "./asset";

// Single source of truth for products and prices.
// Prices are in RM. RM19 subscriber refill confirmed by Davy (2026-12-08); other prices as approved in the brand proposal.

export type FinishId = "champagne" | "grey" | "bone";
export type ScentId = "tea" | "vetiver" | "neroli" | "oud";

export type Finish = {
  id: FinishId;
  name: string;
  swatch: string;
  stage: string;
  photo: string;
  photoAlt: string;
};

export type Scent = {
  id: ScentId;
  name: string;
  band: string;
  notes: string;
  mood: string;
};

export const FINISHES: Finish[] = [
  {
    id: "champagne",
    name: "Brushed champagne",
    swatch: "linear-gradient(135deg, #E3CDA6, #A88B5C)",
    stage: "#EFE7D8",
    photo: asset("/images/bar-champagne-visor.jpg"),
    photoAlt: "Brushed champagne Nozé Bar clipped to the sun visor of a luxury MPV",
  },
  {
    id: "grey",
    name: "Smoked grey",
    swatch: "linear-gradient(135deg, #8A8A87, #3E3E3C)",
    stage: "#E3E1DC",
    photo: asset("/images/bar-grey-night.jpg"),
    photoAlt: "Smoked grey Nozé Bar on a sedan sun visor at night, Kuala Lumpur lights behind",
  },
  {
    id: "bone",
    name: "Bone enamel",
    swatch: "linear-gradient(135deg, #FFFDF8, #D8D0C1)",
    stage: "#ECE6DB",
    photo: asset("/images/bar-bone-golden-hour.jpg"),
    photoAlt: "Bone enamel Nozé Bar on an SUV sun visor at golden hour",
  },
];

export const SCENTS: Scent[] = [
  { id: "tea", name: "White Tea & Fig", band: "#A9B59A", notes: "Bergamot, white tea, jasmine, soft musk", mood: "Clean and fresh, for the daily commute" },
  { id: "vetiver", name: "Vetiver & Leather", band: "#C9B293", notes: "Pink pepper, vetiver, iris, suede", mood: "Warm and polished, for long drives" },
  { id: "neroli", name: "Neroli & Sea Salt", band: "#8FA9B8", notes: "Neroli, sea salt, orange blossom, driftwood", mood: "Bright and airy, made for the heat" },
  { id: "oud", name: "Oud & Rose", band: "#6E4B5E", notes: "Saffron, Turkish rose, oud, amber", mood: "Rich and deep, for evenings and gifting" },
];

export const PRICES = {
  barKit: 49, // Bar + 1 cartridge
  refill: 22,
  refillSubscriber: 19,
  shippingOneOff: 5,
  firstMonthSubscriber: 9,
  dealerKitFrom: 62,
};

export const FREQUENCIES = [4, 6, 8] as const;
export type Frequency = (typeof FREQUENCIES)[number];

export const finishById = (id: FinishId) => FINISHES.find((f) => f.id === id)!;
export const scentById = (id: ScentId) => SCENTS.find((s) => s.id === id)!;

export const rm = (n: number) => `RM${n}`;
