export function parseLimit(value: string | null, fallback = 50, max = 200) {
  const parsed = Number.parseInt(value ?? "", 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallback;
  }
  return Math.min(parsed, max);
}

export function normalizeString(value: string | null | undefined) {
  return (value ?? "").trim().toLowerCase();
}

export function applyTextFilter<T>(
  items: T[],
  query: string | null,
  getter: (item: T) => string,
) {
  const normalized = normalizeString(query);
  if (!normalized) {
    return items;
  }
  return items.filter((item) => normalizeString(getter(item)).includes(normalized));
}

export function buildMeta<TFilters extends Record<string, string | number | undefined>>(
  count: number,
  filters: TFilters,
) {
  return {
    count,
    filters,
    source: "skillmap_snapshot" as const,
  };
}
