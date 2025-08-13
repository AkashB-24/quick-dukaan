import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import connectDB from "@/lib/db";
import Store from "@/lib/models/Store";
import Product from "@/lib/models/Product";
import Order from "@/lib/models/Order";
import { z } from "zod";

const schema = z.object({
  storeSlug: z.string(),
  items: z.array(z.object({ productId: z.string(), quantity: z.number().int().min(1) })),
  customerPhone: z.string().min(8),
  customerName: z.string().optional(),
  provider: z.enum(["RAZORPAY", "UPI"]).default("RAZORPAY"),
});

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const input = schema.parse(await req.json());
    const store = await Store.findOne({ slug: input.storeSlug });
    if (!store) return NextResponse.json({ error: "Store not found" }, { status: 404 });

    const products = await Product.find({
      _id: { $in: input.items.map((i) => i.productId) }
    }).select('_id pricePaise');
    
    const idToProduct = new Map<string, { _id: string; pricePaise: number }>(
      products.map((p) => [p._id.toString(), p] as const)
    );

    let total = 0;
    const orderItems = input.items.map((i) => {
      const p = idToProduct.get(i.productId);
      if (!p) throw new Error("Invalid product");
      total += p.pricePaise * i.quantity;
      return { productId: p._id, quantity: i.quantity, unitPricePaise: p.pricePaise };
    });

    const order = await Order.create({
      storeId: store._id,
      customerPhone: input.customerPhone,
      customerName: input.customerName,
      paymentProvider: input.provider,
      status: "PENDING",
      totalAmountPaise: total,
      items: orderItems,
    });

    if (input.provider === "RAZORPAY") {
      const instance = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID || "",
        key_secret: process.env.RAZORPAY_KEY_SECRET || "",
      });
      const rOrder = await instance.orders.create({
        amount: total,
        currency: "INR",
        receipt: order._id.toString(),
      });
      await Order.findByIdAndUpdate(order._id, { razorpayOrderId: rOrder.id });
      return NextResponse.json({ 
        orderId: order._id.toString(), 
        razorpayOrderId: rOrder.id, 
        amount: total 
      });
    }

    return NextResponse.json({ orderId: order._id.toString(), amount: total });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Invalid";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}


