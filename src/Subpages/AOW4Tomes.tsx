import CustomTome from "../components/CustomTome";
import TomeUnlock from "../components/TomeUnlock";

export default function AOW4Tomes() {
  return (
    <>
      <div className="text-2xl text-center underline m-2">Age of Tomes 4</div>
      <CustomTome
        name="Tome of Spirits"
        subtitle="Astral/Dark - Communicate with the Lost"
        tier={1}
        description="Communicate and work with spirits of those lost. Focus on protection
        against magic and effects that happen when units die. The Tome of
        Spirits is an early Astral/Dark tome to produce defensive armies and
        supercharge your research."
        tomeImageLocation={"images/AOW4/TomeOfSpirits.png"}
      >
        <TomeUnlock
          name="Ancestral Site"
          tier={1}
          type="Tile Improvement, Structure"
          unitTier={2}
          description="Ancestral sites help you connect to your ancestors and gain knowledge
      thought lost."
          tags={[
            "Counts as Knowledge Post",
            "+3 Knowledge per Tome",
            "+5 Mana",
          ]}
        />
        <TomeUnlock
          name="Learn From Those Lost"
          tier={1}
          type="Buff Spell"
          unitTier={2}
          description="Target a friendly unit that died. Remove its corpse. Give
								all other friendly units Bolstered Resistance and Strengthened equal to its tier for the
								rest of the battle"
        />
        <TomeUnlock
          name="Spirit Walk"
          tier={2}
          type="Buff Spell"
          description="Spirit Walk allows your units to temporarily pass into the ethereal realm and bypass obstacles."
          abilityLabel="Effect"
          abilities={[
            {
              icon: "",
              name: "Ethereal Passage",
              description:
                "Target Unit gains Pass Through and +30 evasion this turn",
            },
          ]}
        />
        <TomeUnlock
          name="Ancestral Warrior"
          tier={2}
          type="Polearm Unit"
          unitTier={2}
          description="These spear wielding warriors are empowered by spirits. They can channel them to restrain enemies."
          tags={["First Strike"]}
          abilities={[
            {
              icon: "⚔",
              name: "Melee Strike",
              description: "Repeating - Deals 12 Physical, 4 Spirit Damage",
            },
            {
              icon: "🛡",
              name: "Guardian Spirits",
              description:
                "Defense Mode grants +2 Defence and +2 Resistance to adjacent allies",
            },
            {
              icon: "🔗",
              name: "Immobilising Spirits",
              description:
                "1 Action. 80% chance to immobilise target enemy. Range 1",
            },
          ]}
        />
        <TomeUnlock
          name="Spirit Shaman"
          tier={3}
          type="Support Unit"
          unitTier={2}
          description="Spirit Shamans have a connection to death that allows them to sustain allies on the brink of death and cast doom on their foes."
          abilities={[
            {
              icon: "💀",
              name: "Ranged Strike",
              description: "Repeating - Deals 15 Spirit Damage",
            },
            {
              icon: "❤",
              name: "Hold onto Life",
              description:
                "1 Action, Once per battle. Give a unit Steadfast until next turn",
            },
            {
              icon: "☠",
              name: "Mark for the Grave",
              description:
                "1 Action, Once per battle. Enemy unit gets Doomed for 3 turns, 90% chance. Doomed: -3 defence/resistance, halves all healing received",
            },
          ]}
        />
        <TomeUnlock
          name="Gravetouched"
          tier={3}
          type="Minor Species Enchantment"
          description="By perceiving the boundary between life and death, we know the truth."
          tags={["+1 Bolstered Resistance"]}
          abilityLabel="Effects"
          abilities={[
            {
              icon: "",
              name: "Morale Protection",
              description:
                "Halves morale penalty for other friendly units when one of these units die",
            },
            {
              icon: "💡",
              name: "Knowledge from Death",
              description:
                "When a non-summon unit dies next to one of these units you gain Knowledge equal to its tier",
            },
          ]}
        />
      </CustomTome>
      <CustomTome
        name="Tome of the Sun"
        subtitle="Nature/Order - Power of the Sun"
        tier={3}
        description="The Tome of the Sun is a Tier 3, Nature/Order tome that focuses on fire and spirit damage,
						blinding enemies and growing your cities. Strengthen your cities and blind your foes with the
						power of the sun."
        tomeImageLocation={"images/AOW4/TomeOfTheSun.png"}
      />
    </>
  );
}
