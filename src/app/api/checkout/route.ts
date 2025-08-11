import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";
import { prisma } from "@/lib/db";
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
    const input = schema.parse(await req.json());
    const store = await prisma.store.findUnique({ where: { slug: input.storeSlug } });
    if (!store) return NextResponse.json({ error: "Store not found" }, { status: 404 });

    const products = await prisma.product.findMany({
      where: { id: { in: input.items.map((i) => i.productId) } },
      select: { id: true, pricePaise: true },
    });
    const idToProduct = new Map<string, { id: string; pricePaise: number }>(
      products.map((p: { id: string; pricePaise: number }) => [p.id, p] as const)
    );

    let total = 0;
    const orderItems = input.items.map((i) => {
      const p = idToProduct.get(i.productId);
      if (!p) throw new Error("Invalid product");
      total += p.pricePaise * i.quantity;
      return { productId: p.id, quantity: i.quantity, unitPricePaise: p.pricePaise };
    });

    const order = await prisma.order.create({
      data: {
        storeId: store.id,
        customerPhone: input.customerPhone,
        customerName: input.customerName,
        paymentProvider: input.provider,
        status: "PENDING",
        totalAmountPaise: total,
        items: { create: orderItems },
      },
    });

    if (input.provider === "RAZORPAY") {
      const instance = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID || "",
        key_secret: process.env.RAZORPAY_KEY_SECRET || "",
      });
      const rOrder = await instance.orders.create({
        amount: total,
        currency: "INR",
        receipt: order.id,
      });
      await prisma.order.update({ where: { id: order.id }, data: { razorpayOrderId: rOrder.id } });
      return NextResponse.json({ orderId: order.id, razorpayOrderId: rOrder.id, amount: total });
    }

    return NextResponse.json({ orderId: order.id, amount: total });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Invalid";
    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}


