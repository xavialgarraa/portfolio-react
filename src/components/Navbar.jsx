import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { translations } from "../translations/TranslationNavbar";
import { useLanguage } from "../context/LanguageContext";

const SELECT =
  "rounded-sm border border-white/40 bg-pitch px-2 py-1 text-sm font-medium text-white hover:border-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  const { language, changeLanguage } = useLanguage();

  useEffect(() => {
    const storedLang = localStorage.getItem("lang");
    if (storedLang) changeLanguage(storedLang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const d = document.documentElement;
      const max = d.scrollHeight - d.clientHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scrollspy: la sección que cruza el centro de la pantalla queda marcada en el menú
  useEffect(() => {
    const els = ["hero", "about", "projects", "experience", "stack", "contact"]
      .map((i) => document.getElementById(i))
      .filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id === "hero" ? "" : e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const t = translations[language];
  const base = import.meta.env.BASE_URL;
  const navItems = [
    { id: "about", name: t.about, href: `${base}#about` },
    { id: "projects", name: t.projects, href: `${base}#projects` },
    { id: "experience", name: t.experience, href: `${base}#experience` },
    { id: "stack", name: t.stack, href: `${base}#stack` },
    { id: "contact", name: t.contact, href: `${base}#contact` },
  ];

  const langSelect = (
    <select
      value={language}
      onChange={(e) => changeLanguage(e.target.value)}
      aria-label="Language"
      className={SELECT}
    >
      <option value="ca">CAT</option>
      <option value="es">ESP</option>
      <option value="en">ENG</option>
    </select>
  );

  return (
    <nav className="fixed top-0 z-40 w-full border-b border-white/15 bg-pitch text-white">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-white/80"
        style={{ transform: `scaleX(${progress})` }}
      />
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <a href={`${base}#hero`} className="font-display text-lg font-bold">
          Xavi Algarra
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              data-active={active === item.id}
              className="nav-link text-white/85 transition-colors hover:text-white data-[active=true]:text-white"
            >
              {item.name}
            </a>
          ))}
          <ThemeToggle className="text-white/85 hover:text-white" />
          {langSelect}
        </div>

        {/* Móvil: el selector de idioma queda siempre visible, fuera del menú */}
        <div className="relative z-50 flex items-center gap-2 md:hidden">
          {langSelect}
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="p-2 text-white"
            aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div
          className={cn(
            "fixed inset-0 z-40 flex h-screen w-full flex-col justify-center bg-pitch px-8",
            "transition-opacity duration-200 md:hidden",
            isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
          )}
        >
          <div className="flex flex-col gap-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="border-b border-white/20 pb-3 font-display text-3xl font-bold"
              >
                {item.name}
              </a>
            ))}
            <div className="flex items-center gap-4 pt-2">
              <ThemeToggle className="text-white" onClickOutside={() => setIsMenuOpen(false)} />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
