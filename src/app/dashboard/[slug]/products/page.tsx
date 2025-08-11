import ProductsClient from "./productsClient";

export default async function ProductsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProductsClient slug={slug} />;
}


