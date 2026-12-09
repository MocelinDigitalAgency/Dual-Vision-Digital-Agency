import { Instagram, Moon, Sun } from 'lucide-react';
import {
  buildWhatsAppUrl,
  INSTAGRAM_URL,
  LOGO_URL,
  WHATSAPP_DISPLAY,
} from '../data/agencyData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

interface FooterProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#6B0F26]/15 dark:border-white/[0.08] py-12 bg-[#FCF9F7] dark:bg-[#0B0205]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#6B0F26]/12 dark:border-white/[0.08]">
          <div className="flex items-start gap-3.5 max-w-md">
            <img
              src={LOGO_URL}
              alt="Dual Vision Digital Agency"
              className="h-10 w-10 rounded-full object-cover object-center border border-[#D4AF37]/50 shrink-0"
            />
            <div>
              <p className="font-display font-bold text-base text-[#24060D] dark:text-[#FAF7F5]">
                Dual Vision Digital Agency
              </p>
              <p className="text-xs text-[#24060D]/65 dark:text-[#FAF7F5]/60 leading-relaxed mt-1">
                {t.footer.summary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            <nav
              aria-label={t.footer.navAria}
              className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#24060D]/75 dark:text-[#FAF7F5]/75"
            >
              {t.nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#6B0F26] dark:hover:text-[#F3D36B] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="@dualvision.digitalagency"
                className="w-8 h-8 rounded-md border border-[#6B0F26]/15 dark:border-white/[0.12] flex items-center justify-center text-[#6B0F26] dark:text-[#F3D36B] hover:border-[#D4AF37] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={
                  theme === 'dark' ? t.footer.themeToLight : t.footer.themeToDark
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md border border-[#6B0F26]/15 dark:border-white/[0.12] text-[#6B0F26] dark:text-[#F3D36B] hover:border-[#D4AF37] transition-colors cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5" />
                ) : (
                  <Moon className="w-3.5 h-3.5" />
                )}
                <span>
                  {theme === 'dark' ? t.footer.themeLightLabel : t.footer.themeDarkLabel}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#24060D]/55 dark:text-[#FAF7F5]/55">
          <p>
            © <span className="font-numeric">{currentYear}</span> {t.footer.copyrightSuffix}
          </p>

          <div className="flex items-center gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#6B0F26] dark:hover:text-[#F3D36B] transition-colors font-numeric"
            >
              WhatsApp: {WHATSAPP_DISPLAY}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#6B0F26] dark:hover:text-[#F3D36B] transition-colors"
            >
              @dualvision.digitalagency
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
