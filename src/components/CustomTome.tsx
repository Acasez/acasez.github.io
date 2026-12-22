import { useId, useState, type ReactNode } from "react";

interface TomeProps {
  name: string;
  tier: number;
  subtitle: string;
  description: string;
  tomeImageLocation: string;
  children?: ReactNode;
}

export default function CustomTome({
  name,
  tier,
  subtitle,
  description,
  tomeImageLocation,
  children,
}: TomeProps) {
  const [unlocksOpen, setUnlocksOpen] = useState(true);
  const unlocksId = useId();

  return (
    <article className="mx-40 mb-3 rounded-lg border-l-2 border-aquamarine bg-gray-100 max-w-400 block">
      <div className="flex w-full gap-2 p-2">
        <div className="max-w-60 border-amber-400 border-2 rounded-2xl">
          <img src={tomeImageLocation} alt={name} />
        </div>
        <div className="">
          <div className="flex flex-col gap-2">
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl underline font-bold text-striking">
                {name}
              </h1>
              {children && (
                <button
                  type="button"
                  aria-expanded={unlocksOpen}
                  aria-controls={unlocksId}
                  onClick={() => setUnlocksOpen((open) => !open)}
                  className="shrink-0 rounded-md border border-slate-400 bg-white px-3 py-1 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aquamarine"
                >
                  {unlocksOpen ? "Close" : "Open"} unlocks
                </button>
              )}
            </div>
            <span className="bg-sky-700 text-text-light rounded-lg py-1 border-2 max-w-30 text-lg text-center">
              Tier {tier} Tome
            </span>
            <p className="italic text-lg">{subtitle}</p>
          </div>
          <p className="tome-description">{description}</p>
        </div>
      </div>
      {children && (
        <div
          id={unlocksId}
          hidden={!unlocksOpen}
          className="ml-6 border-l-2 border-slate-300 pl-4 pb-2"
        >
          {children}
        </div>
      )}
    </article>
  );
}
