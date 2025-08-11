import Link from "next/link";
import { prisma } from "@/lib/db";

export default async function Dashboard({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const store = await prisma.store.findUnique({
    where: { slug },
    include: {
      _count: { select: { products: true, orders: true } },
    },
  });

  if (!store) {
    return (
      <div className="p-6">
        <p>Store not found.</p>
        <Link className="underline" href="/">Go back</Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{store.name}</h1>
          <p className="text-sm text-zinc-500">{store.category} • {store.phone}</p>
          <p className="text-sm mt-1">Share link: <Link className="underline" href={`/store/${store.slug}`}>{process.env.NEXT_PUBLIC_BASE_URL}/store/{store.slug}</Link></p>
        </div>
        <Link className="btn" href={`/store/${store.slug}`}>View store</Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="text-xs text-zinc-500">Products</div>
          <div className="text-2xl font-bold">{store._count.products}</div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-zinc-500">Orders</div>
          <div className="text-2xl font-bold">{store._count.orders}</div>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Manage products</h2>
          <Link className="btn" href={`/dashboard/${store.slug}/products`}>Add / Edit</Link>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Orders</h2>
          <Link className="btn" href={`/dashboard/${store.slug}/orders`}>View</Link>
        </div>
      </div>
    </div>
  );
}


