import type { Product } from "@/types/product";
import type { TranslationDictionary } from "@/data/translations";

type Props = {
  description: string;
  product: Product;
  translations: TranslationDictionary;
};

export default function ProductOverview({
  description,
  product,
  translations: t,
}: Props) {
  const localized =
    product.content.defaultLocale === "es"
      ? product.content.es
      : product.content.en;

  return (
    <section className="rounded-2xl border border-border bg-surface p-6">
      <h2 className="text-xl font-bold text-foreground">{t.product.overview}</h2>

      <p className="mt-4 leading-7 text-muted">{description}</p>

      {(localized.problemSolved || localized.targetAudience) && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {localized.problemSolved && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-accent">
                {t.product.problemSolved}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {localized.problemSolved}
              </p>
            </div>
          )}

          {localized.targetAudience && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-accent">
                {t.product.targetAudience}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {localized.targetAudience}
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
