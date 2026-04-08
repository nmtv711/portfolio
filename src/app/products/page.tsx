import type { Metadata } from 'next';
import { ProductCard } from '@/components/ProductCard';
import { ScrambleHeading } from '@/components/ScrambleHeading';
import { homeProducts } from '@/data/homeTerminal';
import { AppConfig } from '@/utils/AppConfig';

export const metadata: Metadata = {
  title: `Products — ${AppConfig.authorDisplayName}`,
  description: `Portfolio of ${AppConfig.authorDisplayName}`,
};

export default function ProductsPage() {
  return (
    <>
      <ScrambleHeading className="page-title" text="Products" />
      <p className="page-subtitle">Things I&apos;ve built and sell.</p>
      <div className="products-grid stagger">
        {homeProducts.map((p) => (
          <ProductCard
            key={p.id}
            description={p.description}
            href={p.url}
            name={p.name}
            pricing={p.pricing}
            terminalPath={`~/${p.id}`}
          />
        ))}
      </div>
    </>
  );
}
