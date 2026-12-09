import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

interface SectionBreadcrumbProps {
  currentLabel: string;
}

export function SectionBreadcrumb({ currentLabel }: SectionBreadcrumbProps) {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  return (
    <nav aria-label={t.breadcrumbAria} className="mb-4">
      <ol className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B0F26]/70 dark:text-[#FAF7F5]/55">
        <li>
          <a
            href="#inicio"
            className="hover:text-[#6B0F26] dark:hover:text-[#F3D36B] transition-colors"
          >
            {t.breadcrumbHome}
          </a>
        </li>
        <li aria-hidden="true" className="text-[#24060D]/30 dark:text-[#FAF7F5]/30">
          <ChevronRight className="w-3 h-3 rtl:rotate-180" />
        </li>
        <li
          aria-current="location"
          className="text-[#9A6B10] dark:text-[#F3D36B] font-semibold"
        >
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}
