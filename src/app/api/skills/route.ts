import { NextRequest, NextResponse } from "next/server";
import { applyTextFilter, buildMeta, normalizeString, parseLimit } from "@/lib/api-utils";
import { getSkillsSnapshot } from "@/lib/skillmap-data";
import type { ApiEnvelope, SkillItem } from "@/types/skillmap";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get("q");
  const domain = searchParams.get("domain");
  const limit = parseLimit(searchParams.get("limit"), 50, 200);

  const snapshot = getSkillsSnapshot();
  let items = applyTextFilter(snapshot.items, q, (item) => item.label);

  const normalizedDomain = normalizeString(domain);
  if (normalizedDomain) {
    items = items.filter((item) =>
      item.domains.some((value) => normalizeString(value) === normalizedDomain),
    );
  }

  const data = items.slice(0, limit);
  const response: ApiEnvelope<SkillItem[], { q?: string; domain?: string; limit: number }> = {
    data,
    meta: buildMeta(data.length, { q: q ?? undefined, domain: domain ?? undefined, limit }),
  };
  return NextResponse.json(response);
}
