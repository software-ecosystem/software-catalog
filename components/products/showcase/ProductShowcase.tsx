import type { Locale } from "@/types/locale";
import type { Product } from "@/types/product";

import { renderProductShowcase } from "@/components/products/showcase/showcase-registry";

type ProductShowcaseProps = {
  product: Product;
  locale: Locale;
};

export default function ProductShowcase({
  product,
  locale,
}: ProductShowcaseProps) {
  return renderProductShowcase(product.slug, locale);
}