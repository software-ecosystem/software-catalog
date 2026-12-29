"use client";

import type { Category } from "@/data/categories";
import type { TranslationDictionary } from "@/data/translations";
import type { ProductCategory } from "@/types/product";

type CategoryListProps = {
  categories: Category[];
  translations: TranslationDictionary;
  selectedCategory: ProductCategory | null;
  onSelect: (category: ProductCategory | null) => void;
};

export default function CategoryList({
  categories,
  translations: t,
  selectedCategory,
  onSelect,
}: CategoryListProps) {
  return (
    <section id="categorias" aria-labelledby="categories-title">
      <div>
        <p
          id="categories-title"
          className="text-sm font-semibold text-accent"
        >
          {t.categories.title}
        </p>
        <p className="mt-1 text-sm text-muted">{t.categories.description}</p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={selectedCategory === null}
          onClick={() => onSelect(null)}
          className={categoryButtonClass(selectedCategory === null)}
        >
          {t.catalog.allProducts}
        </button>

        {categories.map((category) => {
          const isSelected = selectedCategory === category.id;

          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(category.id)}
              className={categoryButtonClass(isSelected)}
            >
              {t.categories.items[category.translationKey]}
            </button>
          );
        })}
      </div>
    </section>
  );
}

function categoryButtonClass(isSelected: boolean): string {
  const base =
    "rounded-full border px-4 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

  const selected =
    "border-accent bg-accent/10 text-accent";

  const unselected =
    "border-border bg-surface-raised text-muted-strong hover:border-accent/50 hover:text-foreground";

  return `${base} ${isSelected ? selected : unselected}`;
}
