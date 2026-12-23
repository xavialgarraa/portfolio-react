import { translationsStack } from "../translations/TranslationStack";
import { useLanguage } from "../context/LanguageContext";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export const Stack = () => {
  const { language } = useLanguage();
  const t = translationsStack[language];

  return (
    <Section id="stack" title={`${t.heading} ${t.highlight}`} description={t.description}>
      <dl>
        {t.groups.map((group, i) => (
          <Reveal
            key={group.key}
            delay={i * 90}
            className="grid grid-cols-1 gap-1 border-t border-border py-5 first:border-t-0 first:pt-0 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-8"
          >
            <dt className="text-sm font-semibold text-muted-foreground">{t.groupLabels[group.key]}</dt>
            <dd className="stag flex flex-wrap gap-x-2 text-xl font-medium">
              {group.items.map((item, j) => (
                <span key={item} style={{ "--n": j }}>
                  {item}
                  {j < group.items.length - 1 ? "," : ""}
                </span>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
};
