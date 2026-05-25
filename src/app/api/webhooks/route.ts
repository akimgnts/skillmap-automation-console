import { NextRequest, NextResponse } from "next/server";
import { buildMeta, normalizeString, parseLimit } from "@/lib/api-utils";
import { getWebhooksSnapshot } from "@/lib/skillmap-data";
import type { ApiEnvelope, WebhookEventItem } from "@/types/skillmap";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const source = searchParams.get("source");
  const status = searchParams.get("status");
  const limit = parseLimit(searchParams.get("limit"), 25, 100);

  const normalizedSource = normalizeString(source);
  const normalizedStatus = normalizeString(status);
  const snapshot = getWebhooksSnapshot();

  const filtered = snapshot.items.filter((item) => {
    if (normalizedSource && normalizeString(item.source) !== normalizedSource) {
      return false;
    }
    if (normalizedStatus && normalizeString(item.status) !== normalizedStatus) {
      return false;
    }
    return true;
  });

  const data = filtered.slice(0, limit);
  const response: ApiEnvelope<
    WebhookEventItem[],
    { source?: string; status?: string; limit: number }
  > = {
    data,
    meta: buildMeta(data.length, {
      source: source ?? undefined,
      status: status ?? undefined,
      limit,
    }),
  };
  return NextResponse.json(response);
}
