import Image from "next/image";
import connectDB from "@/lib/db";
import Store from "@/lib/models/Store";
import Product from "@/lib/models/Product";
import Link from "next/link";

export default async function Storefront({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  await connectDB();
  const store = await Store.findOne({ slug }).lean();
  
  if (!store || Array.isArray(store)) {
    return (
      <div className="p-6">
        <p>Store not found.</p>
        <Link className="underline" href="/">Go back</Link>
      </div>
    );
  }

  const products = await Product.find({ storeId: store._id }).sort({ createdAt: -1 }).lean();

  return (
    <div className="p-4 sm:p-6 max-w-6xl mx-auto">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">{store.name}</h1>
        <p className="text-sm text-zinc-500">{store.category}</p>
      </header>
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {products.map((p) => (
          <li key={String(p._id)} className="card p-3">
            {p.photoUrl ? (
              <Image src={p.photoUrl} alt={p.name} width={400} height={300} className="w-full h-32 object-cover rounded-md" />
            ) : (
              <div className="w-full h-32 bg-zinc-100 dark:bg-zinc-800 rounded-md" />
            )}
            <div className="mt-2">
              <div className="font-medium truncate" title={p.name}>{p.name}</div>
              <div className="text-sm">₹ {(p.pricePaise / 100).toFixed(2)}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}


