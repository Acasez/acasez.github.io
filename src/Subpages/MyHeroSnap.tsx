import { useMemo, useState } from "react";
import FilterButton from "../components/FilterButton";
import MarkdownSection from "../components/MarkdownSection";
import ProjectLinks from "../components/ProjectLinks";
import Section from "../components/Section";
import SnapCard from "../components/SnapCard";
import snapCards from "../data/snapCards";
import TitleSection from "../components/TitleSection";
import SnapText from "../markdown/MyHeroSnap.md?raw";
import { SNAP_ABILITIES, type Ability } from "../types/snapCard";
import { parseMarkdownByHeaders } from "../utils/parseMarkdown";

const MarkdownText = parseMarkdownByHeaders(SnapText);

type SortBy = "name" | "cost" | "power";
type SortDirection = "asc" | "desc";

const costs = Array.from(new Set(snapCards.map((card) => card.cost))).sort(
  (a, b) => a - b,
);
const powers = Array.from(new Set(snapCards.map((card) => card.power))).sort(
  (a, b) => {
    if (a === "-") return 1;
    if (b === "-") return -1;
    return a - b;
  },
);

export default function MyHeroSnap() {
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [selectedCosts, setSelectedCosts] = useState<number[]>([]);
  const [selectedPowers, setSelectedPowers] = useState<Array<number | "-">>([]);
  const [selectedAbilities, setSelectedAbilities] = useState<Ability[]>([]);

  const { filteredCards, costCounts, powerCounts, abilityCounts } =
    useMemo(() => {
      const query = searchText.trim().toLocaleLowerCase();
      const normalizeSearchText = (text: string) =>
        text.replace(/_/g, " ").toLocaleLowerCase();
      const matchesSearch = (card: (typeof snapCards)[number]) => {
        const searchableText = normalizeSearchText(
          `${card.name} ${card.effect} ${card.connectedCard}`,
        );
        return !query || searchableText.includes(normalizeSearchText(query));
      };
      const matchingCards = snapCards.filter((card) => {
        const matchesCost =
          selectedCosts.length === 0 || selectedCosts.includes(card.cost);
        const matchesPower =
          selectedPowers.length === 0 || selectedPowers.includes(card.power);
        const matchesAbility =
          selectedAbilities.length === 0 ||
          card.ability.some((ability) => selectedAbilities.includes(ability));

        return (
          matchesSearch(card) && matchesCost && matchesPower && matchesAbility
        );
      });

      const costCounts = new Map<number, number>();
      const powerCounts = new Map<number | "-", number>();
      const abilityCounts = new Map<Ability, number>();
      snapCards.forEach((card) => {
        if (
          matchesSearch(card) &&
          (selectedPowers.length === 0 ||
            selectedPowers.includes(card.power)) &&
          (selectedAbilities.length === 0 ||
            card.ability.some((ability) => selectedAbilities.includes(ability)))
        ) {
          costCounts.set(card.cost, (costCounts.get(card.cost) ?? 0) + 1);
        }

        if (
          matchesSearch(card) &&
          (selectedCosts.length === 0 || selectedCosts.includes(card.cost)) &&
          (selectedAbilities.length === 0 ||
            card.ability.some((ability) => selectedAbilities.includes(ability)))
        ) {
          powerCounts.set(card.power, (powerCounts.get(card.power) ?? 0) + 1);
        }

        if (
          matchesSearch(card) &&
          (selectedCosts.length === 0 || selectedCosts.includes(card.cost)) &&
          (selectedPowers.length === 0 || selectedPowers.includes(card.power))
        ) {
          card.ability.forEach((ability) => {
            abilityCounts.set(ability, (abilityCounts.get(ability) ?? 0) + 1);
          });
        }
      });

      matchingCards.sort((a, b) => {
        let comparison: number;
        if (sortBy === "name") {
          comparison = a.name.localeCompare(b.name);
        } else if (sortBy === "cost") {
          comparison = a.cost - b.cost;
        } else if (a.power === "-") {
          comparison = b.power === "-" ? 0 : 1;
        } else if (b.power === "-") {
          comparison = -1;
        } else {
          comparison = a.power - b.power;
        }

        if (comparison === 0) comparison = a.name.localeCompare(b.name);
        return sortDirection === "asc" ? comparison : -comparison;
      });

      return {
        filteredCards: matchingCards,
        costCounts,
        powerCounts,
        abilityCounts,
      };
    }, [
      searchText,
      selectedCosts,
      selectedPowers,
      selectedAbilities,
      sortBy,
      sortDirection,
    ]);

  const toggleCost = (cost: number) => {
    setSelectedCosts((selected) =>
      selected.includes(cost)
        ? selected.filter((value) => value !== cost)
        : [...selected, cost],
    );
  };

  const togglePower = (power: number | "-") => {
    setSelectedPowers((selected) =>
      selected.includes(power)
        ? selected.filter((value) => value !== power)
        : [...selected, power],
    );
  };

  const toggleAbility = (ability: Ability) => {
    setSelectedAbilities((selected) =>
      selected.includes(ability)
        ? selected.filter((value) => value !== ability)
        : [...selected, ability],
    );
  };

  return (
    <>
      <TitleSection
        title="My Hero Snap"
        subtitle="My Hero Academia cards in Marvel Snap"
      />
      <Section className="bg-sky-200 text-text-light">
        <MarkdownSection name="Intro" description={MarkdownText.Overview}>
          <ProjectLinks
            webpageLinks={[
              {
                url: "https://joshey40.github.io/CustomMarvelSnap/CardMaker/ ",
                label: "Card Maker",
              },
              {
                url: "https://marvelsnapzone.com/cards/",
                label: "Marvel Snap Cards",
              },
            ]}
          />
        </MarkdownSection>
      </Section>
      <section
        aria-label="Search, sort, and filter cards"
        className="mx-80 flex flex-col gap-4 rounded-lg bg-green-200 p-4 text-slate-800 shadow"
      >
        <div className="flex flex-col gap-3 md:flex-row">
          <label className="flex-1">
            <span className="sr-only">Search card name or ability</span>
            <input
              type="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search name or ability text..."
              className="w-full rounded-lg border border-slate-400/50 bg-white/80 px-4 py-2 text-slate-900 placeholder:text-slate-500 focus:border-aquamarine focus:outline-none focus:ring-2 focus:ring-aquamarine"
            />
          </label>
          <div className="flex gap-2">
            <label className="sr-only" htmlFor="snap-card-sort">
              Sort cards by
            </label>
            <select
              id="snap-card-sort"
              value={sortBy}
              onChange={(event) => {
                const value = event.target.value;
                if (value === "name" || value === "cost" || value === "power") {
                  setSortBy(value);
                }
              }}
              className="rounded-lg border border-slate-400/50 bg-white/80 px-3 py-2 text-slate-900 focus:border-aquamarine focus:outline-none focus:ring-2 focus:ring-aquamarine"
            >
              <option value="name">Sort: Name</option>
              <option value="cost">Sort: Cost</option>
              <option value="power">Sort: Power</option>
            </select>
            <button
              type="button"
              aria-label={`Sort ${sortDirection === "asc" ? "ascending" : "descending"}`}
              title={`Sort ${sortDirection === "asc" ? "ascending" : "descending"}`}
              onClick={() =>
                setSortDirection((direction) =>
                  direction === "asc" ? "desc" : "asc",
                )
              }
              className="rounded-lg border border-slate-400/50 bg-white/80 px-4 py-2 text-slate-900 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aquamarine"
            >
              {sortDirection === "asc" ? "↑" : "↓"}
            </button>
          </div>
        </div>

        <div className="flex flex-row gap-5">
          <fieldset className="flex flex-wrap items-center gap-2">
            <legend className="mr-2 font-semibold">Cost</legend>
            {costs.map((cost) => {
              const count = costCounts.get(cost) ?? 0;
              const selected = selectedCosts.includes(cost);
              if (count === 0 && !selected) return null;
              return (
                <FilterButton
                  key={cost}
                  value={cost}
                  amount={count}
                  selected={selected}
                  onToggle={toggleCost}
                />
              );
            })}
          </fieldset>

          <fieldset className="flex flex-wrap items-center gap-2">
            <legend className="mr-2 font-semibold">Power</legend>
            {powers.map((power) => {
              const count = powerCounts.get(power) ?? 0;
              const selected = selectedPowers.includes(power);
              if (count === 0 && !selected) return null;
              return (
                <FilterButton
                  key={power}
                  value={power}
                  amount={count}
                  selected={selected}
                  onToggle={togglePower}
                />
              );
            })}
          </fieldset>
        </div>
        <fieldset className="flex flex-wrap items-center gap-2">
          <legend className="mr-2 font-semibold">Ability</legend>
          {SNAP_ABILITIES.map((ability) => {
            const count = abilityCounts.get(ability) ?? 0;
            const selected = selectedAbilities.includes(ability);
            if (count === 0 && !selected) return null;
            return (
              <FilterButton
                key={ability}
                value={ability}
                amount={count}
                selected={selected}
                onToggle={toggleAbility}
              />
            );
          })}
        </fieldset>

        <p aria-live="polite" className="text-sm text-slate-700">
          Showing {filteredCards.length} of {snapCards.length} cards
        </p>
      </section>

      {filteredCards.length > 0 ? (
        filteredCards.map((card) => (
          <SnapCard key={card.name} markdownText={MarkdownText} card={card} />
        ))
      ) : (
        <p className="my-8 text-center text-xl text-text-flavor">
          No cards match your search and filters.
        </p>
      )}
    </>
  );
}
