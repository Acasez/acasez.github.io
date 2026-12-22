// data/snapCards.ts
import rawCards from "../JSON/mhasnap.json";
import {
  SNAP_ABILITIES,
  type Ability,
  type SnapCard as SnapCardData,
} from "../types/snapCard";

function isAbility(value: string): value is Ability {
  return (SNAP_ABILITIES as readonly string[]).includes(value);
}

function parseAbilities(value: string): Ability[] {
  if (!value.trim()) return [];

  return value.split(",").map((ability) => {
    const normalizedAbility = ability.trim();
    if (!isAbility(normalizedAbility)) {
      throw new Error(`Unknown Snap ability: "${normalizedAbility}"`);
    }
    return normalizedAbility;
  });
}

export const snapCards: SnapCardData[] = rawCards.map((raw) => ({
  ...raw,
  cost: Number(raw.cost),
  power: raw.power === "-" ? "-" : Number(raw.power),
  ability: parseAbilities(raw.ability),
}));

export default snapCards;
