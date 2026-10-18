import { translationsStack } from "../translations/TranslationStack";
import { useLanguage } from "../context/LanguageContext";
import { MotionSection } from "./MotionSection";
import { SplitWords } from "./SplitWords";
import { GlassCard } from "./GlassCard";

export const Stack = () => {
  const { language } = useLanguage();
  const t = translationsStack[language];

  return (
    <MotionSection id="stack" className="py-24 px-6">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
          {t.groups.map((group) => (
            <GlassCard key={group.key} className="p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-primary mb-4">
                {t.groupLabels[group.key]}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border px-3 py-1.5 text-sm text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </div>
    </MotionSection>
  );
};
