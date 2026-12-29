type ShowcaseFrameProps = {
  title: string;
  subtitle: string;
  badge: string;
  children: React.ReactNode;
};

export default function ShowcaseFrame({ title, subtitle, badge, children }: ShowcaseFrameProps) {
  return (
    <section
      aria-label={title}
      className="mt-10 overflow-hidden rounded-3xl border border-teal-400/20 bg-[#071714] shadow-[0_24px_80px_rgba(0,0,0,0.28)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 md:px-7">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-teal-300">{subtitle}</p>
          <h2 className="mt-1 text-lg font-semibold text-white md:text-xl">{title}</h2>
        </div>
        <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-200">
          {badge}
        </span>
      </div>
      <div className="p-4 md:p-7">{children}</div>
    </section>
  );
}
