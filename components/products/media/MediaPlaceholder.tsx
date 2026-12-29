type MediaPlaceholderProps = {
  title: string;
  message: string;
  accent?: string;
};

export default function MediaPlaceholder({
  title,
  message,
  accent = "#0f766e",
}: MediaPlaceholderProps) {
  return (
    <div
      className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-slate-900/70 p-8 text-center"
      style={{ ["--media-accent" as string]: accent }}
    >
      <span
        aria-hidden="true"
        className="mb-4 grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-xl"
        style={{ color: "var(--media-accent)" }}
      >
        ◫
      </span>
      <h3 className="text-sm font-semibold text-slate-200">{title}</h3>
      <p className="mt-2 max-w-sm text-xs leading-5 text-slate-500">{message}</p>
    </div>
  );
}
