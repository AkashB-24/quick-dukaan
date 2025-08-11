import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const storeId = searchParams.get("storeId");
  if (!storeId) return NextResponse.json({ error: "storeId required" }, { status: 400 });
  const products = await prisma.product.findMany({ where: { storeId }, orderBy: { createdAt: "desc" } });
  return NextResponse.json(products);
}



