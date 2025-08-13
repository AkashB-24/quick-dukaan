import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Store from "@/lib/models/Store";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");
    if (!slug) return NextResponse.json({ error: "slug required" }, { status: 400 });

    const store = await Store.findOne({ slug });
    if (!store) return NextResponse.json({ error: "Store not found" }, { status: 404 });

    return NextResponse.json({
      id: store._id.toString(),
      name: store.name,
      slug: store.slug,
      phone: store.phone,
      category: store.category,
    });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Invalid";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}



