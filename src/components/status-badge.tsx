export function StatusBadge({ value }: { value: string }) {
  const normalized = value.toLowerCase();
  const tone =
    normalized === "healthy" || normalized === "delivered"
      ? "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20"
      : normalized === "degraded" || normalized === "retrying"
        ? "bg-amber-400/10 text-amber-300 ring-amber-400/20"
        : "bg-rose-400/10 text-rose-300 ring-rose-400/20";

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs ring-1 ${tone}`}>
      {value}
    </span>
  );
}
