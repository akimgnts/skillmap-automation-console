import { NextResponse } from "next/server";
import { buildMeta } from "@/lib/api-utils";
import { getInsightsSnapshot } from "@/lib/skillmap-data";
import type { ApiEnvelope, InsightsSnapshot } from "@/types/skillmap";

export async function GET() {
  const snapshot = getInsightsSnapshot();
  const response: ApiEnvelope<InsightsSnapshot, Record<string, never>> = {
    data: snapshot,
    meta: buildMeta(1, {}),
  };
  return NextResponse.json(response);
}
