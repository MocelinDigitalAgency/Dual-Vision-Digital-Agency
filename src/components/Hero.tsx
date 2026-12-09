import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { buildWhatsAppUrl, IMAGES } from '../data/agencyData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

interface HeroProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Hero({ theme, onToggleTheme }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="inicio"
      className="pt-8 sm:pt-12 pb-16 sm:pb-20 border-b border-[#6B0F26]/12 dark:border-white/[0.08]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 sm:mb-12 border-b border-[#6B0F26]/12 dark:border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] text-[#24060D]/70 dark:text-[#FAF7F5]/65">
            <span className="font-semibold text-[#6B0F26] dark:text-[#F3D36B]">
              {t.hero.city}
            </span>
            <span aria-hidden="true" className="text-[#24060D]/30 dark:text-[#FAF7F5]/30">
              ·
            </span>
            <span>{t.hero.tagline}</span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`${t.hero.themeAriaPrefix} ${
              theme === 'dark' ? t.hero.themeDark : t.hero.themeLight
            })`}
            className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-md border border-[#6B0F26]/15 dark:border-[#D4AF37]/30 bg-white/80 dark:bg-white/[0.04] text-[#6B0F26] dark:text-[#F3D36B] hover:border-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5" />
            ) : (
              <Moon className="w-3.5 h-3.5" />
            )}
            <span>{theme === 'dark' ? t.hero.themeLight : t.hero.themeDark}</span>
          </button>
        </div>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-[clamp(1.75rem,3vw,2.65rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#24060D] dark:text-[#FAF7F5] mb-8 sm:mb-10"
        >
          <span className="block">{t.hero.h1Line1}</span>
          <span className="block mt-1">
            {t.hero.h1Line2Prefix}{' '}
            <span className="gold-metallic-text">{t.hero.h1Highlight}</span>
          </span>
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6 flex flex-col justify-between gap-8"
          >
            <p className="text-base sm:text-lg leading-relaxed text-[#24060D]/75 dark:text-[#FAF7F5]/75">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={buildWhatsAppUrl(t.hero.primaryWhatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3.5 rounded-md gold-metallic-bg text-[#1A050A] hover:brightness-105 transition-all shadow-sm"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-3.5 rounded-md border border-[#6B0F26]/25 dark:border-white/[0.15] text-[#6B0F26] dark:text-[#FAF7F5] hover:border-[#D4AF37] hover:text-[#9A6B10] dark:hover:text-[#F3D36B] transition-colors"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#6B0F26]/15 dark:border-white/[0.1] bg-[#16060B] aspect-[16/10] shadow-xl">
              <img
                src={IMAGES.hero}
                alt={t.hero.imageAlt}
                className="w-full h-full object-cover object-center opacity-95"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#110308] via-[#110308]/25 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F3D36B]">
                    {t.hero.imageKicker}
                  </p>
                  <p className="text-sm sm:text-base font-display font-medium text-[#FAF7F5] mt-1">
                    {t.hero.imageCaption}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#FAF7F5]/75 shrink-0 hidden sm:inline">
                  {t.hero.imageLocation}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-14 sm:mt-16 pt-8 sm:pt-10 border-t border-[#6B0F26]/12 dark:border-white/[0.08]">
          {t.hero.stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl sm:text-3xl font-numeric font-bold gold-metallic-text">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-[#24060D] dark:text-[#FAF7F5] mt-1">
                {stat.label}
              </div>
              <div className="text-xs text-[#24060D]/60 dark:text-[#FAF7F5]/55 leading-relaxed mt-1">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
