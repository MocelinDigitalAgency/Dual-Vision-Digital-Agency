import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/agencyData';
import { SectionBreadcrumb } from './SectionBreadcrumb';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

export function AboutAndDifferentials() {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="sobre"
      className="py-20 sm:py-28 border-t border-[#6B0F26]/12 dark:border-white/[0.07] bg-[#F5ECE8] dark:bg-[#140409]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <SectionBreadcrumb currentLabel={t.about.kicker} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9A6B10] dark:text-[#D4AF37] mb-3">
              {t.about.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#24060D] dark:text-[#FAF7F5] mb-6">
              {t.about.title}
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-[#24060D]/75 dark:text-[#FAF7F5]/75 mb-4">
              {t.about.paragraph1Prefix}
              <strong className="font-semibold text-[#6B0F26] dark:text-[#F3D36B]">
                {t.about.paragraph1Brand}
              </strong>
              {t.about.paragraph1Suffix}
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-[#24060D]/70 dark:text-[#FAF7F5]/65 mb-8">
              {t.about.paragraph2}
            </p>

            <a
              href={buildWhatsAppUrl(t.about.ctaWhatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-3 rounded-md bordo-cta-bg text-white hover:brightness-110 transition-all shadow-sm"
            >
              <span>{t.about.cta}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#6B0F26]/12 dark:divide-white/[0.08] border-y border-[#6B0F26]/12 dark:border-white/[0.08]">
            {t.about.differentials.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
              >
                <div className="sm:col-span-2 text-xs font-numeric font-bold text-[#9A6B10] dark:text-[#F3D36B] pt-1">
                  {item.number}.
                </div>
                <div className="sm:col-span-10">
                  <h3 className="text-base sm:text-lg font-semibold text-[#24060D] dark:text-[#FAF7F5] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#24060D]/70 dark:text-[#FAF7F5]/65">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
