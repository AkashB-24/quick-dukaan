import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const upsertSchema = z.object({
  id: z.string().optional(),
  storeId: z.string(),
  name: z.string().min(1),
  pricePaise: z.number().int().min(0),
  stock: z.number().int().min(0).default(0),
  photoUrl: z.string().url().optional().or(z.literal("")),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = upsertSchema.parse(body);
    let result;
    if (data.id) {
      const { id, ...rest } = data;
      result = await prisma.product.update({ where: { id }, data: rest });
    } else {
      result = await prisma.product.create({ data });
    }
    return NextResponse.json(result);
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Invalid";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Invalid";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}



