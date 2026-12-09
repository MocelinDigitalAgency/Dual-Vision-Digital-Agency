import { motion, useReducedMotion } from 'framer-motion';
import { SectionBreadcrumb } from './SectionBreadcrumb';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

export function Testimonials() {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="depoimentos"
      className="py-20 sm:py-28 border-t border-[#6B0F26]/12 dark:border-white/[0.07] bg-[#F5ECE8] dark:bg-[#140409]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <SectionBreadcrumb currentLabel={t.testimonials.kicker} />

        <div className="max-w-2xl mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9A6B10] dark:text-[#D4AF37] mb-3">
            {t.testimonials.kicker}
          </p>
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#24060D] dark:text-[#FAF7F5]">
            {t.testimonials.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.testimonials.items.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="surface-card rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A6B10] dark:text-[#F3D36B] mb-4">
                  {item.service} · {item.city}
                </p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#24060D]/80 dark:text-[#FAF7F5]/80">
                  “{item.quote}”
                </p>
              </div>

              <footer className="pt-4 border-t border-[#6B0F26]/10 dark:border-white/[0.08]">
                <cite className="not-italic text-sm font-semibold text-[#24060D] dark:text-[#FAF7F5] block">
                  {item.author}
                </cite>
                <span className="text-xs text-[#24060D]/60 dark:text-[#FAF7F5]/55 block mt-0.5">
                  {item.role} · {item.company}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
