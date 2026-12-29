import type { TranslationDictionary } from "@/data/translations";

type Props = {
  title: string;
  items: string[];
  translations: TranslationDictionary;
};

export default function ProductListSection({
  title,
  items,
  translations: t,
}: Props) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-6">
      <h2 className="text-lg font-bold text-foreground">{title}</h2>
      {items.length ? (
        <ul className="mt-4 space-y-3">
          {items.map((item, index) => (
            <li
              key={`${index}-${item}`}
              className="flex gap-3 text-sm leading-6 text-muted"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-muted">{t.product.pending}</p>
      )}
    </section>
  );
}
