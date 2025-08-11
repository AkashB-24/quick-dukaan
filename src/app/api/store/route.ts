import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";
import { generateSlug } from "@/lib/slug";

const createStoreSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(8),
  category: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const { name, phone, category } = createStoreSchema.parse(json);
    let baseSlug = generateSlug(name);
    if (!baseSlug) baseSlug = generateSlug(category + "-store");

    // ensure unique slug
    let slug = baseSlug;
    let suffix = 0;
    while (true) {
      const existing = await prisma.store.findUnique({ where: { slug } });
      if (!existing) break;
      suffix += 1;
      slug = `${baseSlug}-${suffix}`;
    }

    const created = await prisma.store.create({
      data: { name, phone, category, slug },
      select: { id: true, name: true, slug: true },
    });

    return NextResponse.json(created);
  } catch (err: unknown) {
    console.error(err);
    const message = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}



