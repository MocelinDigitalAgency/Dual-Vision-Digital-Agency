import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Plus, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/agencyData';
import { SectionBreadcrumb } from './SectionBreadcrumb';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

export function Pricing() {
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const selectedPlan = t.pricing.plans.find((p) => p.id === selectedPlanId) ?? null;
  const selectedAddons = t.pricing.additionalServices.filter((addon) =>
    selectedAddonIds.includes(addon.id)
  );

  const togglePlan = (id: string) => {
    setSelectedPlanId((prev) => (prev === id ? null : id));
  };

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildCombinedQuoteMessage = () => {
    const addonNames = selectedAddons
      .map((a) => `${a.name} (${a.priceRange})`)
      .join(', ');

    if (selectedPlan && selectedAddons.length > 0) {
      return t.pricing.addonsQuoteWithPlanTemplate
        .replace('{plan}', `${selectedPlan.name} (${selectedPlan.priceRange})`)
        .replace('{addons}', addonNames);
    }

    if (selectedAddons.length > 0) {
      return t.pricing.addonsQuoteOnlyTemplate.replace('{addons}', addonNames);
    }

    return selectedPlan ? selectedPlan.whatsappMessage : t.hero.primaryWhatsappMsg;
  };

  return (
    <section
      id="planos"
      className="py-20 sm:py-28 border-t border-[#6B0F26]/12 dark:border-white/[0.07]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <SectionBreadcrumb currentLabel={t.pricing.kicker} />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9A6B10] dark:text-[#D4AF37] mb-3">
              {t.pricing.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#24060D] dark:text-[#FAF7F5]">
              {t.pricing.title}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#24060D]/65 dark:text-[#FAF7F5]/60 max-w-sm">
            {t.pricing.helper}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {t.pricing.plans.map((plan, idx) => {
            const isSelected = selectedPlanId === plan.id;
            const isHighlighted = Boolean(plan.highlighted);

            return (
              <motion.div
                key={plan.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                onClick={() => togglePlan(plan.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    togglePlan(plan.id);
                  }
                }}
                aria-pressed={isSelected}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all cursor-pointer ${
                  isSelected
                    ? 'surface-card-featured ring-2 ring-[#D4AF37] dark:ring-[#F3D36B]'
                    : isHighlighted
                    ? 'surface-card-featured'
                    : 'surface-card hover:border-[#6B0F26]/30 dark:hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A6B10] dark:text-[#D4AF37]">
                      {plan.delivery}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {isHighlighted && (
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.1em] px-2.5 py-0.5 rounded bg-[#6B0F26] text-white dark:bg-[#D4AF37]/20 dark:text-[#F3D36B]">
                          {t.pricing.mostPopular}
                        </span>
                      )}
                      {isSelected && (
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.1em] px-2.5 py-0.5 rounded gold-metallic-bg text-[#1A050A]">
                          {t.pricing.selected}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-[#24060D] dark:text-[#FAF7F5] mb-2">
                    {plan.name}
                  </h3>

                  <p className="text-xs sm:text-sm leading-relaxed text-[#24060D]/70 dark:text-[#FAF7F5]/65 mb-6">
                    {plan.target}
                  </p>

                  <div className="pb-6 mb-6 border-b border-[#6B0F26]/12 dark:border-white/[0.08]">
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#24060D]/55 dark:text-[#FAF7F5]/55">
                      {plan.pricePrefix}
                    </p>
                    <p className="text-2xl sm:text-3xl font-numeric font-extrabold gold-metallic-text mt-1">
                      {plan.priceRange}
                    </p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#24060D]/80 dark:text-[#FAF7F5]/80"
                      >
                        <Check className="w-4 h-4 text-[#9A6B10] dark:text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(plan.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`inline-flex items-center justify-center gap-2 text-sm font-semibold px-5 py-3 rounded-md transition-all ${
                    isHighlighted || isSelected
                      ? 'gold-metallic-bg text-[#1A050A] hover:brightness-105 shadow-sm'
                      : 'border border-[#6B0F26]/25 dark:border-white/[0.14] text-[#6B0F26] dark:text-[#FAF7F5] hover:border-[#D4AF37] hover:text-[#9A6B10] dark:hover:text-[#F3D36B]'
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 surface-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-5 border-b border-[#6B0F26]/10 dark:border-white/[0.08]">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9A6B10] dark:text-[#D4AF37] mb-2">
                {t.pricing.addonsKicker}
              </p>
              <h3 className="text-lg sm:text-2xl font-semibold text-[#24060D] dark:text-[#FAF7F5]">
                {t.pricing.addonsTitle}
              </h3>
            </div>

            {selectedPlan && (
              <div className="inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-md bg-[#6B0F26]/10 dark:bg-[#D4AF37]/15 text-[#6B0F26] dark:text-[#F3D36B]">
                <span>
                  {t.pricing.planSelectedLabel}{' '}
                  <strong className="font-semibold">{selectedPlan.name}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPlanId(null)}
                  aria-label={t.pricing.addonsClearSelection}
                  className="hover:opacity-75 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.pricing.additionalServices.map((addon) => {
              const isAdded = selectedAddonIds.includes(addon.id);
              return (
                <button
                  key={addon.id}
                  type="button"
                  onClick={() => toggleAddon(addon.id)}
                  aria-pressed={isAdded}
                  className={`p-5 rounded-xl text-start border transition-all flex flex-col justify-between gap-4 cursor-pointer ${
                    isAdded
                      ? 'surface-card-featured border-[#6B0F26]/40 dark:border-[#D4AF37]/60'
                      : 'bg-[#FCF9F7] dark:bg-white/[0.02] border-[#6B0F26]/12 dark:border-white/[0.08] hover:border-[#D4AF37]/55'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h4 className="text-[15px] font-semibold text-[#24060D] dark:text-[#FAF7F5]">
                        {addon.name}
                      </h4>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded shrink-0 ${
                          isAdded
                            ? 'gold-metallic-bg text-[#1A050A]'
                            : 'bg-[#6B0F26]/10 dark:bg-white/[0.08] text-[#6B0F26] dark:text-[#F3D36B]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>{t.pricing.addonIncluded}</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" />
                            <span>{t.pricing.addonSelect}</span>
                          </>
                        )}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-[#24060D]/70 dark:text-[#FAF7F5]/65 mb-4">
                      {addon.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#6B0F26]/10 dark:border-white/[0.06] flex items-baseline justify-between gap-2">
                    <span className="text-[11px] text-[#24060D]/55 dark:text-[#FAF7F5]/55">
                      {addon.pricePrefix}
                    </span>
                    <span className="font-numeric font-bold text-base gold-metallic-text">
                      {addon.priceRange}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-[#6B0F26]/10 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#24060D]/75 dark:text-[#FAF7F5]/75">
              {selectedAddons.length === 0 ? (
                <p>{t.pricing.addonsEmptyPrompt}</p>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[#6B0F26] dark:text-[#F3D36B]">
                    {t.pricing.addonsSelectedHeading}
                  </span>
                  <span>
                    {selectedAddons
                      .map((a) => `${a.name} (${a.priceRange})`)
                      .join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedAddonIds([])}
                    className="text-xs font-semibold underline text-[#24060D]/60 dark:text-[#FAF7F5]/60 hover:text-[#6B0F26] dark:hover:text-[#F3D36B] cursor-pointer"
                  >
                    {t.pricing.addonsClearSelection}
                  </button>
                </div>
              )}
            </div>

            <a
              href={buildWhatsAppUrl(buildCombinedQuoteMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-md bordo-cta-bg text-white hover:brightness-110 transition-all shrink-0 shadow-sm"
            >
              <span>
                {selectedAddons.length > 0 || selectedPlan
                  ? t.pricing.addonsIncludeInQuote
                  : t.pricing.addonsCta}
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
