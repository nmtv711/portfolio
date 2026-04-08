import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetail } from '@/components/ProductDetail';
import { getAllProductSlugs, getProductDetail } from '@/data/products';
import { AppConfig } from '@/utils/AppConfig';
import { getBaseUrl } from '@/utils/Helpers';

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: ProductDetailPageProps
): Promise<Metadata> {
  const { slug } = await props.params;
  const product = getProductDetail(slug);
  if (!product) {
    return {};
  }

  const baseUrl = getBaseUrl();
  const canonical = `${baseUrl}/products/${slug}`;
  const title = `${product.name} — ${AppConfig.authorDisplayName}`;

  return {
    title,
    description: product.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      url: canonical,
      title,
      description: product.metaDescription,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: product.metaDescription,
    },
  };
}

export default async function ProductDetailPage(props: ProductDetailPageProps) {
  const { slug } = await props.params;
  const product = getProductDetail(slug);
  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}
