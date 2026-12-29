import Link from "next/link";

import type { Locale } from "@/types/locale";
import type { TranslationDictionary } from "@/data/translations";
import ThemeToggle from "@/components/theme/ThemeToggle";

type HeaderProps = {
  locale: Locale;
  translations: TranslationDictionary;
};

export default function Header({ locale, translations: t }: HeaderProps) {
  const alternateLocale: Locale = locale === "es" ? "en" : "es";

  return (
    <header className="relative z-50 border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5">
        <Link href={`/${locale}`} className="shrink-0 text-lg font-bold tracking-tight text-foreground sm:text-xl">
          SOFTWARE<span className="text-accent">.</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-muted-strong md:flex">
          <Link href={`/${locale}#catalogo`} className="transition hover:text-accent">{t.navigation.catalog}</Link>
          <Link href={`/${locale}#categorias`} className="transition hover:text-accent">{t.navigation.services}</Link>
          <Link href={`/${locale}#contacto`} className="transition hover:text-accent">{t.navigation.contact}</Link>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <ThemeToggle locale={locale} />

          <Link
            href={`/${alternateLocale}`}
            hrefLang={alternateLocale}
            aria-label={`${t.navigation.language}: ${alternateLocale.toUpperCase()}`}
            className="text-sm font-semibold text-muted-strong transition hover:text-accent"
          >
            {alternateLocale.toUpperCase()}
          </Link>

          <Link
            href={`/${locale}#catalogo`}
            className="rounded-full bg-accent px-3 py-2 text-xs font-semibold text-accent-contrast transition hover:bg-accent-hover sm:px-5 sm:py-2.5 sm:text-sm"
          >
            {t.navigation.explore}
          </Link>

          <details className="relative md:hidden">
            <summary
              aria-label={t.navigation.catalog}
              className="flex h-9 w-9 cursor-pointer list-none flex-col items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-raised transition hover:border-accent [&::-webkit-details-marker]:hidden"
            >
              <span className="h-0.5 w-4 rounded-full bg-foreground" />
              <span className="h-0.5 w-4 rounded-full bg-foreground" />
              <span className="h-0.5 w-4 rounded-full bg-foreground" />
            </summary>
            <div className="absolute right-0 top-full mt-3 w-52 rounded-xl border border-border bg-surface p-2 shadow-2xl">
              <div className="flex flex-col">
                <Link href={`/${locale}#catalogo`} className="rounded-lg px-4 py-3 text-sm text-foreground transition hover:bg-surface-raised hover:text-accent">{t.navigation.catalog}</Link>
                <Link href={`/${locale}#categorias`} className="rounded-lg px-4 py-3 text-sm text-foreground transition hover:bg-surface-raised hover:text-accent">{t.navigation.services}</Link>
                <Link href={`/${locale}#contacto`} className="rounded-lg px-4 py-3 text-sm text-foreground transition hover:bg-surface-raised hover:text-accent">{t.navigation.contact}</Link>
              </div>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
