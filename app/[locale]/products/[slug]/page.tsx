import Link from "next/link";
import { notFound } from "next/navigation";

import ProductShowcase from "@/components/products/showcase/ProductShowcase";
import ProductGallery from "@/components/products/detail/ProductGallery";
import ProductHeader from "@/components/products/detail/ProductHeader";
import ProductListSection from "@/components/products/detail/ProductListSection";
import ProductOverview from "@/components/products/detail/ProductOverview";
import ProductResources from "@/components/products/detail/ProductResources";
import ProductTechnicalInfo from "@/components/products/detail/ProductTechnicalInfo";

import { getProductBySlug, publishedProducts } from "@/data/catalog";
import { getTranslations, isLocale } from "@/lib/localization";
import { getProductContent } from "@/lib/product-content";
import type { Locale } from "@/types/locale";

type ProductPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return ["es", "en"].flatMap((locale) =>
    publishedProducts.map((product) => ({
      locale,
      slug: product.slug,
    })),
  );
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { locale: requestedLocale, slug } = await params;

  if (!isLocale(requestedLocale)) notFound();

  const locale: Locale = requestedLocale;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const translations = getTranslations(locale);
  const resolved = getProductContent(product.content, locale);
  const content = resolved.content;

  const sections = [
    { title: translations.product.capabilities, items: content.features },
    { title: translations.product.evidence, items: product.technical.evidence },
    { title: translations.product.useCases, items: product.useCases },
    { title: translations.product.limitations, items: product.limitations },
    { title: translations.product.nextSteps, items: product.nextSteps },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href={`/${locale}`}
            className="text-lg font-bold tracking-tight text-foreground"
          >
            SOFTWARE<span className="text-accent">.</span>
          </Link>
          <Link
            href={`/${locale}#catalogo`}
            className="text-sm font-semibold text-accent transition hover:text-accent-hover"
          >
            ← {translations.navigation.back}
          </Link>
        </nav>
      </header>

      <div className="mx-auto max-w-6xl px-6 pb-20 pt-10">
        <ProductHeader
          product={product}
          locale={locale}
          translations={translations}
          name={content.name}
          tagline={content.tagline}
          description={content.description}
          isFallback={resolved.isFallback}
          actualLocale={resolved.actualLocale}
        />

        <div className="mt-8">
          <ProductShowcase product={product} locale={locale} />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <ProductOverview
            description={content.description}
            product={product}
            translations={translations}
          />
          <ProductTechnicalInfo
            product={product}
            translations={translations}
          />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <ProductGallery product={product} translations={translations} />
          <ProductResources product={product} translations={translations} />
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {sections.map((section) => (
            <ProductListSection
              key={section.title}
              title={section.title}
              items={section.items}
              translations={translations}
            />
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-muted">
          NDT · {product.id} · {product.slug}
        </p>
      </div>
    </main>
  );
}
