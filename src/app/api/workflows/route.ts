import { NextRequest, NextResponse } from "next/server";
import { buildMeta, normalizeString, parseLimit } from "@/lib/api-utils";
import { getWorkflowsSnapshot } from "@/lib/skillmap-data";
import type { ApiEnvelope, WorkflowItem } from "@/types/skillmap";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const status = searchParams.get("status");
  const type = searchParams.get("type");
  const limit = parseLimit(searchParams.get("limit"), 20, 100);

  const normalizedStatus = normalizeString(status);
  const normalizedType = normalizeString(type);
  const snapshot = getWorkflowsSnapshot();

  const filtered = snapshot.items.filter((item) => {
    if (normalizedStatus && normalizeString(item.status) !== normalizedStatus) {
      return false;
    }
    if (normalizedType && normalizeString(item.type) !== normalizedType) {
      return false;
    }
    return true;
  });

  const data = filtered.slice(0, limit);
  const response: ApiEnvelope<
    WorkflowItem[],
    { status?: string; type?: string; limit: number }
  > = {
    data,
    meta: buildMeta(data.length, {
      status: status ?? undefined,
      type: type ?? undefined,
      limit,
    }),
  };
  return NextResponse.json(response);
}
