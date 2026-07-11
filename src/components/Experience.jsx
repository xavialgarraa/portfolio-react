import { translationsExperience } from "../translations/TranslationExperience";
import { useLanguage } from "../context/LanguageContext";

export const Experience = () => {
  const { language } = useLanguage();
  const t = translationsExperience[language];

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto text-center space-y-12">
        <h2 className="section-title text-4xl md:text-5xl" data-reveal>
          {t.heading} <span className="text-primary">{t.highlight}</span>
        </h2>
        <p
          className="text-muted-foreground max-w-2xl mx-auto"
          data-reveal
          style={{ "--reveal-delay": "0.1s" }}
        >
          {t.description}
        </p>

        {/* Historial de partidos */}
        <ol className="text-left space-y-6">
          {t.items.map((item, idx) => (
            <li
              key={idx}
              data-reveal
              style={{ "--reveal-delay": `${0.1 + idx * 0.1}s` }}
              className="match-row group"
            >
              {/* Jornada */}
              <span className="match-day" aria-hidden>
                {String(idx + 1).padStart(2, "0")}
              </span>

              {/* Ficha */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                  <h3 className="text-lg font-semibold leading-tight">
                    {item.role}
                    <span className="text-muted-foreground font-normal">
                      {" "}
                      — {item.company}
                    </span>
                  </h3>
                  <span className="text-xs font-mono text-muted-foreground shrink-0">
                    {item.period}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground mb-3">
                  {item.description}
                </p>

                {item.tags && item.tags.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="text-[10px] uppercase tracking-wider text-muted-foreground border border-border rounded px-2 py-0.5"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Marcador de duración */}
              <span className="match-score shrink-0">{item.duration}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
