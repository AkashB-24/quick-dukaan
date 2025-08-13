import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const storeId = searchParams.get("storeId");
    if (!storeId) return NextResponse.json({ error: "storeId required" }, { status: 400 });

    const products = await Product.find({ storeId }).sort({ createdAt: -1 });

    return NextResponse.json(products.map(product => ({
      id: product._id.toString(),
      name: product.name,
      pricePaise: product.pricePaise,
      stock: product.stock,
      photoUrl: product.photoUrl,
      storeId: product.storeId.toString(),
    })));
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Invalid";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}



