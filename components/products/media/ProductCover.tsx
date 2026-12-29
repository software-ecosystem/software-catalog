type ProductCoverProps = {
  src: string;
  alt: string;
  accent?: string;
  priority?: boolean;
};

export default function ProductCover({
  src,
  alt,
  accent = "#0f766e",
  priority = false,
}: ProductCoverProps) {
  return (
    <figure
      className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900"
      style={{ ["--product-accent" as string]: accent }}
    >
      {/* Native img is intentional here: product media is optional user-managed content. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="aspect-video h-auto w-full object-cover"
        onError={(event) => {
          event.currentTarget.style.visibility = "hidden";
          event.currentTarget.parentElement?.classList.add("min-h-40");
        }}
      />
      <figcaption className="border-t border-white/10 px-3 py-2 text-xs text-slate-400">
        {alt}
      </figcaption>
    </figure>
  );
}
