import { Send, Linkedin, Instagram, Github, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { translationsContact } from "../translations/TranslationContact";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

const FIELD =
  "w-full rounded-sm border border-border bg-card px-4 py-2.5 transition-[border-color,box-shadow] duration-200 text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary";

const SOCIALS = [
  { href: "https://www.linkedin.com/in/xavialgarra/", label: "LinkedIn", icon: <Linkedin className="h-4 w-4" /> },
  { href: "https://github.com/xavialgarraa", label: "GitHub", icon: <Github className="h-4 w-4" /> },
  { href: "https://www.instagram.com/algarraxavi/", label: "Instagram", icon: <Instagram className="h-4 w-4" /> },
  { href: "https://wa.me/34627503320", label: "WhatsApp", icon: <MessageCircle className="h-4 w-4" /> },
];

export const Contact = () => {
  const [mensaje, setMensaje] = useState("");
  const { language } = useLanguage();
  const t = translationsContact[language];

  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.split("?")[1]);
    const mensajePredefinido = params.get("message");
    if (mensajePredefinido) setMensaje(mensajePredefinido);
  }, []);

  return (
    <Section id="contact" title={t.heading} description={t.intro}>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal
            as="form"
            action="https://formspree.io/f/mrbkovvn"
            method="POST"
            className="space-y-5"
          >
            <div className="group flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-muted-foreground transition-colors group-focus-within:text-primary">
                {t.form.name}
              </label>
              <input id="name" type="text" name="name" required placeholder={t.form.namePlaceholder} className={FIELD} />
            </div>

            <div className="group flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-muted-foreground transition-colors group-focus-within:text-primary">
                {t.form.email}
              </label>
              <input id="email" type="email" name="email" required placeholder={t.form.emailPlaceholder} className={FIELD} />
            </div>

            <div className="group flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-muted-foreground transition-colors group-focus-within:text-primary">
                {t.form.message}
              </label>
              <textarea
                id="message"
                name="message"
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                rows={5}
                required
                placeholder={t.form.messagePlaceholder}
                className={`${FIELD} resize-none`}
              />
            </div>

            <button type="submit" className="cosmic-button group inline-flex items-center gap-2">
              {t.form.submit} <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </Reveal>

          <Reveal delay={140} className="space-y-8">
            <div>
              <p className="mb-2 text-sm font-medium text-muted-foreground transition-colors group-focus-within:text-primary">
                {t.direct.text}
              </p>
              <a
                href="mailto:xavialgarraperez@gmail.com"
                className="break-all text-lg font-medium text-primary underline underline-offset-4"
              >
                xavialgarraperez@gmail.com
              </a>
            </div>

            <ul className="border-t border-border">
              {SOCIALS.map(({ href, label, icon }) => (
                <li key={label} className="border-b border-border">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-3 font-medium transition-colors hover:text-primary"
                  >
                    {label}
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
    </Section>
  );
};
