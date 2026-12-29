import { notFound } from "next/navigation";

import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import CatalogExplorer from "@/components/home/CatalogExplorer";
import Footer from "@/components/layout/Footer";

import { getTranslations, isLocale } from "@/lib/localization";
import type { Locale } from "@/types/locale";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { locale: requestedLocale } = await params;
  if (!isLocale(requestedLocale)) notFound();

  const locale: Locale = requestedLocale;
  const translations = getTranslations(locale);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header locale={locale} translations={translations} />
      <Hero translations={translations} />
      <CatalogExplorer locale={locale} translations={translations} />
      <Footer translations={translations} />
    </main>
  );
}
