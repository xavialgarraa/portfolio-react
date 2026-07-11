import { translationsProjects } from "../translations/TranslationProjects";
import { useLanguage } from "../context/LanguageContext";
import { PlayerCard } from "./PlayerCard";

export const Projects = () => {
  const { language } = useLanguage();
  const t = translationsProjects[language];

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto text-center space-y-12">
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

        <div className="flex flex-wrap justify-center gap-10">
          {t.items.map((proj, idx) => (
            <div
              key={proj.monogram}
              data-reveal
              style={{ "--reveal-delay": `${0.1 + idx * 0.12}s` }}
            >
              <PlayerCard proj={proj} index={idx} total={t.items.length} t={t} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
