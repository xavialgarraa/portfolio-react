import { translationsExperience } from "../translations/TranslationExperience";
import { useLanguage } from "../context/LanguageContext";
import { MotionSection } from "./MotionSection";
import { SplitWords } from "./SplitWords";

export const Experience = () => {
  const { language } = useLanguage();
  const t = translationsExperience[language];

  return (
    <MotionSection id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto text-center space-y-12">
        <SplitWords
          className="section-title text-4xl md:text-5xl"
          segments={[
            { text: t.heading },
            { text: t.highlight, className: "text-primary" },
          ]}
        />
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {t.description}
        </p>

        {/* Línea temporal */}
        <ol className="relative border-l border-primary/30 ml-3 sm:ml-6 text-left space-y-10">
          {t.items.map((item, idx) => (
            <li key={idx} className="pl-6 sm:pl-8 relative">
              {/* Marcador con número de etapa */}
              <span className="absolute -left-[14px] top-0.5 flex items-center justify-center w-7 h-7 rounded-full bg-background border border-primary/50 font-display font-bold text-[0.72rem] text-primary">
                {String(idx + 1).padStart(2, "0")}
              </span>

              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <h3 className="text-lg font-semibold leading-tight">
                  {item.role}
                  <span className="text-muted-foreground font-normal">
                    {" "}
                    — {item.company}
                  </span>
                </h3>
                <span className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-mono text-muted-foreground">
                    {item.period}
                  </span>
                  <span className="match-score">{item.duration}</span>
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
            </li>
          ))}
        </ol>
      </div>
    </MotionSection>
  );
};
