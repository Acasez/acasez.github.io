import "../CSS/aowStyle.css";

interface TomeProps {
  name: string;
  tier: number;
  subtitle: string;
  description: string;
  tomeImageLocation: string;
}

export default function CustomTome({
  name,
  tier,
  subtitle,
  description,
  tomeImageLocation,
}: TomeProps) {
  return (
    <div className="flex border-l-2 border-aquamarine rounded-lg bg-gray-100 m-1">
      <div className="flex gap-2 w-full p-2">
        <div className="max-w-60 border-amber-400 border-2 rounded-2xl">
          <img src={tomeImageLocation} alt={name} />
        </div>
        <div className="">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl underline font-bold text-striking">
              {name}
            </h1>
            <span className="bg-blue-300 rounded-xl p-2 border-2 border-blue-700 max-w-30 text-lg text-center">
              Tier {tier} Tome
            </span>
            <p className="italic text-lg">{subtitle}</p>
          </div>
          <p className="tome-description">{description}</p>
        </div>
      </div>
    </div>
  );
}
