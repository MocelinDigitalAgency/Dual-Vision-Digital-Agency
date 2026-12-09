import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { buildWhatsAppUrl, LOGO_URL } from '../data/agencyData';
import { LANGUAGE_OPTIONS, useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langContainerRef = useRef<HTMLDivElement>(null);
  const { lang, setLang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const activeLangOption =
    LANGUAGE_OPTIONS.find((item) => item.code === lang) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        langContainerRef.current &&
        !langContainerRef.current.contains(event.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#6B0F26]/12 dark:border-white/[0.08] bg-[#FCF9F7]/92 dark:bg-[#0E0306]/92 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#inicio"
          className="flex items-center gap-3 shrink-0 focus-visible:outline-none"
        >
          <img
            src={LOGO_URL}
            alt="Dual Vision Digital Agency"
            className="h-9 w-9 rounded-full object-cover object-center border border-[#D4AF37]/50 shrink-0"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-[15px] tracking-tight text-[#24060D] dark:text-[#FAF7F5] whitespace-nowrap">
              Dual Vision
            </span>
            <span className="text-[10px] tracking-[0.18em] uppercase text-[#9A6B10] dark:text-[#F3D36B] font-semibold mt-0.5 whitespace-nowrap">
              Digital Agency
            </span>
          </div>
        </a>

        <nav
          aria-label={t.nav.primaryAria}
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {t.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] font-medium text-[#24060D]/75 dark:text-[#FAF7F5]/75 hover:text-[#6B0F26] dark:hover:text-[#F3D36B] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <div ref={langContainerRef} className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              aria-label={t.nav.switchLanguageLabel}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-2 rounded-md border border-[#6B0F26]/15 dark:border-white/[0.14] bg-white/85 dark:bg-white/[0.04] text-[#24060D] dark:text-[#FAF7F5] hover:border-[#D4AF37]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-[#9A6B10] dark:text-[#F3D36B]" />
              <span>{activeLangOption.short}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#24060D]/55 dark:text-[#FAF7F5]/55 transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  role="listbox"
                  aria-label={t.nav.languageMenuTitle}
                  className="absolute end-0 mt-2 w-60 max-h-80 overflow-y-auto rounded-xl border border-[#6B0F26]/15 dark:border-white/[0.12] bg-white dark:bg-[#16060B] shadow-2xl p-1.5 z-50"
                >
                  <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9A6B10] dark:text-[#D4AF37] border-b border-[#6B0F26]/10 dark:border-white/[0.06] mb-1">
                    {t.nav.languageMenuTitle}
                  </div>
                  {LANGUAGE_OPTIONS.map((option) => {
                    const isActive = option.code === lang;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onClick={() => {
                          setLang(option.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-start text-xs transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#6B0F26]/10 dark:bg-[#D4AF37]/15 text-[#6B0F26] dark:text-[#F3D36B] font-semibold'
                            : 'text-[#24060D]/80 dark:text-[#FAF7F5]/80 hover:bg-[#FCF9F7] dark:hover:bg-white/[0.05]'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-[11px] font-bold opacity-75 w-6 shrink-0">
                            {option.short}
                          </span>
                          <span className="truncate">{option.nativeName}</span>
                        </div>
                        {isActive && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href={buildWhatsAppUrl(t.hero.primaryWhatsappMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center text-[13px] font-semibold px-4 py-2 rounded-md gold-metallic-bg text-[#1A050A] hover:brightness-105 transition-all whitespace-nowrap shrink-0 shadow-sm"
          >
            {t.nav.cta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="md:hidden p-2 rounded-md border border-[#6B0F26]/15 dark:border-white/[0.12] text-[#24060D] dark:text-[#FAF7F5] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-[#6B0F26]/12 dark:border-white/[0.08] bg-[#FCF9F7] dark:bg-[#140409]"
          >
            <nav
              aria-label={t.nav.mobileAria}
              className="max-w-[1200px] mx-auto px-5 py-4 flex flex-col gap-1"
            >
              {t.nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-sm font-medium text-[#24060D]/85 dark:text-[#FAF7F5]/85 hover:text-[#6B0F26] dark:hover:text-[#F3D36B] border-b border-[#6B0F26]/10 dark:border-white/[0.06]"
                >
                  {link.label}
                </a>
              ))}

              <div className="flex items-center justify-between pt-3 pb-2">
                <span className="text-xs font-medium text-[#24060D]/60 dark:text-[#FAF7F5]/60">
                  {t.nav.readingMode}:{' '}
                  <strong className="text-[#24060D] dark:text-[#FAF7F5]">
                    {theme === 'dark' ? t.nav.darkName : t.nav.lightName}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={
                    theme === 'dark' ? t.footer.themeToLight : t.footer.themeToDark
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md border border-[#6B0F26]/20 dark:border-[#D4AF37]/35 text-[#6B0F26] dark:text-[#F3D36B] cursor-pointer"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-3.5 h-3.5" />
                  ) : (
                    <Moon className="w-3.5 h-3.5" />
                  )}
                  <span>{theme === 'dark' ? t.hero.themeLight : t.hero.themeDark}</span>
                </button>
              </div>

              <a
                href={buildWhatsAppUrl(t.hero.primaryWhatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 text-center text-sm font-semibold px-4 py-3 rounded-md gold-metallic-bg text-[#1A050A]"
              >
                {t.nav.mobileCta}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
