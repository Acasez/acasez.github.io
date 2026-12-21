// data/tooltips.ts
import rawCards from "../JSON/mhasnap.json";
import type { SnapCard } from "../types/snapCard";

export const tooltips: SnapCard[] = rawCards.map((raw) => ({
  ...raw,
  cost: Number(raw.cost),
  power: Number(raw.power),
}));

export default tooltips;
