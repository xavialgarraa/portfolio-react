import CV_CA from "../assets/cv-ca.pdf";
import CV_ES from "../assets/cv-es.pdf";
import CV_EN from "../assets/cv-en.pdf";

const CV_BY_LANG = { ca: CV_CA, es: CV_ES, en: CV_EN };
import Foto from "../assets/xavi.jpg";
import { translationsAboutMe } from "../translations/TranslationAboutMe";
import { useLanguage } from "../context/LanguageContext";
import { MotionSection } from "./MotionSection";
import { SplitWords } from "./SplitWords";
import { GlassCard } from "./GlassCard";

export const AboutMe = () => {
  const { language } = useLanguage();
  const t = translationsAboutMe[language];

  return (
    <MotionSection id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <SplitWords
          className="section-title text-3xl md:text-5xl mb-12 text-center"
          segments={[{ text: t.heading }]}
        />

        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">{t.subtitle}</h3>

            <p className="text-muted-foreground">{t.paragraph1}</p>
            <p className="text-muted-foreground">{t.paragraph2}</p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#contact" className="cosmic-button">
                {t.contact}
              </a>

              <a
                href={CV_BY_LANG[language] || CV_EN}
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 text-center"
              >
                {t.downloadCV}
              </a>
            </div>
          </div>

          <GlassCard className="p-4 max-w-xs mx-auto">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-lg border border-white/10">
              <img
                src={Foto}
                alt="Xavi Algarra"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <h3 className="mt-4 font-display font-bold text-lg text-foreground">
              Xavi Algarra
            </h3>
            <p className="font-mono text-xs text-primary mt-1">
              {t.subtitle}
            </p>
          </GlassCard>
        </div>
      </div>
    </MotionSection>
  );
};
