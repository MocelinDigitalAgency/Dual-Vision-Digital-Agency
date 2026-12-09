import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { SectionBreadcrumb } from './SectionBreadcrumb';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  inView,
  prefersReducedMotion,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  inView: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const [value, setValue] = useState<number>(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }
    if (!inView) return;

    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [target, inView, prefersReducedMotion]);

  return (
    <span className="font-numeric font-extrabold text-4xl sm:text-5xl gold-metallic-text">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="numeros"
      ref={ref}
      className="py-16 sm:py-24 border-t border-[#6B0F26]/12 dark:border-white/[0.07]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <SectionBreadcrumb currentLabel={t.metrics.kicker} />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9A6B10] dark:text-[#D4AF37] mb-3">
              {t.metrics.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#24060D] dark:text-[#FAF7F5]">
              {t.metrics.title}
            </h2>
          </div>
          <p className="text-sm text-[#24060D]/70 dark:text-[#FAF7F5]/65 max-w-md">
            {t.metrics.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.metrics.stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="surface-card rounded-xl p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <AnimatedCounter
                  target={stat.target}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  inView={inView}
                  prefersReducedMotion={prefersReducedMotion}
                />
                <h3 className="text-base sm:text-lg font-semibold text-[#24060D] dark:text-[#FAF7F5] mt-3 mb-2">
                  {stat.label}
                </h3>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#24060D]/65 dark:text-[#FAF7F5]/60">
                {stat.context}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
