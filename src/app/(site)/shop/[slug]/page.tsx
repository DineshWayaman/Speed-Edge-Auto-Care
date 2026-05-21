import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/server/services/product.service";
import { ProductDetail } from "@/components/shop/ProductDetail";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };

  return {
    title: product.metaTitle || product.name,
    description: product.metaDesc || product.shortDesc || undefined,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      title: product.metaTitle || product.name,
      description: product.metaDesc || product.shortDesc || undefined,
      url: `/shop/${product.slug}`,
      type: "website",
      images: product.images[0]
        ? [{ url: product.images[0].url, alt: product.images[0].alt ?? product.name }]
        : [],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product || product.status !== "ACTIVE") notFound();

  return <ProductDetail product={product} />;
}
