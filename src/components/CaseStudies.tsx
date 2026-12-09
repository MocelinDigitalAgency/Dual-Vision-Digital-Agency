import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/agencyData';
import { SectionBreadcrumb } from './SectionBreadcrumb';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

export function CaseStudies() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const cases = t.caseStudies.items;
  const active = cases[activeIndex] ?? cases[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + cases.length) % cases.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % cases.length);
  };

  return (
    <section
      id="estudos-de-caso"
      className="py-20 sm:py-28 border-t border-[#6B0F26]/12 dark:border-white/[0.07]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <SectionBreadcrumb currentLabel={t.caseStudies.kicker} />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9A6B10] dark:text-[#D4AF37] mb-3">
              {t.caseStudies.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#24060D] dark:text-[#FAF7F5]">
              {t.caseStudies.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start lg:self-end">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t.caseStudies.prevAria}
              className="w-10 h-10 rounded-md border border-[#6B0F26]/15 dark:border-white/[0.12] flex items-center justify-center text-[#24060D]/75 dark:text-[#FAF7F5]/75 hover:border-[#D4AF37]/60 hover:text-[#6B0F26] dark:hover:text-[#F3D36B] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={t.caseStudies.nextAria}
              className="w-10 h-10 rounded-md border border-[#6B0F26]/15 dark:border-white/[0.12] flex items-center justify-center text-[#24060D]/75 dark:text-[#FAF7F5]/75 hover:border-[#D4AF37]/60 hover:text-[#6B0F26] dark:hover:text-[#F3D36B] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label={t.caseStudies.tabListAria}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6"
        >
          {cases.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`p-4 rounded-xl text-start transition-all border cursor-pointer ${
                  isSelected
                    ? 'surface-card-featured border-[#6B0F26]/40 dark:border-[#D4AF37]/50'
                    : 'surface-card opacity-85 hover:opacity-100 hover:border-[#6B0F26]/25 dark:hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-numeric font-bold text-[#9A6B10] dark:text-[#F3D36B]">
                    {item.number}.
                  </span>
                  <span className="text-[11px] text-[#24060D]/55 dark:text-[#FAF7F5]/55">
                    {item.segment}
                  </span>
                </div>
                <p className="text-[15px] font-semibold text-[#24060D] dark:text-[#FAF7F5]">
                  {item.client}
                </p>
                <p className="text-xs text-[#6B0F26] dark:text-[#F3D36B] font-medium mt-1">
                  {item.headlineMetric}
                </p>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${lang}-${active.id}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="surface-card rounded-2xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative bg-[#16060B] min-h-[260px] lg:min-h-[420px]">
                <img
                  src={active.image}
                  alt={`${active.client} — ${active.segment}`}
                  className="w-full h-full object-cover object-center opacity-95"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#110308] via-[#110308]/35 to-transparent"
                />
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F3D36B] mb-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{active.deliveryTime}</span>
                  </div>
                  <p className="text-lg font-display font-semibold text-[#FAF7F5] leading-snug">
                    {active.client}
                  </p>
                  <p className="text-xs text-[#FAF7F5]/70 mt-1">{active.location}</p>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6B10] dark:text-[#D4AF37]">
                      {t.caseStudies.caseLabel} {active.number} · {active.segment}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-[#24060D] dark:text-[#FAF7F5] leading-snug mb-6">
                    {active.headline}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B0F26] dark:text-[#F3D36B] mb-2">
                        {t.caseStudies.problemHeading}
                      </h4>
                      <p className="text-[13.5px] leading-relaxed text-[#24060D]/75 dark:text-[#FAF7F5]/70">
                        {active.problem}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A6B10] dark:text-[#D4AF37] mb-2">
                        {t.caseStudies.solutionHeading}
                      </h4>
                      <p className="text-[13.5px] leading-relaxed text-[#24060D]/75 dark:text-[#FAF7F5]/70">
                        {active.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#24060D]/60 dark:text-[#FAF7F5]/55 mb-2.5">
                      {t.caseStudies.implementedHeading}
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {active.deliverables.map((del) => (
                        <li
                          key={del}
                          className="flex items-start gap-2 text-xs text-[#24060D]/80 dark:text-[#FAF7F5]/80 p-2.5 rounded-lg bg-[#FCF9F7] dark:bg-white/[0.03] border border-[#6B0F26]/10 dark:border-white/[0.06]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6B10] dark:text-[#F3D36B] shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#6B0F26]/12 dark:border-white/[0.08]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B0F26] dark:text-[#F3D36B] mb-3">
                    {t.caseStudies.resultsHeading}
                  </p>
                  <p className="text-xs text-[#24060D]/70 dark:text-[#FAF7F5]/65 mb-5">
                    {active.resultsSummary}
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {active.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="text-2xl sm:text-3xl font-numeric font-extrabold gold-metallic-text">
                          {metric.value}
                        </div>
                        <div className="text-[11.5px] text-[#24060D]/65 dark:text-[#FAF7F5]/60 leading-snug mt-1">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <a
                    href={buildWhatsAppUrl(
                      t.caseStudies.ctaWhatsappTemplate.replace('{client}', active.client)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-md gold-metallic-bg text-[#1A050A] hover:brightness-105 transition-all"
                  >
                    <span>{t.caseStudies.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
