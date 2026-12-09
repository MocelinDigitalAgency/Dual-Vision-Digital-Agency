import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/agencyData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

export function FloatingWhatsApp() {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <div className="fixed bottom-5 end-5 z-40 flex flex-col items-end gap-2">
      {hovered && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden sm:block px-3.5 py-2 rounded-lg bg-[#16060B] dark:bg-[#24060D] border border-[#D4AF37]/40 text-[#FAF7F5] text-xs shadow-xl whitespace-nowrap"
        >
          <span className="font-semibold text-[#F3D36B]">
            {t.floating.tooltipHighlight}
          </span>{' '}
          · {t.floating.tooltipSuffix}
        </motion.div>
      )}

      <div className="relative">
        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0, 0.45] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full bg-[#D4AF37]/50 pointer-events-none"
          />
        )}

        <a
          href={buildWhatsAppUrl(t.floating.message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.floating.ariaLabel}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative overflow-hidden inline-flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-full gold-metallic-bg text-[#1A050A] font-semibold text-xs sm:text-sm shadow-2xl hover:brightness-105 transition-all"
        >
          <span
            aria-hidden="true"
            className="whatsapp-shine-effect pointer-events-none absolute top-0 -left-12 w-10 h-full bg-white/45 blur-[1px]"
          />
          <MessageCircle className="w-4 h-4 shrink-0 relative z-10" />
          <span className="relative z-10 whitespace-nowrap">
            {t.floating.ctaLabel}
          </span>
        </a>
      </div>
    </div>
  );
}
