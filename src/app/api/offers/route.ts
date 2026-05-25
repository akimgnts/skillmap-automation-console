import { NextRequest, NextResponse } from "next/server";
import { buildMeta, normalizeString, parseLimit } from "@/lib/api-utils";
import { getOffersSnapshot } from "@/lib/skillmap-data";
import type { ApiEnvelope, OfferItem } from "@/types/skillmap";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const skill = searchParams.get("skill");
  const domain = searchParams.get("domain");
  const country = searchParams.get("country");
  const limit = parseLimit(searchParams.get("limit"), 50, 200);

  const snapshot = getOffersSnapshot();
  const normalizedSkill = normalizeString(skill);
  const normalizedDomain = normalizeString(domain);
  const normalizedCountry = normalizeString(country);

  const filtered = snapshot.items.filter((item) => {
    if (
      normalizedSkill &&
      !item.top_skills.some((value) => normalizeString(value).includes(normalizedSkill))
    ) {
      return false;
    }
    if (normalizedDomain && normalizeString(item.domain) !== normalizedDomain) {
      return false;
    }
    if (normalizedCountry && normalizeString(item.country) !== normalizedCountry) {
      return false;
    }
    return true;
  });

  const data = filtered.slice(0, limit);
  const response: ApiEnvelope<
    OfferItem[],
    { skill?: string; domain?: string; country?: string; limit: number }
  > = {
    data,
    meta: buildMeta(data.length, {
      skill: skill ?? undefined,
      domain: domain ?? undefined,
      country: country ?? undefined,
      limit,
    }),
  };
  return NextResponse.json(response);
}
