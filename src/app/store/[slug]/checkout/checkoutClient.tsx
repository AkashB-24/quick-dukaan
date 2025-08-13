"use client";
import useSWR from "swr";
import { useMemo, useState } from "react";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function CheckoutClient({ slug }: { slug: string }) {
  const { data: store } = useSWR(`/api/get-store?slug=${slug}`, fetcher);
  const { data: products } = useSWR<Array<{
    id: string;
    name: string;
    pricePaise: number;
    stock: number;
    photoUrl?: string;
    storeId: string;
  }>>(() => (store ? `/api/list-products?storeId=${store.id}` : null), fetcher);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");

  const total = useMemo(() => {
    if (!products) return 0;
    return products.reduce((sum: number, p: { id: string; pricePaise: number }) => sum + (cart[p.id] || 0) * p.pricePaise, 0);
  }, [products, cart]);

  const toggle = (id: string, delta: number) => {
    setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] || 0) + delta) }));
  };

  const checkout = async () => {
    const items = Object.entries(cart)
      .filter(([, q]) => q > 0)
      .map(([productId, quantity]) => ({ productId, quantity }));
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ storeSlug: slug, items, customerPhone: phone, customerName: name, provider: "RAZORPAY" }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.error || "Failed");
    alert(`Order created. Pay ₹ ${(data.amount / 100).toFixed(2)} via Razorpay (Order: ${data.razorpayOrderId || "N/A"})`);
  };

  return (
    <div className="p-4 max-w-3xl mx-auto space-y-4">
      <h1 className="text-xl font-semibold">Checkout</h1>
      <ul className="space-y-2">
        {products?.map((p) => (
          <li key={p.id} className="card p-3 flex items-center justify-between">
            <div>
              <div className="font-medium">{p.name}</div>
              <div className="text-sm">₹ {(p.pricePaise / 100).toFixed(2)}</div>
            </div>
            <div className="flex items-center gap-2">
              <button className="btn" onClick={() => toggle(p.id, -1)}>-</button>
              <div className="w-8 text-center">{cart[p.id] || 0}</div>
              <button className="btn" onClick={() => toggle(p.id, 1)}>+</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="card p-4 space-y-2">
        <input className="input" placeholder="Your name (optional)" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="input" placeholder="WhatsApp number" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <div className="text-right font-semibold">Total: ₹ {(total / 100).toFixed(2)}</div>
        <button className="btn w-full" onClick={checkout} disabled={total <= 0 || !phone}>Pay & Place Order</button>
      </div>
    </div>
  );
}



