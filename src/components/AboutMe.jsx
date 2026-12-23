import CV_CA from "../assets/cv-ca.pdf";
import CV_ES from "../assets/cv-es.pdf";
import CV_EN from "../assets/cv-en.pdf";
import Foto from "../assets/orla.jpg";
import { translationsAboutMe } from "../translations/TranslationAboutMe";
import { useLanguage } from "../context/LanguageContext";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

const CV_BY_LANG = { ca: CV_CA, es: CV_ES, en: CV_EN };

export const AboutMe = () => {
  const { language } = useLanguage();
  const t = translationsAboutMe[language];

  return (
    <Section id="about" title={t.heading}>
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5">
          <h3 className="text-2xl font-bold">{t.subtitle}</h3>
          <Reveal as="p" className="text-lg leading-relaxed text-muted-foreground">{t.paragraph1}</Reveal>
          <Reveal as="p" delay={90} className="text-lg leading-relaxed text-muted-foreground">{t.paragraph2}</Reveal>

          <Reveal delay={180} className="flex flex-col gap-3 pt-3 sm:flex-row">
            <a href="#contact" className="cosmic-button text-center">
              {t.contact}
            </a>
            <a
              href={CV_BY_LANG[language] || CV_EN}
              className="rounded-sm border border-foreground px-5 py-2.5 text-center font-semibold transition-colors hover:bg-foreground hover:text-background"
            >
              {t.downloadCV}
            </a>
          </Reveal>
        </div>

        <Reveal variant="wipe" delay={120} className="aspect-[4/5] w-full max-w-xs overflow-hidden border border-border">
          <img src={Foto} alt="Xavi Algarra, graduación UPF" loading="lazy" className="h-full w-full object-cover object-top" />
        </Reveal>
      </div>
    </Section>
  );
};
