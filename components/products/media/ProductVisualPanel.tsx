import type { CSSProperties, ReactNode } from "react";

type Props = {
  accent: string;
  src?: string;
  alt: string;
  className?: string;
  children?: ReactNode;
};

function normalizeAccent(value: string): string {
  return /^#[0-9a-fA-F]{6}$/.test(value) ? value : "#0f766e";
}

export default function ProductVisualPanel({
  accent,
  src,
  alt,
  className = "",
  children,
}: Props) {
  const safeAccent = normalizeAccent(accent);
  const style = {
    backgroundColor: "#0f172a",
    backgroundImage: src
      ? `linear-gradient(180deg, rgba(2,6,23,.08), rgba(2,6,23,.55)), url("${src.replace(/["\\]/g, "")}")`
      : `radial-gradient(circle at 78% 18%, ${safeAccent}55, transparent 38%), linear-gradient(135deg, #1e293b, #0f172a 58%, ${safeAccent}55)`,
  } as CSSProperties;

  return (
    <div
      role={src ? "img" : undefined}
      aria-label={src ? alt : undefined}
      aria-hidden={src ? undefined : true}
      className={`relative isolate overflow-hidden bg-cover bg-center ${className}`}
      style={style}
    >
      {!src && (
        <>
          <span className="pointer-events-none absolute -right-10 -top-16 size-48 rounded-full border border-white/15" />
          <span className="pointer-events-none absolute -right-1 -top-9 size-32 rounded-full border border-white/15" />
          <span className="pointer-events-none absolute -bottom-20 -left-10 size-44 rounded-full border border-white/10" />
        </>
      )}
      {children}
    </div>
  );
}
