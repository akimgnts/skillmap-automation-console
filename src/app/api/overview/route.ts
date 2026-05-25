import { NextResponse } from "next/server";
import { buildMeta } from "@/lib/api-utils";
import { getOverviewSnapshot } from "@/lib/skillmap-data";
import type { ApiEnvelope, OverviewSnapshot } from "@/types/skillmap";

export async function GET() {
  const snapshot = getOverviewSnapshot();
  const response: ApiEnvelope<OverviewSnapshot, Record<string, never>> = {
    data: snapshot,
    meta: buildMeta(1, {}),
  };
  return NextResponse.json(response);
}
