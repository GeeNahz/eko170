import { NextResponse } from "next/server";
import { getUsdToNgnRate } from "@/features/base/lib/server/fx";

export async function GET() {
  const rate = await getUsdToNgnRate();
  return NextResponse.json({ rate });
}
