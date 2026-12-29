import type { Product, ProductResource } from "@/types/product";
import type { TranslationDictionary } from "@/data/translations";

type Props = { product: Product; translations: TranslationDictionary };

export default function ProductResources({
  product,
  translations: t,
}: Props) {
  const resources: ProductResource[] = [
    ...(product.resources.items ?? []),
    ...(product.resources.demoUrl
      ? [{
          id: "legacy-demo",
          label: t.product.demo,
          url: product.resources.demoUrl,
          type: "demo" as const,
        }]
      : []),
    ...(product.resources.documentationUrl
      ? [{
          id: "legacy-docs",
          label: t.product.documentation,
          url: product.resources.documentationUrl,
          type: "documentation" as const,
        }]
      : []),
    ...(product.resources.repositoryUrl
      ? [{
          id: "legacy-repository",
          label: t.product.repository,
          url: product.resources.repositoryUrl,
          type: "repository" as const,
        }]
      : []),
  ];

  const uniqueResources = resources.filter(
    (resource, index, all) =>
      all.findIndex((candidate) => candidate.url === resource.url) === index,
  );

  return (
    <section className="rounded-2xl border border-border bg-surface p-6">
      <h2 className="text-xl font-bold text-foreground">{t.product.resources}</h2>

      {uniqueResources.length ? (
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {uniqueResources.map((resource) => (
            <li key={resource.id}>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-start gap-3 rounded-xl border border-border bg-surface-raised p-4 transition hover:border-accent/50"
              >
                <span className="mt-0.5 text-accent" aria-hidden="true">↗</span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground group-hover:text-accent">
                    {resource.label}
                  </span>
                  {resource.description && (
                    <span className="mt-1 block text-xs leading-5 text-muted">
                      {resource.description}
                    </span>
                  )}
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-xl border border-dashed border-border bg-surface-raised p-6">
          <p className="text-sm text-muted">{t.product.noResources}</p>
          <p className="mt-1 text-xs text-muted">{t.product.pending}</p>
        </div>
      )}
    </section>
  );
}
