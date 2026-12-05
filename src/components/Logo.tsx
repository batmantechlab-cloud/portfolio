export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden
        className={`grid h-9 w-9 place-items-center rounded-xl font-display text-sm font-bold ${
          light ? "bg-white text-ink-950" : "bg-ink-950 text-white"
        }`}
      >
        BT
      </span>
      <span
        className={`font-display text-[17px] font-bold tracking-tight ${
          light ? "text-white" : "text-ink-950"
        }`}
      >
        Batman Tech Lab
      </span>
    </span>
  );
}
