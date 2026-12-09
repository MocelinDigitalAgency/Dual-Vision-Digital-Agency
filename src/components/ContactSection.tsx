import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, INSTAGRAM_URL, WHATSAPP_DISPLAY } from '../data/agencyData';
import { SectionBreadcrumb } from './SectionBreadcrumb';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../i18n/translations';

interface FormErrors {
  name?: string;
  company?: string;
  phone?: string;
}

export function ContactSection() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceIndex, setServiceIndex] = useState(1);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);

  const selectedService =
    t.contact.serviceOptions[serviceIndex] ?? t.contact.serviceOptions[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = t.contact.nameError;
    }
    if (!company.trim()) {
      nextErrors.company = t.contact.companyError;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      nextErrors.phone = t.contact.phoneError;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const labels = t.contact.whatsappLabels;
    const composed = [
      `${labels.greetingPrefix} ${name.trim()}, ${labels.from} ${company.trim()}.`,
      `${labels.interest}: ${selectedService}.`,
      `${labels.phone}: ${phone.trim()}.`,
      message.trim() ? `${labels.details}: ${message.trim()}` : null,
      labels.closing,
    ]
      .filter(Boolean)
      .join('\n');

    setPreparedMessage(composed);
  };

  return (
    <section
      id="contato"
      className="py-20 sm:py-28 border-t border-[#6B0F26]/12 dark:border-white/[0.07] bg-[#F5ECE8] dark:bg-[#140409]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <SectionBreadcrumb currentLabel={t.contact.kicker} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9A6B10] dark:text-[#D4AF37] mb-3">
              {t.contact.kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#24060D] dark:text-[#FAF7F5] mb-5">
              {t.contact.title}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#24060D]/75 dark:text-[#FAF7F5]/70 mb-8">
              {t.contact.subtitle}
            </p>

            <div className="space-y-3.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card rounded-xl p-4 flex items-center justify-between gap-4 hover:border-[#D4AF37]/60 transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#6B0F26]/10 dark:bg-[#D4AF37]/15 text-[#6B0F26] dark:text-[#F3D36B] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#24060D]/55 dark:text-[#FAF7F5]/55">
                      {t.contact.whatsappLabel}
                    </p>
                    <p className="font-numeric font-bold text-sm sm:text-base text-[#24060D] dark:text-[#FAF7F5]">
                      {WHATSAPP_DISPLAY}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#9A6B10] dark:text-[#F3D36B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card rounded-xl p-4 flex items-center justify-between gap-4 hover:border-[#D4AF37]/60 transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#6B0F26]/10 dark:bg-[#D4AF37]/15 text-[#6B0F26] dark:text-[#F3D36B] flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#24060D]/55 dark:text-[#FAF7F5]/55">
                      {t.contact.instagramLabel}
                    </p>
                    <p className="font-semibold text-sm text-[#24060D] dark:text-[#FAF7F5]">
                      @dualvision.digitalagency
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#9A6B10] dark:text-[#F3D36B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <div className="surface-card rounded-xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#6B0F26]/10 dark:bg-[#D4AF37]/15 text-[#6B0F26] dark:text-[#F3D36B] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#24060D]/55 dark:text-[#FAF7F5]/55">
                    {t.contact.locationLabel}
                  </p>
                  <p className="text-sm font-semibold text-[#24060D] dark:text-[#FAF7F5]">
                    {t.contact.locationValue}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              {preparedMessage ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#9A6B10] dark:text-[#F3D36B] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-xl font-semibold text-[#24060D] dark:text-[#FAF7F5]">
                        {t.contact.successTitle}
                      </h3>
                      <p className="text-sm text-[#24060D]/70 dark:text-[#FAF7F5]/70 mt-1">
                        {t.contact.successDesc}
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap text-xs sm:text-sm font-sans p-4 rounded-xl bg-[#FCF9F7] dark:bg-black/30 border border-[#6B0F26]/15 dark:border-white/[0.1] text-[#24060D]/85 dark:text-[#FAF7F5]/85 leading-relaxed">
                    {preparedMessage}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(preparedMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-md gold-metallic-bg text-[#1A050A] hover:brightness-105 transition-all"
                    >
                      <span>{t.contact.sendWhatsAppBtn}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setPreparedMessage(null)}
                      className="text-sm font-semibold px-4 py-3 rounded-md border border-[#6B0F26]/20 dark:border-white/[0.14] text-[#6B0F26] dark:text-[#FAF7F5] hover:border-[#D4AF37] cursor-pointer"
                    >
                      {t.contact.editInfoBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="pb-4 border-b border-[#6B0F26]/10 dark:border-white/[0.08]">
                    <h3 className="text-lg sm:text-xl font-semibold text-[#24060D] dark:text-[#FAF7F5]">
                      {t.contact.formTitle}
                    </h3>
                    <p className="text-xs text-[#24060D]/60 dark:text-[#FAF7F5]/60 mt-1">
                      {t.contact.formSubtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#24060D]/80 dark:text-[#FAF7F5]/80 mb-1.5"
                      >
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contact.namePlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FCF9F7] dark:bg-white/[0.03] border border-[#6B0F26]/15 dark:border-white/[0.12] text-[#24060D] dark:text-[#FAF7F5] placeholder:text-[#24060D]/40 dark:placeholder:text-[#FAF7F5]/35"
                      />
                      {errors.name && (
                        <p className="text-xs text-[#8E1734] dark:text-[#F3D36B] mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold text-[#24060D]/80 dark:text-[#FAF7F5]/80 mb-1.5"
                      >
                        {t.contact.companyLabel}
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={t.contact.companyPlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FCF9F7] dark:bg-white/[0.03] border border-[#6B0F26]/15 dark:border-white/[0.12] text-[#24060D] dark:text-[#FAF7F5] placeholder:text-[#24060D]/40 dark:placeholder:text-[#FAF7F5]/35"
                      />
                      {errors.company && (
                        <p className="text-xs text-[#8E1734] dark:text-[#F3D36B] mt-1">
                          {errors.company}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[#24060D]/80 dark:text-[#FAF7F5]/80 mb-1.5"
                      >
                        {t.contact.phoneLabel}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.contact.phonePlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FCF9F7] dark:bg-white/[0.03] border border-[#6B0F26]/15 dark:border-white/[0.12] text-[#24060D] dark:text-[#FAF7F5] placeholder:text-[#24060D]/40 dark:placeholder:text-[#FAF7F5]/35"
                      />
                      {errors.phone && (
                        <p className="text-xs text-[#8E1734] dark:text-[#F3D36B] mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold text-[#24060D]/80 dark:text-[#FAF7F5]/80 mb-1.5"
                      >
                        {t.contact.serviceLabel}
                      </label>
                      <select
                        id="contact-service"
                        value={serviceIndex}
                        onChange={(e) => setServiceIndex(Number(e.target.value))}
                        className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FCF9F7] dark:bg-[#1A060D] border border-[#6B0F26]/15 dark:border-white/[0.12] text-[#24060D] dark:text-[#FAF7F5]"
                      >
                        {t.contact.serviceOptions.map((option, idx) => (
                          <option key={option} value={idx}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#24060D]/80 dark:text-[#FAF7F5]/80 mb-1.5"
                    >
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#FCF9F7] dark:bg-white/[0.03] border border-[#6B0F26]/15 dark:border-white/[0.12] text-[#24060D] dark:text-[#FAF7F5] placeholder:text-[#24060D]/40 dark:placeholder:text-[#FAF7F5]/35"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-md gold-metallic-bg text-[#1A050A] hover:brightness-105 transition-all cursor-pointer shadow-sm"
                    >
                      <span>{t.contact.submitBtn}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#6B0F26] dark:text-[#F3D36B] hover:underline"
                    >
                      {t.contact.directCallLink} ({WHATSAPP_DISPLAY})
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
