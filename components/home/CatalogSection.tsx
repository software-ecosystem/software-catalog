import ProductCard from "@/components/home/ProductCard";
import type { Product } from "@/types/product";
import type { Locale } from "@/types/locale";
import type { TranslationDictionary } from "@/data/translations";

type CatalogSectionProps = {
  locale: Locale;
  translations: TranslationDictionary;
  products: Product[];
  featuredSlugs: string[];
};

export default function CatalogSection({
  locale,
  translations: t,
  products,
  featuredSlugs,
}: CatalogSectionProps) {
  return (
    <section
      id="catalogo"
      className="scroll-mt-24 pt-10"
      aria-labelledby="catalog-title"
    >
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">
        {t.catalog.eyebrow}
      </p>
      <h2
        id="catalog-title"
        className="mt-3 text-3xl font-bold text-foreground"
      >
        {t.catalog.title}
      </h2>
      <p className="mt-4 max-w-2xl text-muted">{t.catalog.description}</p>
      <p className="mt-3 max-w-3xl text-xs leading-6 text-muted">
        {t.catalog.inventoryNote}
      </p>
      <p className="mt-6 text-sm text-accent" aria-live="polite">
        {products.length} {t.catalog.resultsLabel}
      </p>

      {products.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              locale={locale}
              translations={t}
              featured={featuredSlugs.includes(product.slug)}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-border bg-surface-raised p-8 text-center">
          <p className="font-medium text-foreground">{t.catalog.emptyCategory}</p>
        </div>
      )}
    </section>
  );
}
