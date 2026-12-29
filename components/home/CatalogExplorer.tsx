"use client";

import { useMemo, useState } from "react";
import CategoryList from "@/components/home/CategoryList";
import CatalogSection from "@/components/home/CatalogSection";
import { publishedCategories } from "@/data/categories";
import { catalogConfig, publishedProducts } from "@/data/catalog";
import { searchProducts } from "@/lib/catalog/search-products";
import { getProductContent } from "@/lib/product-content";
import type { Locale } from "@/types/locale";
import type {
  CommercialStatus,
  DevelopmentStatus,
  ProductCategory,
} from "@/types/product";
import type { TranslationDictionary } from "@/data/translations";

type SortMode = "featured" | "name-asc" | "name-desc";

type CatalogExplorerProps = {
  locale: Locale;
  translations: TranslationDictionary;
};

export default function CatalogExplorer({
  locale,
  translations,
}: CatalogExplorerProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory | null>(null);
  const [query, setQuery] = useState("");
  const [developmentStatus, setDevelopmentStatus] =
    useState<DevelopmentStatus | "all">("all");
  const [commercialStatus, setCommercialStatus] =
    useState<CommercialStatus | "all">("all");
  const [sortMode, setSortMode] = useState<SortMode>("featured");

  const filteredProducts = useMemo(() => {
    let result = searchProducts(publishedProducts, query, locale);

    if (selectedCategory) {
      result = result.filter(
        (product) => product.category === selectedCategory,
      );
    }

    if (developmentStatus !== "all") {
      result = result.filter(
        (product) =>
          product.lifecycle.developmentStatus === developmentStatus,
      );
    }

    if (commercialStatus !== "all") {
      result = result.filter(
        (product) =>
          product.lifecycle.commercialStatus === commercialStatus,
      );
    }

    return [...result].sort((a, b) => {
      if (sortMode === "featured") {
        const aFeatured = catalogConfig.featuredProductSlugs.includes(a.slug);
        const bFeatured = catalogConfig.featuredProductSlugs.includes(b.slug);

        if (aFeatured !== bFeatured) {
          return aFeatured ? -1 : 1;
        }
      }

      const aName = getProductContent(a.content, locale).content.name;
      const bName = getProductContent(b.content, locale).content.name;
      const comparison = aName.localeCompare(bName, locale);

      return sortMode === "name-desc" ? -comparison : comparison;
    });
  }, [
    commercialStatus,
    developmentStatus,
    locale,
    query,
    selectedCategory,
    sortMode,
  ]);

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedCategory !== null ||
    developmentStatus !== "all" ||
    commercialStatus !== "all" ||
    sortMode !== "featured";

  function clearFilters() {
    setSelectedCategory(null);
    setQuery("");
    setDevelopmentStatus("all");
    setCommercialStatus("all");
    setSortMode("featured");
  }

  return (
    <div className="mx-auto max-w-7xl px-6 pb-16">
      <div className="rounded-3xl border border-border bg-surface p-5 md:p-7">
        <CategoryList
          categories={publishedCategories}
          translations={translations}
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <div className="mt-7 grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))]">
          <label className="block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted">
              {translations.catalog.searchLabel}
            </span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={translations.catalog.searchPlaceholder}
              className="w-full rounded-xl border border-border bg-control px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-accent"
            />
          </label>

          <FilterSelect
            label={translations.catalog.developmentFilter}
            value={developmentStatus}
            onChange={(value) =>
              setDevelopmentStatus(value as DevelopmentStatus | "all")
            }
            allLabel={translations.catalog.allStatuses}
            options={Object.entries(translations.status).map(
              ([value, label]) => ({ value, label }),
            )}
          />

          <FilterSelect
            label={translations.catalog.commercialFilter}
            value={commercialStatus}
            onChange={(value) =>
              setCommercialStatus(value as CommercialStatus | "all")
            }
            allLabel={translations.catalog.allStatuses}
            options={Object.entries(translations.commercialStatus).map(
              ([value, label]) => ({ value, label }),
            )}
          />

          <FilterSelect
            label={translations.catalog.sortLabel}
            value={sortMode}
            onChange={(value) => setSortMode(value as SortMode)}
            options={[
              {
                value: "featured",
                label: translations.catalog.sortFeatured,
              },
              {
                value: "name-asc",
                label: translations.catalog.sortNameAsc,
              },
              {
                value: "name-desc",
                label: translations.catalog.sortNameDesc,
              },
            ]}
          />
        </div>

        {hasActiveFilters && (
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:text-accent-hover"
            >
              {translations.catalog.clearFilters}
            </button>
          </div>
        )}
      </div>

      <CatalogSection
        locale={locale}
        translations={translations}
        products={filteredProducts}
        featuredSlugs={catalogConfig.featuredProductSlugs}
      />
    </div>
  );
}

type FilterSelectProps = {
  label: string;
  value: string;
  allLabel?: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
};

function FilterSelect({
  label,
  value,
  allLabel,
  options,
  onChange,
}: FilterSelectProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-border bg-control px-3 py-3 text-sm text-foreground outline-none focus:border-accent"
      >
        {allLabel && <option value="all">{allLabel}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
