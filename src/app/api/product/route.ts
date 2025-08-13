import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";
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
    await connectDB();
    const body = await req.json();
    const data = upsertSchema.parse(body);
    let result;
    
    if (data.id) {
      const { id, ...rest } = data;
      result = await Product.findByIdAndUpdate(id, rest, { new: true });
    } else {
      result = await Product.create(data);
    }
    
    return NextResponse.json({
      id: result._id.toString(),
      name: result.name,
      pricePaise: result.pricePaise,
      stock: result.stock,
      photoUrl: result.photoUrl,
      storeId: result.storeId.toString(),
    });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Invalid";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
    
    await Product.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Invalid";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}



