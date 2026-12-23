import { translationsExperience } from "../translations/TranslationExperience";
import { useLanguage } from "../context/LanguageContext";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export const Experience = () => {
  const { language } = useLanguage();
  const t = translationsExperience[language];

  return (
    <Section id="experience" title={t.heading} description={t.description}>
      <ol>
        {t.items.map((item, idx) => (
          <Reveal
            as="li"
            key={idx}
            delay={Math.min(idx, 4) * 80}
            className="grid grid-cols-1 gap-x-8 gap-y-1 border-t border-border py-7 first:border-t-0 first:pt-0 md:grid-cols-[10rem_minmax(0,1fr)]"
          >
            <div className="text-sm text-muted-foreground">
              <p>{item.period}</p>
              <p className="mt-0.5 font-medium text-primary">{item.duration}</p>
            </div>

            <div className="min-w-0">
              <h3 className="text-xl font-bold leading-tight">
                {item.role}
                <span className="font-normal text-muted-foreground"> · {item.company}</span>
              </h3>
              <p className="mt-2 max-w-3xl text-muted-foreground">{item.description}</p>
              {item.tags && item.tags.length > 0 && (
                <p className="mt-3 text-sm text-muted-foreground/80">{item.tags.join(", ")}</p>
              )}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
};
