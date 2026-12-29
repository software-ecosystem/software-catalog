
import { translations } from "@/data/translations";
import type { Locale } from "@/types/locale";

/**
 * Tipo derivado de la estructura real de las traducciones.
 * Si agregamos o modificamos una sección en translations.ts,
 * TypeScript reflejará esos cambios automáticamente.
 */
export type TranslationDictionary = typeof translations.es;

/**
 * Comprueba si un valor es uno de los idiomas admitidos.
 */
export function isLocale(value: string): value is Locale {
  return value === "es" || value === "en";
}

/**
 * Devuelve el diccionario de traducciones del idioma solicitado.
 */
export function getTranslations(
  locale: Locale,
): TranslationDictionary {
  return translations[locale];
}
