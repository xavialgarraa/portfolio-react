import { translationsExperience } from "../translations/TranslationExperience";
import { useLanguage } from "../context/LanguageContext";
import { SectionHead } from "./SectionHead";

export const Experience = () => {
  const { language } = useLanguage();
  const t = translationsExperience[language];

  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHead title={t.heading} description={t.description} />

        <ol className="border-t border-border">
          {t.items.map((item, idx) => (
            <li
              key={idx}
              className="grid grid-cols-1 gap-x-8 gap-y-2 border-b border-border py-7 md:grid-cols-[11rem_minmax(0,1fr)]"
            >
              <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                <p>{item.period}</p>
                <p className="mt-1 text-primary">{item.duration}</p>
              </div>

              <div className="min-w-0">
                <h3 className="text-xl font-bold leading-tight tracking-tight">
                  {item.role}
                  <span className="font-normal text-muted-foreground"> · {item.company}</span>
                </h3>
                <p className="mt-2 max-w-3xl text-muted-foreground">{item.description}</p>

                {item.tags && item.tags.length > 0 && (
                  <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {item.tags.join(" · ")}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
