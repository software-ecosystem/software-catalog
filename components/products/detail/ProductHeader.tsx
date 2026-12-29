import type { Product } from "@/types/product";
import type { Locale } from "@/types/locale";
import type { TranslationDictionary } from "@/data/translations";
import ProductVisualPanel from "@/components/products/media/ProductVisualPanel";

type Props = {
  product: Product;
  locale: Locale;
  translations: TranslationDictionary;
  name: string;
  tagline: string;
  description: string;
  isFallback: boolean;
  actualLocale: Locale;
};

export default function ProductHeader({
  product,
  locale,
  translations: t,
  name,
  tagline,
  description,
  isFallback,
  actualLocale,
}: Props) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-5 text-xs text-muted">
        <a href={`/${locale}`} className="transition hover:text-accent">
          {t.product.home}
        </a>
        <span className="mx-2" aria-hidden="true">/</span>
        <a href={`/${locale}#catalogo`} className="transition hover:text-accent">
          {t.navigation.catalog}
        </a>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-muted-strong">{name}</span>
      </nav>

      <section className="overflow-hidden rounded-3xl border border-border bg-surface">
        <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_280px]">
          <div className="p-8 md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {t.categoryLabels[product.category]} / {product.id}
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              {name}
            </h1>
            <p className="mt-4 max-w-2xl text-xl text-muted-strong">{tagline}</p>
            <p className="mt-6 max-w-2xl leading-7 text-muted">{description}</p>
            {isFallback && (
              <p className="mt-4 text-xs text-amber-600 dark:text-amber-300">
                {t.product.contentOnlyIn} {t.product.languageNames[actualLocale]}.
              </p>
            )}
          </div>

          <aside className="flex flex-col border-t border-border md:border-l md:border-t-0">
            <ProductVisualPanel
              accent={product.media.accent}
              src={product.media.coverImage || undefined}
              alt={name}
              className="min-h-44 flex-1"
            />
            <div className="border-t border-border bg-surface-raised p-5">
              <p className="text-xs uppercase tracking-widest text-muted">
                {t.product.development}
              </p>
              <p className="mt-2 font-semibold text-accent">
                {t.status[product.lifecycle.developmentStatus]}
              </p>
              <p className="mt-5 text-xs uppercase tracking-widest text-muted">
                {t.product.commercial}
              </p>
              <p className="mt-2 font-semibold text-foreground">
                {t.commercialStatus[product.lifecycle.commercialStatus]}
              </p>
              <p className="mt-5 text-xs uppercase tracking-widest text-muted">
                {t.catalog.version}
              </p>
              <p className="mt-2 text-sm text-muted-strong">{product.technical.version}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
