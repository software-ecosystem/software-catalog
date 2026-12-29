
import type {
  ProductContent,
  ProductLocalizedContent,
} from "@/types/product";

import type { Locale } from "@/types/locale";

export type ResolvedProductContent = {
  content: ProductContent;
  requestedLocale: Locale;
  actualLocale: Locale;
  isFallback: boolean;
};

export function getProductContent(
  localizedContent: ProductLocalizedContent,
  requestedLocale: Locale,
): ResolvedProductContent {
  if (requestedLocale === "es") {
    if (localizedContent.defaultLocale === "es") {
      return {
        content: localizedContent.es,
        requestedLocale,
        actualLocale: "es",
        isFallback: false,
      };
    }

    if (localizedContent.es) {
      return {
        content: localizedContent.es,
        requestedLocale,
        actualLocale: "es",
        isFallback: false,
      };
    }

    return {
      content: localizedContent.en,
      requestedLocale,
      actualLocale: "en",
      isFallback: true,
    };
  }

  if (localizedContent.defaultLocale === "en") {
    return {
      content: localizedContent.en,
      requestedLocale,
      actualLocale: "en",
      isFallback: false,
    };
  }

  if (localizedContent.en) {
    return {
      content: localizedContent.en,
      requestedLocale,
      actualLocale: "en",
      isFallback: false,
    };
  }

  return {
    content: localizedContent.es,
    requestedLocale,
    actualLocale: "es",
    isFallback: true,
  };
}
