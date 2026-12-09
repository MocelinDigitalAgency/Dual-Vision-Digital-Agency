import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/agencyData';
import { SectionBreadcrumb } from './SectionBreadcrumb';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

export function Services() {
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="servicos"
      className="py-20 sm:py-28 border-t border-[#6B0F26]/12 dark:border-white/[0.07]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <SectionBreadcrumb currentLabel={t.services.kicker} />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9A6B10] dark:text-[#D4AF37] mb-3">
              {t.services.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#24060D] dark:text-[#FAF7F5]">
              {t.services.title}
            </h2>
          </div>

          <a
            href="#contato"
            className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-md border border-[#6B0F26]/20 dark:border-white/[0.12] text-[#6B0F26] dark:text-[#F3D36B] hover:border-[#D4AF37] transition-colors self-start lg:self-end shrink-0"
          >
            <span>{t.services.topCta}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {t.services.items.map((service, idx) => {
            const isWide = service.featured ?? (idx === 0 || idx === 3);
            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`group relative rounded-xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden transition-shadow ${
                  isWide ? 'lg:col-span-2 surface-card-featured' : 'lg:col-span-1 surface-card'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="text-xs font-numeric font-bold text-[#9A6B10] dark:text-[#F3D36B]">
                      {service.number}.
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B0F26]/75 dark:text-[#FAF7F5]/55">
                      {service.subtitle}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold text-[#24060D] dark:text-[#FAF7F5] mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#24060D]/75 dark:text-[#FAF7F5]/70 mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-2 mb-7">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13px] text-[#24060D]/80 dark:text-[#FAF7F5]/80"
                      >
                        <Check className="w-4 h-4 text-[#9A6B10] dark:text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#6B0F26]/10 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11.5px] text-[#24060D]/55 dark:text-[#FAF7F5]/50">
                    {t.services.cardFooterNote}
                  </span>
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#6B0F26] dark:text-[#F3D36B] hover:text-[#9A6B10] dark:hover:text-white transition-colors"
                  >
                    <span>{t.services.cardCta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
