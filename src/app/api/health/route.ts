import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "skillmap-automation-console",
    data_source: "local_snapshot",
  });
}
