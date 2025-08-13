import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Store from "@/lib/models/Store";
import { z } from "zod";
import { generateSlug } from "@/lib/slug";

const createStoreSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(8),
  category: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const json = await req.json();
    const { name, phone, category } = createStoreSchema.parse(json);
    
    let baseSlug = generateSlug(name);
    if (!baseSlug) baseSlug = generateSlug(category + "-store");

    // ensure unique slug
    let slug = baseSlug;
    let suffix = 0;
    while (true) {
      const existing = await Store.findOne({ slug });
      if (!existing) break;
      suffix += 1;
      slug = `${baseSlug}-${suffix}`;
    }

    const created = await Store.create({ name, phone, category, slug });
    
    return NextResponse.json({
      id: created._id.toString(),
      name: created.name,
      slug: created.slug,
    });
  } catch (err: unknown) {
    console.error(err);
    const message = err instanceof Error ? err.message : "Invalid request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}



