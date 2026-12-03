import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { journey } from "../data/creative";
import { useLang } from "../i18n/LanguageContext";
import { ui } from "../i18n/ui";

export function Journey() {
  const { t } = useLang();
  return (
    <section id="journey" className="relative py-24 md:py-32" aria-labelledby="journey-title">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="journey-title" index="07" jp="物語" eyebrow={ui.sections.journey.eyebrow} heading={ui.sections.journey.title} />

        <ol className="relative">
          <div
            className="absolute bottom-2 left-[9px] top-2 w-0.5 bg-gradient-to-b from-sakura via-violet to-blue/20 shadow-[0_0_12px_rgb(139_92_246/0.8)] md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />
          {journey.map((step, i) => {
            const right = i % 2 === 1;
            const last = i === journey.length - 1;
            return (
              <Reveal as="li" key={step.title.en} className="relative pb-14 pl-12 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
                <span
                  className={`absolute left-0 top-1 grid size-5 place-items-center rounded-full md:left-1/2 md:-translate-x-1/2 ${
                    last ? "bg-sakura shadow-[0_0_20px_#f9a8d4]" : "bg-night ring-2 ring-violet shadow-[0_0_14px_rgb(139_92_246/0.9)]"
                  }`}
                  aria-hidden="true"
                >
                  <span className={`size-1.5 rounded-full ${last ? "bg-night" : "bg-violet-soft"}`} />
                </span>
                <div className={right ? "md:col-start-2" : "md:text-right"}>
                  <div className={`panel panel-hover block w-full max-w-md p-6 text-left md:inline-block md:w-auto ${right ? "" : "md:ml-auto"}`}>
                    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-violet-soft">
                      {t(step.marker)}
                      {step.jp && <span lang="ja" className="font-sans text-sm normal-case tracking-[0.2em] text-sakura">{step.jp}</span>}
                    </p>
                    <h3 className="mt-2 font-display text-2xl leading-tight">{t(step.title)}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{t(step.text)}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
