
import type { Product } from "@/types/product";
import { products } from "@/data/products";

export type CatalogConfig = {
  featuredProductSlugs: string[];
};

/**
 * Products approved for the public catalog.
 * The complete historical inventory remains in data/products.ts.
 */
export const publishedProductSlugs = [
  "arcadia-academia",
  "labnote",
  "chispa-desktop",
] as const;

export const publishedProducts: Product[] = products.filter((product) =>
  publishedProductSlugs.includes(
    product.slug as (typeof publishedProductSlugs)[number]
  )
);

export const catalogConfig: CatalogConfig = {
  featuredProductSlugs: [...publishedProductSlugs],
};

/**
 * Only published products can be accessed through public product routes.
 */
export function getProductBySlug(slug: string): Product | undefined {
  return publishedProducts.find((product) => product.slug === slug);
}
