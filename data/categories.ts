
import type { ProductCategory } from "@/types/product";
import { publishedProducts } from "@/data/catalog";

export type CategoryTranslationKey =
  | "webApps"
  | "desktopSoftware"
  | "digitalTools"
  | "codeTemplates";

export type Category = {
  id: ProductCategory;
  translationKey: CategoryTranslationKey;
};

/**
 * Complete category registry.
 * Historical categories are preserved.
 */
export const categories: Category[] = [
  {
    id: "web-app",
    translationKey: "webApps",
  },
  {
    id: "desktop-software",
    translationKey: "desktopSoftware",
  },
  {
    id: "digital-tools",
    translationKey: "digitalTools",
  },
  {
    id: "code-templates",
    translationKey: "codeTemplates",
  },
];

/**
 * Categories represented by currently published products.
 */
export const publishedCategories: Category[] = categories.filter(
  (category) =>
    publishedProducts.some((product) => product.category === category.id)
);
