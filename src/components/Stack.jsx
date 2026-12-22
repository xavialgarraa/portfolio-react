import { translationsStack } from "../translations/TranslationStack";
import { useLanguage } from "../context/LanguageContext";
import { SectionHead } from "./SectionHead";

export const Stack = () => {
  const { language } = useLanguage();
  const t = translationsStack[language];

  return (
    <section id="stack" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHead title={t.heading} highlight={t.highlight} description={t.description} />

        <dl className="border-t border-border">
          {t.groups.map((group) => (
            <div
              key={group.key}
              className="grid grid-cols-1 gap-2 border-b border-border py-5 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8"
            >
              <dt className="font-mono text-xs uppercase tracking-wider text-primary">
                {t.groupLabels[group.key]}
              </dt>
              <dd className="text-lg font-medium">{group.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
