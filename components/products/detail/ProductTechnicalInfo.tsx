import type { Product } from "@/types/product";
import type { TranslationDictionary } from "@/data/translations";

type Props = { product: Product; translations: TranslationDictionary };

export default function ProductTechnicalInfo({
  product,
  translations: t,
}: Props) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-6">
      <h2 className="text-xl font-bold text-foreground">{t.product.technical}</h2>

      <div className="mt-6">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-accent">
          {t.product.technologies}
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.technical.technologies.length ? (
            product.technical.technologies.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-surface-raised px-3 py-1.5 text-sm text-muted-strong"
              >
                {item}
              </span>
            ))
          ) : (
            <span className="text-sm text-muted">{t.product.pending}</span>
          )}
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-accent">
          {t.product.compatibility}
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">
          {product.technical.compatibility.length
            ? product.technical.compatibility.join(" · ")
            : t.product.pending}
        </p>
      </div>

      <div className="mt-6">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-accent">
          {t.product.architecture}
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">
          {product.technical.architecture || t.product.pending}
        </p>
      </div>

      {!!product.technical.requirements?.length && (
        <div className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-accent">
            {t.product.requirements}
          </h3>
          <ul className="mt-2 space-y-2 text-sm text-muted">
            {product.technical.requirements.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
