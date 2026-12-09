import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

function BrandMark({ mark }: { mark: 'diamond' | 'crest' | 'shield' | 'arch' | 'frame' | 'compass' }) {
  switch (mark) {
    case 'diamond':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path
            d="M12 3L21 12L12 21L3 12L12 3Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'crest':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path
            d="M5 17V7L12 4L19 7V17L12 20L5 17Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M9 11.5L12 9L15 11.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path
            d="M12 3L19 6V12C19 16.5 15.8 19.6 12 21C8.2 19.6 5 16.5 5 12V6L12 3Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M12 7V16" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path
            d="M5 20V11C5 7.13 8.13 4 12 4C15.87 4 19 7.13 19 11V20"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M9 20V12C9 10.34 10.34 9 12 9C13.66 9 15 10.34 15 12V20" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'frame':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.4" />
          <path d="M8.5 15.5L15.5 8.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'compass':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.4" />
          <path d="M15 9L13.5 13.5L9 15L10.5 10.5L15 9Z" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
  }
}

export function ClientMarquee() {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const clients = t.marquee.clients;

  return (
    <section
      aria-label={t.marquee.ariaLabel}
      className="py-10 border-y border-[#6B0F26]/12 dark:border-white/[0.07] bg-[#F5ECE8]/75 dark:bg-[#110308] overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 mb-6 flex items-center justify-between gap-4">
        <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6B0F26]/75 dark:text-[#FAF7F5]/55">
          {t.marquee.headingPrefix}{' '}
          <span className="text-[#9A6B10] dark:text-[#F3D36B]">Dual Vision Digital Agency</span>
        </p>
        <div className="hidden sm:block h-px flex-1 bg-gradient-to-r from-[#D4AF37]/35 to-transparent" />
      </div>

      {prefersReducedMotion ? (
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-wrap gap-3">
          {clients.map((client) => (
            <div
              key={client.id}
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg border border-[#6B0F26]/12 dark:border-white/[0.08] bg-white/80 dark:bg-[#16060B]/90"
            >
              <span className="text-[#9A6B10] dark:text-[#D4AF37]">
                <BrandMark mark={client.mark} />
              </span>
              <div className="text-start">
                <p className="text-[13px] font-semibold text-[#24060D] dark:text-[#FAF7F5] leading-tight">
                  {client.name}
                </p>
                <p className="text-[11px] text-[#24060D]/55 dark:text-[#FAF7F5]/50 leading-tight mt-0.5">
                  {client.segment}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative flex overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#F5ECE8] dark:from-[#110308] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#F5ECE8] dark:from-[#110308] to-transparent" />

          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
            className="flex shrink-0 items-center gap-5 pr-5"
          >
            {[...clients, ...clients].map((client, idx) => (
              <div
                key={`${client.id}-${idx}`}
                className="flex items-center gap-3 px-4 py-2.5 rounded-lg border border-[#6B0F26]/12 dark:border-white/[0.08] bg-white/85 dark:bg-[#16060B]/90 shrink-0 hover:border-[#D4AF37]/50 transition-colors"
              >
                <span className="text-[#9A6B10] dark:text-[#D4AF37]">
                  <BrandMark mark={client.mark} />
                </span>
                <div className="text-start">
                  <p className="text-[13px] font-semibold text-[#24060D] dark:text-[#FAF7F5] whitespace-nowrap leading-tight">
                    {client.name}
                  </p>
                  <p className="text-[11px] text-[#24060D]/55 dark:text-[#FAF7F5]/50 whitespace-nowrap leading-tight mt-0.5">
                    {client.segment}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      )}
    </section>
  );
}
