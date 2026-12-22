import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { translations } from "../translations/TranslationNavbar";
import { useLanguage } from "../context/LanguageContext";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, changeLanguage } = useLanguage();

  useEffect(() => {
    const storedLang = localStorage.getItem("lang");
    if (storedLang) changeLanguage(storedLang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const t = translations[language];
  const base = import.meta.env.BASE_URL;
  const navItems = [
    { name: t.about, href: `${base}#about` },
    { name: t.projects, href: `${base}#projects` },
    { name: t.experience, href: `${base}#experience` },
    { name: t.stack, href: `${base}#stack` },
    { name: t.contact, href: `${base}#contact` },
  ];

  const handleLangChange = (e) => changeLanguage(e.target.value);

  return (
    <nav className="fixed top-0 z-40 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <a
          href={`${base}#hero`}
          className="font-display text-lg font-bold tracking-tight text-foreground"
        >
          Xavi Algarra
        </a>

        {/* Escritorio */}
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="nav-link text-foreground/80 transition-colors hover:text-primary"
            >
              {item.name}
            </a>
          ))}
          <ThemeToggle />
          <select
            value={language}
            onChange={handleLangChange}
            aria-label="Language"
            className="rounded-sm border border-border bg-transparent px-2 py-1 font-mono text-xs text-foreground hover:border-primary"
          >
            <option value="ca">CAT</option>
            <option value="es">ESP</option>
            <option value="en">ENG</option>
          </select>
        </div>

        {/* Botón móvil */}
        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="z-50 p-2 text-foreground md:hidden"
          aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Menú móvil */}
        <div
          className={cn(
            "fixed inset-0 z-40 flex h-screen w-full flex-col justify-center bg-background px-8",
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
                className="border-b border-border pb-3 font-display text-3xl font-bold tracking-tight text-foreground"
              >
                {item.name}
              </a>
            ))}
            <div className="flex items-center gap-4 pt-2">
              <ThemeToggle onClickOutside={() => setIsMenuOpen(false)} />
              <select
                value={language}
                onChange={handleLangChange}
                aria-label="Language"
                className="rounded-sm border border-border bg-transparent px-2 py-1 font-mono text-sm text-foreground"
              >
                <option value="ca">CAT</option>
                <option value="es">ESP</option>
                <option value="en">ENG</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
