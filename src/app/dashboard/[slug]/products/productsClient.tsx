"use client";
import useSWR from "swr";
import { useEffect, useState } from "react";
import { SimpleForm } from "@/components/Form";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function ProductsClient({ slug }: { slug: string }) {
  const [store, setStore] = useState<{ id: string; name: string; slug: string } | null>(null);
  const { data: products, mutate } = useSWR<Array<{
    id: string;
    name: string;
    pricePaise: number;
    stock: number;
    photoUrl?: string;
    storeId: string;
  }>>(store ? `/api/list-products?storeId=${store.id}` : null, fetcher);

  useEffect(() => {
    (async () => {
      const res = await fetch(`/api/get-store?slug=${slug}`);
      const s = await res.json();
      setStore(s);
    })();
  }, [slug]);

  const onSubmit = async (values: Record<string, string>) => {
    if (!store) return;
    const payload = {
      storeId: store.id,
      name: values.name,
      pricePaise: Math.round(parseFloat(values.price || "0") * 100),
      stock: Number(values.stock || 0),
      photoUrl: values.photoUrl || undefined,
    };
    await fetch("/api/product", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    mutate();
  };

  const remove = async (id: string) => {
    await fetch(`/api/product?id=${id}`, { method: "DELETE" });
    mutate();
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold">Products</h1>
      <div className="card p-4">
        <SimpleForm
          submitLabel="Add product"
          fields={[
            { name: "name", label: "Name", required: true },
            { name: "price", label: "Price (₹)", required: true, type: "number" },
            { name: "stock", label: "Stock", type: "number" },
            { name: "photoUrl", label: "Photo URL" },
          ]}
          onSubmit={onSubmit}
        />
      </div>

      <ul className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products?.map((p) => (
          <li key={p.id} className="card p-4 space-y-2">
            <div className="font-medium">{p.name}</div>
            <div className="text-sm">₹ {(p.pricePaise / 100).toFixed(2)} • Stock: {p.stock}</div>
            <button className="btn" onClick={() => remove(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}



