// data/snapCards.ts
import rawCards from "../JSON/mhasnap.json";
import type { SnapCard as SnapCardData } from "../types/snapCard";

export const snapCards: SnapCardData[] = rawCards.map((raw) => ({
  ...raw,
  cost: Number(raw.cost),
  power: raw.power === "-" ? "-" : Number(raw.power),
}));

export default snapCards;
