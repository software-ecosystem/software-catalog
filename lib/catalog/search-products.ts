import type { Locale } from "@/types/locale";
import type { Product } from "@/types/product";
import { getProductContent } from "@/lib/product-content";

/** Locale-aware, accent-insensitive search over documented product fields. */
export function searchProducts(
  products: Product[],
  query: string,
  locale: Locale,
): Product[] {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return products;

  return products.filter((product) => {
    const localized = getProductContent(product.content, locale);
    const searchableValues = [
      product.id,
      product.slug,
      localized.content.name,
      localized.content.tagline,
      localized.content.shortDescription,
      localized.content.description,
      ...localized.content.features,
      ...product.technical.technologies,
      ...product.technical.compatibility,
      ...(product.tags ?? []),
    ];
    return searchableValues.some((value) => normalize(value).includes(normalizedQuery));
  });
}

function normalize(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase().trim();
}
