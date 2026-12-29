import ShowcaseFrame from "@/components/products/showcase/ShowcaseFrame";
import type { Locale } from "@/types/locale";

const copy = {
  es: {
    subtitle: "Vista modelo · entorno académico",
    title: "Centro de aprendizaje",
    badge: "Representación ilustrativa",
    greeting: "Tu espacio de aprendizaje",
    description: "Organiza actividades, consulta tus líneas de trabajo y mantén visibles tus próximos movimientos.",
    overview: "Resumen de actividad",
    active: "Áreas de trabajo",
    tasks: "Actividades organizadas",
    progress: "Ritmo de aprendizaje",
    today: "Agenda de ejemplo",
    items: [
      ["Cálculo vectorial", "Repasar integrales de línea", "En progreso"],
      ["Sistemas operativos", "Preparar práctica de procesos", "Planificada"],
      ["Investigación", "Registrar una nueva hipótesis", "Pendiente"],
    ],
    navigation: ["Inicio", "Aprendizaje", "Actividades", "Conocimiento"],
    note: "Datos ficticios para mostrar la composición de la interfaz. No representan registros reales de ARCADIA.",
  },
  en: {
    subtitle: "Model view · academic environment",
    title: "Learning workspace",
    badge: "Illustrative representation",
    greeting: "Your learning space",
    description: "Organize activities, review your workstreams, and keep your next steps visible.",
    overview: "Activity overview",
    active: "Work areas",
    tasks: "Organized activities",
    progress: "Learning rhythm",
    today: "Sample schedule",
    items: [
      ["Vector calculus", "Review line integrals", "In progress"],
      ["Operating systems", "Prepare process exercise", "Planned"],
      ["Research", "Record a new hypothesis", "Pending"],
    ],
    navigation: ["Home", "Learning", "Activities", "Knowledge"],
    note: "Fictional data used to demonstrate the interface layout. These are not real ARCADIA records.",
  },
} satisfies Record<Locale, {
  subtitle: string; title: string; badge: string; greeting: string; description: string;
  overview: string; active: string; tasks: string; progress: string; today: string;
  items: string[][]; navigation: string[]; note: string;
}>;

export default function ArcadiaShowcase({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <ShowcaseFrame title={t.title} subtitle={t.subtitle} badge={t.badge}>
      <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-[#0b211c] md:grid-cols-[190px_1fr]">
        <aside className="border-b border-white/10 bg-[#091b17] p-4 md:border-b-0 md:border-r">
          <div className="mb-7 flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-xl bg-emerald-300/15 text-sm font-bold text-emerald-200">A</span>
            <div>
              <p className="text-xs font-bold tracking-wide text-white">ARCADIA</p>
              <p className="text-[9px] uppercase tracking-[0.18em] text-emerald-300/70">Academia</p>
            </div>
          </div>
          <nav aria-label={locale === "es" ? "Navegación ilustrativa" : "Illustrative navigation"} className="grid grid-cols-2 gap-1 md:grid-cols-1">
            {t.navigation.map((item, index) => (
              <div key={item} className={`rounded-lg px-3 py-2.5 text-xs ${index === 0 ? "bg-emerald-300/10 font-semibold text-emerald-200" : "text-slate-400"}`}>
                <span className="mr-2 text-emerald-300/70">{["◈", "⌘", "▤", "✧"][index]}</span>{item}
              </div>
            ))}
          </nav>
          <div className="mt-7 hidden rounded-xl border border-emerald-300/10 bg-emerald-300/[0.04] p-3 md:block">
            <p className="text-[9px] uppercase tracking-widest text-emerald-300/70">Personal workspace</p>
            <p className="mt-2 text-xs leading-5 text-slate-400">A space to connect study, practice and reflection.</p>
          </div>
        </aside>

        <div className="min-w-0 p-4 md:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-300/70">{t.greeting}</p>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">{t.description}</p>
            </div>
            <div className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-slate-400">{locale === "es" ? "Vista previa" : "Preview"}</div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              ["03", t.active], ["08", t.tasks], ["↗", t.progress],
            ].map(([value, label]) => (
              <div key={label} className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5">
                <p className="text-xl font-semibold text-emerald-200">{value}</p>
                <p className="mt-1 text-[10px] text-slate-500">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
            <section>
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="text-xs font-semibold text-white">{t.overview}</h3>
                <span className="text-[9px] text-slate-500">{locale === "es" ? "EJEMPLO" : "SAMPLE"}</span>
              </div>
              <div className="space-y-2">
                {t.items.map(([name, task, status], index) => (
                  <div key={name} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#102820] px-3 py-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-emerald-300/10 text-xs text-emerald-200">0{index + 1}</span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-200">{name}</p>
                        <p className="mt-1 truncate text-[10px] text-slate-500">{task}</p>
                      </div>
                    </div>
                    <span className="text-[9px] text-emerald-200/80">{status}</span>
                  </div>
                ))}
              </div>
            </section>
            <section className="rounded-xl border border-white/[0.07] bg-[#102820] p-4">
              <h3 className="text-xs font-semibold text-white">{t.today}</h3>
              <div className="mt-4 space-y-4">
                {["09:00", "11:30", "15:00"].map((time, index) => (
                  <div key={time} className="flex gap-3">
                    <span className="w-10 text-[9px] text-slate-500">{time}</span>
                    <span className="mt-0.5 h-8 w-px bg-emerald-300/30" />
                    <div>
                      <p className="text-[10px] font-medium text-slate-300">{t.items[index][0]}</p>
                      <p className="mt-1 text-[9px] text-slate-500">{t.items[index][1]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <p className="mt-5 border-t border-white/[0.07] pt-3 text-[9px] leading-4 text-slate-500">{t.note}</p>
        </div>
      </div>
    </ShowcaseFrame>
  );
}
