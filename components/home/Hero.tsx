import type { TranslationDictionary } from "@/data/translations";

type HeroProps = {
  translations: TranslationDictionary;
};

export default function Hero({ translations: t }: HeroProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div>
        <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          {t.hero.eyebrow}
        </p>

        <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight text-foreground md:text-6xl">
          {t.hero.title}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
          {t.hero.description}
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <a
            href="#catalogo"
            className="rounded-full bg-accent px-7 py-3.5 font-semibold text-accent-contrast transition hover:bg-accent-hover"
          >
            {t.hero.catalogAction}
          </a>

          <a
            href="#categorias"
            className="rounded-full border border-border px-7 py-3.5 font-semibold text-foreground transition hover:bg-surface-raised"
          >
            {t.hero.servicesAction}
          </a>
        </div>
      </div>
    </section>
  );
}
