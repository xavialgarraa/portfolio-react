import CV_CA from "../assets/cv-ca.pdf";
import CV_ES from "../assets/cv-es.pdf";
import CV_EN from "../assets/cv-en.pdf";
import Foto from "../assets/xavi.jpg";
import { translationsAboutMe } from "../translations/TranslationAboutMe";
import { useLanguage } from "../context/LanguageContext";
import { SectionHead } from "./SectionHead";

const CV_BY_LANG = { ca: CV_CA, es: CV_ES, en: CV_EN };

export const AboutMe = () => {
  const { language } = useLanguage();
  const t = translationsAboutMe[language];

  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHead title={t.heading} />

        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[1.5fr_1fr]">
          <div className="space-y-5">
            <h3 className="text-2xl font-bold">{t.subtitle}</h3>
            <p className="text-lg leading-relaxed text-muted-foreground">{t.paragraph1}</p>
            <p className="text-lg leading-relaxed text-muted-foreground">{t.paragraph2}</p>

            <div className="flex flex-col gap-3 pt-4 sm:flex-row">
              <a href="#contact" className="cosmic-button text-center">
                {t.contact}
              </a>
              <a
                href={CV_BY_LANG[language] || CV_EN}
                className="rounded-sm border border-foreground px-5 py-2.5 text-center font-mono text-xs font-medium uppercase tracking-wide transition-colors hover:bg-foreground hover:text-background"
              >
                {t.downloadCV}
              </a>
            </div>
          </div>

          <figure className="max-w-xs">
            <div className="aspect-[4/5] w-full overflow-hidden border border-border">
              <img
                src={Foto}
                alt="Xavi Algarra"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Xavi Algarra · Barcelona
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
