interface UnlockProps {
  name: string;
  tier?: number;
  type: string;
  unitTier?: number;
  description: string;
  tags?: string[];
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
}: UnlockProps) {
  return (
    <div className="m-2 ml-5 border-t border-sky-300">
      <div className="flex flex-col gap-1">
        <h4 className="text-2xl font-bold">{name}</h4>
        <p className="text-text-flavor text-sm mb-1">
          {tier && `Tier ${romanNumerals[tier]} - `}
          {type}
          {unitTier && `, Tier ${romanNumerals[unitTier]}`}
        </p>
        <p className="italic text-[1rem]">{description}</p>
        <div className="flex flex-row gap-2">
          {tags &&
            tags.map((tag) => (
              <span
                key={tag}
                className="bg-sky-700 text-text-light rounded-lg py-1 border-2 text-center px-2 -py-1"
              >
                {tag}
              </span>
            ))}
        </div>
      </div>
    </div>
  );
}
