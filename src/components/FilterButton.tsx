interface FilterButtonProps<T extends string | number> {
  value: T;
  amount: number;
  selected: boolean;
  onToggle: (value: T) => void;
}

export default function FilterButton<T extends string | number>({
  value,
  amount,
  selected,
  onToggle,
}: FilterButtonProps<T>) {
  const filterButtonClass =
    "rounded-full border px-3 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aquamarine";

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onToggle(value)}
      className={`${filterButtonClass} ${
        selected
          ? "border-aquamarine bg-aquamarine/20 text-slate-900"
          : "border-slate-500/50 bg-white/50 text-slate-800 hover:bg-white/80"
      }`}
    >
      {value}{" "}
      <span className="rounded-xl border border-blue-500 p-0.5 opacity-70">
        {amount}
      </span>
    </button>
  );
}
