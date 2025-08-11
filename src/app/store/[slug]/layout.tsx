import Link from "next/link";

export default async function StoreLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <div className="min-h-screen">
      <nav className="sticky top-0 z-10 bg-white/70 dark:bg-black/40 backdrop-blur border-b border-black/10 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-12 flex items-center gap-4">
          <Link href={`/store/${slug}`} className="font-semibold">Store</Link>
          <div className="ml-auto flex items-center gap-3 text-sm">
            <Link href={`/store/${slug}/checkout`} className="underline">Checkout</Link>
          </div>
        </div>
      </nav>
      {children}
    </div>
  );
}


