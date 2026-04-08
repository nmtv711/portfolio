import type { ProductDetailRecord } from '@/data/products';

type ProductDetailProps = {
  product: ProductDetailRecord;
};

/**
 * Single-product article layout (terminal-style `/products/[slug]` page).
 *
 * @param props - Full product record from `getProductDetail`.
 * @returns Semantic article with pricing, bullet features, optional CTA, and long-form body.
 */
export function ProductDetail(props: ProductDetailProps) {
  const p = props.product;

  return (
    <article className="product-detail stagger">
      <h1 className="product-detail-title">{p.name}</h1>
      <p className="product-detail-description">{p.tagline}</p>
      {p.pricingLine ? (
        <div className="product-detail-pricing-block">
          <p className="product-detail-pricing">{p.pricingLine}</p>
        </div>
      ) : null}
      <ul className="product-detail-features">
        {p.features.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {p.ctaUrl ? (
        <a
          className="product-detail-cta"
          href={p.ctaUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="product-detail-cta-inner">
            {p.ctaLabel ?? 'Open'}{' '}
            <span className="product-detail-cta-arrow" aria-hidden="true">
              ↗
            </span>
          </span>
        </a>
      ) : null}
      <div className="product-detail-content">
        {p.content.map((block) => {
          const key =
            block.type === 'h2'
              ? `${p.slug}:h2:${block.id}`
              : `${p.slug}:p:${block.text.length}:${block.text}`;
          if (block.type === 'h2') {
            return (
              <h2 key={key} id={block.id}>
                {block.text}
              </h2>
            );
          }
          return <p key={key}>{block.text}</p>;
        })}
      </div>
    </article>
  );
}
