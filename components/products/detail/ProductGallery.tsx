import type { Product } from "@/types/product";
import type { TranslationDictionary } from "@/data/translations";
import MediaPlaceholder from "@/components/products/media/MediaPlaceholder";
import ProductCover from "@/components/products/media/ProductCover";

type Props = {
  product: Product;
  translations: TranslationDictionary;
};

export default function ProductGallery({ product, translations: t }: Props) {
  const productName =
    product.content.defaultLocale === "es"
      ? product.content.es.name
      : product.content.en.name;

  const cover = product.media.coverImage.trim();
  const gallery = product.media.gallery ?? [];

  return (
    <section className="rounded-2xl border border-border bg-surface p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-foreground">{t.product.gallery}</h2>
        <span className="text-xs text-muted">
          {gallery.length + (cover ? 1 : 0)}
        </span>
      </div>

      <div className="mt-5 space-y-4">
        {cover && (
          <ProductCover
            src={cover}
            alt={productName}
            accent={product.media.accent}
            priority
          />
        )}

        {gallery.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            {gallery.map((item) => (
              <ProductCover
                key={item.id}
                src={item.src}
                alt={item.alt}
                accent={product.media.accent}
              />
            ))}
          </div>
        )}

        {!cover && gallery.length === 0 && (
          <MediaPlaceholder
            title={t.product.noMedia}
            message={t.product.pending}
            accent={product.media.accent}
          />
        )}
      </div>
    </section>
  );
}
