import { motion, useReducedMotion } from 'framer-motion';
import { Award, Headphones, ShieldCheck } from 'lucide-react';
import { SectionBreadcrumb } from './SectionBreadcrumb';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

const BADGE_ICONS = {
  'secure-payment': ShieldCheck,
  'support-12h': Headphones,
  'satisfaction-guarantee': Award,
} as const;

export function TrustBadges() {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="garantias"
      className="py-16 sm:py-24 border-t border-[#6B0F26]/12 dark:border-white/[0.07]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <SectionBreadcrumb currentLabel={t.trust.kicker} />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9A6B10] dark:text-[#D4AF37] mb-3">
              {t.trust.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#24060D] dark:text-[#FAF7F5]">
              {t.trust.title}
            </h2>
          </div>
          <p className="text-sm text-[#24060D]/70 dark:text-[#FAF7F5]/65 max-w-md">
            {t.trust.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.trust.badges.map((badge, index) => {
            const Icon = BADGE_ICONS[badge.id];
            return (
              <motion.div
                key={badge.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="surface-card rounded-xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-lg bg-[#6B0F26]/10 dark:bg-[#D4AF37]/15 text-[#6B0F26] dark:text-[#F3D36B] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" strokeWidth={1.7} />
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A6B10] dark:text-[#D4AF37] mb-1.5">
                    {badge.subtitle}
                  </p>
                  <h3 className="text-lg font-semibold text-[#24060D] dark:text-[#FAF7F5] mb-3">
                    {badge.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#24060D]/75 dark:text-[#FAF7F5]/70">
                    {badge.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
