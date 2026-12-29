import type { TranslationDictionary } from "@/data/translations";

// Se calcula una vez durante la construcción del módulo.
const BUILD_YEAR = new Date().getFullYear();

type FooterProps = {
  translations: TranslationDictionary;
};

export default function Footer({ translations: t }: FooterProps) {
  return (
    <footer
      id="contacto"
      className="border-t border-border px-6 py-8 text-center text-sm text-muted"
    >
      <p>{t.footer.description}</p>

      <p className="mt-2">
        © {BUILD_YEAR} {t.brand.name}. {t.footer.rights}
      </p>
    </footer>
  );
}
