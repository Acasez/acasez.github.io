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
          tags={["Counts as Knowledge Post", "+3 Knowledge per Tome", "+5 Mana"]}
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
