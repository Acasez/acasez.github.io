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
          abilityLabel=""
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
              icon: "",
              name: "Melee Strike",
              description: "Repeating - Deals 12 Physical, 4 Spirit Damage",
            },
            {
              icon: "",
              name: "Guardian Spirits",
              description:
                "Defense Mode grants +2 Defence and +2 Resistance to adjacent allies",
            },
            {
              icon: "",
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
              icon: "",
              name: "Ranged Strike",
              description: "Repeating - Deals 15 Spirit Damage",
            },
            {
              icon: "",
              name: "Hold onto Life",
              description:
                "1 Action, Once per battle. Give a unit Steadfast until next turn",
            },
            {
              icon: "",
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
              icon: "",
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
      >
        <TomeUnlock
          name="Solar Altar"
          type="Tile Improvement, Structure"
          description="Channelling mana directly from sunlight."
          tags={["Counts as a Conduit", "+20 Mana"]}
          abilityLabel="Effects"
          abilities={[
            {
              name: "Nature Spell Cost",
              description:
                "Your Nature spells cost 20% less mana to cast and sustain in the city",
            },
            {
              name: "Order Spell Cost",
              description:
                "Your Order spells cost 20% less mana to cast and sustain in the city",
            },
          ]}
        />
        <TomeUnlock
          name="Solar Guardian"
          tier={4}
          type="Shield Unit"
          unitTier={3}
          description="Solar guardians are sworn to protect us and blind foes with radiant light."
          abilities={[
            {
              name: "Melee Strike",
              description:
                "Repeating - Deal 15 physical, 5 fire, 5 spirit damage",
            },
            {
              name: "Blinding Flare",
              description:
                "1 Action, 2 turns cooldown. Enemies in two tiles have a 75% chance to be blinded",
            },
            {
              name: "Blinding Radiance",
              description: "Melee attackers have 50% chance to be blinded",
            },
          ]}
        />
        <TomeUnlock
          name="Sun Ray"
          tier={5}
          type="Combat Spell"
          description="Blind foes with fury of the sun."
          abilityLabel="Effect"
          abilities={[
            {
              name: "Radiant Blast",
              description:
                "Deal 30 fire, 20 spirit damage to units in 1 hex radius. 90% chance to be blinded for a turn",
            },
          ]}
        />
        <TomeUnlock
          name="Summon Sunlight Mote"
          tier={5}
          type="Combat Summon Spell"
          description="Summon a small aspect of the sun that will guide us on our journey."
          abilityLabel="Sunlight Mote Abilities"
          abilities={[
            {
              name: "Elemental Magic Fighter",
              description: "Immune to spirit damage",
            },
            {
              name: "Melee Strike",
              description: "Repeating - Deal 10 fire, 10 spirit damage",
            },
            {
              name: "Aura of the Sun",
              description:
                "The Sunlight Mote and adjacent allies are immune to being blinded",
            },
          ]}
        />
        <TomeUnlock
          name="Sunblessed Harvests"
          tier={5}
          type="Sustained City Spell"
          description="The sun blesses our crops and brings prosperity."
          tags={["High Mana Cost"]}
          abilityLabel="Effects"
          abilities={[
            {
              name: "Bountiful Harvest",
              description: "The city produces +15% more food",
            },
            {
              name: "Stable Society",
              description: "+15 city stability",
            },
            {
              name: "Imperium Bonus",
              description: "+5 Imperium if city at max stability",
            },
          ]}
        />
        <TomeUnlock
          name="Sun-Priest"
          tier={6}
          type="Battle Mage Unit"
          unitTier={4}
          description="Sun-Priests dispels darkness and blasts those blinded by the sun."
          abilities={[
            {
              name: "Ranged Attack",
              description:
                "Repeating, range 3. Deal 12 spirit damage, 12 fire damage",
            },
            {
              name: "Dispel Darkness",
              description:
                "1 Action. Removes tile effects and removes negative statuses on friendly units within 2 spaces",
            },
            {
              name: "Spark of the Sun",
              description:
                "Always hits and deals 25% more damage to blinded foes",
            },
          ]}
        />
      </CustomTome>
    </>
  );
}
