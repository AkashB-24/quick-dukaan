import CheckoutClient from "./checkoutClient";

export default async function Checkout({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <CheckoutClient slug={slug} />;
}


