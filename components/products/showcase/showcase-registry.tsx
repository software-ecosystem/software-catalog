import type { ReactNode } from "react";
import type { Locale } from "@/types/locale";

import ArcadiaShowcase from "@/components/products/showcase/ArcadiaShowcase";

type ShowcaseRenderer = (locale: Locale) => ReactNode;

/**
 * Central registry for optional product showcase experiences.
 *
 * Each entry is a stable renderer that returns an element
 * created from a statically declared component.
 */
const showcaseRegistry: Partial<Record<string, ShowcaseRenderer>> = {
  "arcadia-academia": (locale) => (
    <ArcadiaShowcase locale={locale} />
  ),
};

export function renderProductShowcase(
  productSlug: string,
  locale: Locale,
): ReactNode | null {
  const renderShowcase = showcaseRegistry[productSlug];

  if (!renderShowcase) {
    return null;
  }

  return renderShowcase(locale);
}