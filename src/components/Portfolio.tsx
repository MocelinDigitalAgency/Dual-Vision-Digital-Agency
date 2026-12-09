import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clock, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/agencyData';
import { SectionBreadcrumb } from './SectionBreadcrumb';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

type CategoryKey = 'all' | 'sites' | 'branding' | 'instagram';

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const projects = t.portfolio.projects;
  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((project) => project.categoryKey === activeCategory);

  const selectedProject =
    projects.find((item) => item.id === selectedProjectId) ?? null;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProjectId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const categoryTabs: { key: CategoryKey; label: string; count: number }[] = [
    { key: 'all', label: t.portfolio.categories.all, count: projects.length },
    {
      key: 'sites',
      label: t.portfolio.categories.sites,
      count: projects.filter((p) => p.categoryKey === 'sites').length,
    },
    {
      key: 'branding',
      label: t.portfolio.categories.branding,
      count: projects.filter((p) => p.categoryKey === 'branding').length,
    },
    {
      key: 'instagram',
      label: t.portfolio.categories.instagram,
      count: projects.filter((p) => p.categoryKey === 'instagram').length,
    },
  ];

  const activeCategoryLabel =
    categoryTabs.find((item) => item.key === activeCategory)?.label ?? '';

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-28 border-t border-[#6B0F26]/12 dark:border-white/[0.07] bg-[#F5ECE8] dark:bg-[#140409]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <SectionBreadcrumb currentLabel={t.portfolio.kicker} />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9A6B10] dark:text-[#D4AF37] mb-3">
              {t.portfolio.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#24060D] dark:text-[#FAF7F5]">
              {t.portfolio.title}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={t.portfolio.filterAria}
            className="flex flex-wrap items-center gap-2"
          >
            {categoryTabs.map((tab) => {
              const isSelected = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.key)}
                  className={`inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-md border transition-all cursor-pointer ${
                    isSelected
                      ? 'gold-metallic-bg text-[#1A050A] border-transparent shadow-sm'
                      : 'border-[#6B0F26]/15 dark:border-white/[0.1] bg-white/80 dark:bg-[#16060B] text-[#24060D]/75 dark:text-[#FAF7F5]/75 hover:border-[#D4AF37]/60'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-numeric text-[11px] px-1.5 py-0.5 rounded ${
                      isSelected
                        ? 'bg-[#1A050A]/15 text-[#1A050A]'
                        : 'bg-[#6B0F26]/10 dark:bg-white/[0.08] text-[#6B0F26] dark:text-[#F3D36B]'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-[#6B0F26]/12 dark:border-white/[0.08] text-xs text-[#24060D]/65 dark:text-[#FAF7F5]/60">
          <p>
            {t.portfolio.showing}{' '}
            <strong className="font-numeric text-[#24060D] dark:text-[#FAF7F5]">
              {filteredProjects.length}
            </strong>{' '}
            {filteredProjects.length === 1
              ? t.portfolio.projectSingular
              : t.portfolio.projectPlural}{' '}
            {activeCategory !== 'all' && (
              <>
                {t.portfolio.inCategory}{' '}
                <strong className="text-[#6B0F26] dark:text-[#F3D36B]">
                  {activeCategoryLabel}
                </strong>
              </>
            )}
          </p>

          {activeCategory !== 'all' && (
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="text-xs font-semibold text-[#6B0F26] dark:text-[#F3D36B] hover:underline cursor-pointer"
            >
              {t.portfolio.resetFilter}
            </button>
          )}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="surface-card rounded-xl overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(project.id)}
                    aria-label={`${t.portfolio.openProjectAriaPrefix} ${project.client}`}
                    className="block w-full text-start cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] bg-[#16060B] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#110308]/85 via-transparent to-transparent"
                      />
                      <div className="absolute bottom-3 inset-x-4 flex items-center justify-between gap-2 text-[11px] font-semibold text-[#FAF7F5]">
                        <span className="text-[#F3D36B]">{project.categoryLabel}</span>
                        <span className="inline-flex items-center gap-1 text-white/85">
                          <Clock className="w-3 h-3" />
                          {project.deliveryTime}
                        </span>
                      </div>
                    </div>
                  </button>

                  <div className="p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9A6B10] dark:text-[#D4AF37] mb-1.5">
                      {project.client} · {project.location}
                    </p>
                    <h3 className="text-lg font-semibold text-[#24060D] dark:text-[#FAF7F5] mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#24060D]/70 dark:text-[#FAF7F5]/65">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[#6B0F26]/10 dark:border-white/[0.08] flex items-center justify-between gap-3">
                  <span className="text-[11.5px] font-semibold text-[#6B0F26] dark:text-[#F3D36B]">
                    {project.outcome}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(project.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#24060D] dark:text-[#FAF7F5] hover:text-[#6B0F26] dark:hover:text-[#F3D36B] shrink-0 cursor-pointer"
                  >
                    <span>{t.portfolio.viewDetails}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="portfolio-modal-title"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              onClick={(event) => event.stopPropagation()}
              className="surface-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="relative aspect-[16/9] bg-[#16060B]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  aria-label={t.portfolio.closeModalAria}
                  className="absolute top-3 end-3 w-9 h-9 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#9A6B10] dark:text-[#D4AF37] mb-2">
                  <span>
                    {selectedProject.categoryLabel} · {selectedProject.deliveryTime}
                  </span>
                  <span>{selectedProject.location}</span>
                </div>

                <h3
                  id="portfolio-modal-title"
                  className="text-xl sm:text-2xl font-semibold text-[#24060D] dark:text-[#FAF7F5] mb-1"
                >
                  {selectedProject.client}
                </h3>
                <p className="text-sm font-medium text-[#6B0F26] dark:text-[#F3D36B] mb-6">
                  {selectedProject.title}
                </p>

                <div className="space-y-4 text-sm text-[#24060D]/80 dark:text-[#FAF7F5]/75 mb-6">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6B0F26] dark:text-[#F3D36B] mb-1">
                      {t.portfolio.challengeHeading}
                    </h4>
                    <p className="leading-relaxed">{selectedProject.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6B10] dark:text-[#D4AF37] mb-1">
                      {t.portfolio.solutionHeading}
                    </h4>
                    <p className="leading-relaxed">{selectedProject.solution}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FCF9F7] dark:bg-white/[0.04] border border-[#6B0F26]/12 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#24060D]/55 dark:text-[#FAF7F5]/55">
                      {t.portfolio.outcomeLabel}
                    </p>
                    <p className="text-sm font-semibold text-[#6B0F26] dark:text-[#F3D36B] mt-0.5">
                      {selectedProject.outcome}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      t.portfolio.modalWhatsappTemplate.replace(
                        '{client}',
                        selectedProject.client
                      )
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-md gold-metallic-bg text-[#1A050A] hover:brightness-105 transition-all shrink-0"
                  >
                    <span>{t.portfolio.modalCta}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
