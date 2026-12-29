import Link from "next/link";
import type { Product } from "@/types/product";
import type { Locale } from "@/types/locale";
import type { TranslationDictionary } from "@/data/translations";
import { getProductContent } from "@/lib/product-content";
import ProductVisualPanel from "@/components/products/media/ProductVisualPanel";

type ProductCardProps = {
  product: Product;
  locale: Locale;
  translations: TranslationDictionary;
  featured?: boolean;
};

export default function ProductCard({
  product,
  locale,
  translations: t,
  featured = false,
}: ProductCardProps) {
  const resolved = getProductContent(product.content, locale);

  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-border-strong">
      <ProductVisualPanel
        accent={product.media.accent}
        src={product.media.coverImage || undefined}
        alt={resolved.content.name}
        className="flex h-36 items-end border-b border-border p-5"
      >
        <div className="relative flex w-full items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/90">
            {product.id}
          </span>
          {featured && (
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-xs font-medium text-amber-200 backdrop-blur-sm">
              {t.catalog.featured}
            </span>
          )}
        </div>
      </ProductVisualPanel>

      <div className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-accent">
            {t.categoryLabels[product.category]}
          </span>
          <span className="rounded-full border border-border bg-surface-raised px-3 py-1 text-xs text-muted-strong">
            {t.status[product.lifecycle.developmentStatus]}
          </span>
        </div>

        <h3 className="mt-5 text-xl font-bold text-foreground">
          {resolved.content.name}
        </h3>
        <p className="mt-2 text-sm font-medium text-muted-strong">
          {resolved.content.tagline}
        </p>
        <p className="mt-3 min-h-20 text-sm leading-6 text-muted">
          {resolved.content.shortDescription}
        </p>

        {product.technical.technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {product.technical.technologies.slice(0, 3).map((technology) => (
              <span
                key={technology}
                className="rounded-md bg-surface-raised px-2 py-1 text-[11px] text-muted"
              >
                {technology}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
          <span className="text-xs text-muted">{t.commercialStatus[product.lifecycle.commercialStatus]}</span>
          <Link
            href={`/${locale}/products/${product.slug}`}
            className="text-sm font-semibold text-accent transition group-hover:text-accent-hover"
          >
            {t.catalog.details} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
