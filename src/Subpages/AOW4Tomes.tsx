import CustomTome from "../components/CustomTome";
import TomeUnlock from "../components/TomeUnlock";

export default function AOW4Tomes() {
  return (
    <>
      <div className="text-2xl text-center underline m-2">Age of Tomes 4</div>
      <div className="text-center mx-40">
        I have been wanting to try modding games for years and last year I spent
        quite some time trying to make a Age of Wonders 4 mod, but the
        documentation was sparse and the modding software was not great. Still I
        did design some tomes, with units, spells and even some art so that I
        can post here.
      </div>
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
                "1 Action, 2 turns cooldown. Enemies in two tiles of this have a 80% chance to be blinded",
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
                "Repeating, range 3. Deal 12 spirit damage, 12 fire damage. This attack always hits and deals 50% more damage to blinded foes",
            },
            {
              name: "Dispel Darkness",
              description:
                "1 Action. Removes tile effects and removes negative statuses on friendly units within 2 spaces",
            },
          ]}
        />
      </CustomTome>
      <CustomTome
        name="Tome of Aether"
        subtitle="Materium/Astral - Master the Skies"
        tier={4}
        description="I love airships, and AOW4 currently lacks airships. The Tome of Aether is a lategame tome that lets you build great airships, dominate the skies, bomb surface dwellers and even let your cities take to the skies."
        tomeImageLocation="images/AOW4/TomeOfAether.png"
      >
        <TomeUnlock
          name="Airship Dock"
          type="Tile Improvement, Structure"
          description="Move your armies across the skies and bypasses all the dangers"
          tags={[
            "Counts as Quarry",
            "+5 Production",
            "+10 Gold",
            "Unit Deployment",
          ]}
          abilityLabel="Special Effects"
          abilities={[
            {
              name: "Airship Lift",
              description:
                "Units that start their turn on an airship dock gain flying and fast movement for the turn. This benefit ends if they enter combat.",
            },
          ]}
        />
        <TomeUnlock
          name="Airship"
          tier={7}
          type="Mythic Unit"
          unitTier={4}
          description="Aetheric powered airships are the cornerstone of our fleet."
          tags={[
            "Flying",
            "Construct",
            "Charge Resistance",
            "Demolisher",
            "Explorer",
          ]}
          abilities={[
            {
              name: "Drop Rocks",
              description: "Deals 20 physical damage to adjacent units",
            },
            {
              name: "Fire Cannon",
              description: "Repeating - Deals 8 physical, 8 fire damage",
            },
            {
              name: "Skyship",
              description:
                "Takes half damage from melee attacks from units without flying",
            },
          ]}
        />
        <TomeUnlock
          name="Drone"
          tier={7}
          type="Mythic Unit"
          unitTier={4}
          description="Small drones can be sent to deal with weaker threats or deployed from our fortresses."
          tags={[
            "Flying",
            "Explosive Death",
            "Low Maintenance",
            "Fast Movement",
          ]}
          abilities={[
            {
              name: "Zap",
              description: "Repeating - Deals 12 lightning damage, range 3",
            },
            {
              name: "Charge Strike",
              description: "Deal 18 physical damage",
            },
          ]}
        />
        <TomeUnlock
          name="Skyport"
          tier={8}
          type="City Structure"
          description="Skyports are the economic centre of airborne empires. They provide newly built airships with bonuses and produce more gold the more there are as you build aerial trade routes."
          tags={[
            "Flying units start with one rank",
            "+10 Draft",
            "+5 Gold for every Skyport",
          ]}
        />
        <TomeUnlock
          name="Lift City"
          tier={9}
          type="Sustained Strategic City Spell"
          description="The grandest of magic, the lift city spell raises the entire city to the sky. This provides defensive bonuses and as well imperium for having glorious sky cities. The spell does demand a good amount to mana to maintain though. To say nothing of what would happen, should the city fall."
          tags={[
            "+20 Fortification Health",
            "+4 Vision Radius",
            "+5 Imperium Income per city core structure",
            "High Maintenance",
            "High Damage if Spell Ends",
          ]}
        />
        <TomeUnlock
          name="Floating Fortress"
          tier={9}
          type="Shock Unit"
          unitTier={5}
          description="Floating Fortresses are in essence just bigger, grander skyships. With drones to deploy, more powerful arcane cannons and bombs to drop, they are the flagships of the empire."
          tags={[
            "Flying",
            "Construct",
            "Charge Resistance",
            "Demolisher",
            "Reinforced",
            "Siege Breaker",
            "High Maintenance",
          ]}
          abilities={[
            {
              name: "Drop Bombs",
              description:
                "Deals 30 physical, 30 fire damage to adjacent units. 1 Action",
            },
            {
              name: "Fire Cannons",
              description: "Repeating - Deals 14 physical, 14 fire damage",
            },
            {
              name: "Deploy Drone",
              description: "Summons a Drone. 1 Action, Once per Battle",
            },
            {
              name: "Flagship",
              description:
                "Only one per army. Adjacent units get +5 Morale per turn",
            },
            {
              name: "Skyship",
              description:
                "Takes half damage from melee attacks from units without flying",
            },
          ]}
        />
      </CustomTome>
      <CustomTome
        name="Tome of Craft"
        tier={4}
        subtitle="Materium - Improve your Golems, your Industry, and Your People"
        description="Age of Wonders already has a few tomes to do with artifice (Artifice, the Construct, Dreadnought and the Creator), but you can never have enough. Improve your golems, your industry, and your people. I would probably rename the current Artifice to Craft, and let this one be called Artifice if it got added to the game."
        tomeImageLocation="images/AOW4/TomeOfCraft.png"
      >
        <TomeUnlock
          name="Manaforge"
          type="Tile Improvement"
          description="Runic artifacts from every village"
          tags={[
            "Counts as Quarry",
            "+20 Production",
            "-10 Mana",
            "+5 Item Forge Parts",
          ]}
        />
        <TomeUnlock
          name="Artificer"
          tier={7}
          type="Support Unit"
          unitTier={4}
          description="Master tinkerers and inventors, at home in the forge or field of battle."
          abilityGroups={[
            {
              label: "Abilities",
              abilities: [
                {
                  name: "Runic Pistol",
                  description:
                    "Deals 20 Physical Damage, 5 Lightning Damage, range 3",
                },
                {
                  name: "Rapid Tinkering",
                  description:
                    "3 Action, Once per battle. Heal up to 50% to a construct, or resurrect one at 50% health",
                },
                {
                  name: "Create Turret",
                  description:
                    "1 Action, Once per battle. Summons an immobile turret with a ranged attack",
                },
              ],
            },
            {
              label: "Turret Cannon",
              abilities: [
                {
                  name: "Turret Cannon",
                  description: "Repeating - Deals 12 Physical Damage",
                },
              ],
            },
          ]}
        />
        <TomeUnlock
          name="Brass Golem"
          tier={7}
          type="Skirmisher Unit"
          unitTier={4}
          description="Forged of energy and metal."
          tags={["Fast Movement", "Construct"]}
          abilities={[
            {
              name: "Melee Strike",
              description: "Deals 24 physical damage, 4 lightning damage",
            },
            {
              name: "Lightning Arc",
              description:
                "Deals 15 lightning damage, chains to up to enemies, range 3. 2 Turns cooldown",
            },
            {
              name: "Charged Metal",
              description:
                "Melee attackers have a 50% chance to be electrified",
            },
          ]}
        />
        <TomeUnlock
          name="Overcharge Protocol"
          tier={8}
          type="Tactical Buff Spell"
          description="Some sparks never hurt anyone, right?"
          abilityLabel="Effect"
          abilities={[
            {
              name: "Overcharge",
              description:
                "Deal 10 Fire damage to a construct. It gains Strengthened 3 and regains all its action points. (Can only cast once per construct each battle)",
            },
          ]}
        />
        <TomeUnlock
          name="Automated Crucible"
          tier={8}
          type="City Structure"
          description="The age of industry is here."
          tags={["+25 Production"]}
          abilityLabel="Projects"
          abilities={[
            {
              name: "Produce Mana Batteries",
              description: "Convert 20% of production into mana",
            },
            {
              name: "Produce Spare Parts",
              description: "Convert 20% of production into draft",
            },
            {
              name: "Produce Magical Items",
              description: "Convert 5% of production into Item Forge parts",
            },
          ]}
        />
        <TomeUnlock
          name="Aetherforged"
          tier={9}
          type="Major Race Transformation"
          description="Why stick to our frail mortal bodies when the way to improvement is right there?"
          tags={["Defense +2", "Blight Resistance +2"]}
          abilityLabel="Traits"
          abilities={[
            {
              name: "Mind and Machine",
              description: "Allows benefit from effects targeting constructs",
            },
            {
              name: "Upgradeable Parts",
              description: "50% more experience gain",
            },
          ]}
        />
      </CustomTome>
    </>
  );
}
