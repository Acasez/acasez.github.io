export type SnapCard = {
  name: string;
  cost: number;
  power: number | "-";
  effect: string;
  connectedCard: string;
  ability: Ability[];
};

export const SNAP_ABILITIES = [
  "Activate",
  "Destroy",
  "Discard",
  "End of Turn",
  "Move",
  "Objective",
  "On Reveal",
  "Ongoing",
] as const;

export type Ability = (typeof SNAP_ABILITIES)[number];
