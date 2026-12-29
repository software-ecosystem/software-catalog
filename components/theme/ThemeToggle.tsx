"use client";

import { useTheme } from "@/components/theme/ThemeProvider";
import type { Locale } from "@/types/locale";

export default function ThemeToggle({ locale }: { locale: Locale }) {
  const { theme, toggleTheme } = useTheme();
  const label =
    locale === "es"
      ? theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro"
      : theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface-raised text-foreground transition hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span aria-hidden="true" className="text-base leading-none">
        {theme === "dark" ? "☼" : "☾"}
      </span>
    </button>
  );
}
