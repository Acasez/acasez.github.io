interface UnlockProps {
  name: string;
  tier?: number;
  type: string;
  unitTier?: number;
  description: string;
  tags?: string[];
  abilityLabel?: string;
  abilities?: {
    icon?: string;
    name: string;
    description: string;
  }[];
  abilityGroups?: {
    label: string;
    abilities: {
      icon?: string;
      name: string;
      description: string;
    }[];
  }[];
}

// Lookup object for numbers 1-10
const romanNumerals: Record<number, string> = {
  1: "I",
  2: "II",
  3: "III",
  4: "IV",
  5: "V",
  6: "VI",
  7: "VII",
  8: "VIII",
  9: "IX",
  10: "X",
};

export default function TomeUnlock({
  name,
  tier,
  type,
  unitTier,
  description,
  tags,
  abilityLabel = "Abilities",
  abilities,
  abilityGroups,
}: UnlockProps) {
  const groups =
    abilityGroups ??
    (abilities?.length ? [{ label: abilityLabel, abilities }] : []);

  return (
    <div className="m-2 ml-5 border-t border-sky-300">
      <div className="flex flex-col gap-1">
        <h4 className="text-2xl font-bold text-green-500">{name}</h4>
        <p className="text-text-flavor text-sm mb-1">
          {tier && `Tier ${romanNumerals[tier]} - `}
          {type}
          {unitTier && `, Tier ${romanNumerals[unitTier]}`}
        </p>
        <p className="italic text-[1rem]">{description}</p>
        {tags && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="bg-sky-700 text-text-light rounded-lg py-1 border-2 text-center px-2 -py-1"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        {groups.map((group) => (
          <div
            key={group.label}
            className="mt-1 border border-stone-300 p-1 max-w-150 rounded-lg"
          >
            <h5 className="mb-1 font-semibold ml-25">{group.label}</h5>
            <div className="flex flex-col gap-2">
              {group.abilities.map((ability) => (
                <div key={ability.name} className="flex gap-2">
                  {ability.icon && (
                    <span aria-hidden="true" className="shrink-0">
                      {ability.icon}
                    </span>
                  )}
                  <div>
                    <p className="font-semibold">- {ability.name}</p>
                    <p className="text-sm text-text-flavor">
                      {ability.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
