import { TranslationSchema } from '../types';
import { en } from './pt-en';

function localizeFromEn(
  overrides: Omit<
    Partial<TranslationSchema>,
    | 'nav'
    | 'hero'
    | 'marquee'
    | 'about'
    | 'metrics'
    | 'services'
    | 'portfolio'
    | 'caseStudies'
    | 'testimonials'
    | 'pricing'
    | 'trust'
    | 'contact'
    | 'footer'
    | 'floating'
  > & {
    nav?: Partial<TranslationSchema['nav']>;
    hero?: Partial<TranslationSchema['hero']>;
    marquee?: Partial<TranslationSchema['marquee']>;
    about?: Partial<TranslationSchema['about']>;
    metrics?: Partial<TranslationSchema['metrics']>;
    services?: Partial<TranslationSchema['services']>;
    portfolio?: Partial<TranslationSchema['portfolio']>;
    caseStudies?: Partial<TranslationSchema['caseStudies']>;
    testimonials?: Partial<TranslationSchema['testimonials']>;
    pricing?: Partial<TranslationSchema['pricing']>;
    trust?: Partial<TranslationSchema['trust']>;
    contact?: Partial<TranslationSchema['contact']>;
    footer?: Partial<TranslationSchema['footer']>;
    floating?: Partial<TranslationSchema['floating']>;
  }
): TranslationSchema {
  return {
    ...en,
    ...overrides,
    nav: { ...en.nav, ...overrides.nav },
    hero: { ...en.hero, ...overrides.hero },
    marquee: { ...en.marquee, ...overrides.marquee },
    about: { ...en.about, ...overrides.about },
    metrics: { ...en.metrics, ...overrides.metrics },
    services: { ...en.services, ...overrides.services },
    portfolio: { ...en.portfolio, ...overrides.portfolio },
    caseStudies: { ...en.caseStudies, ...overrides.caseStudies },
    testimonials: { ...en.testimonials, ...overrides.testimonials },
    pricing: { ...en.pricing, ...overrides.pricing },
    trust: { ...en.trust, ...overrides.trust },
    contact: { ...en.contact, ...overrides.contact },
    footer: { ...en.footer, ...overrides.footer },
    floating: { ...en.floating, ...overrides.floating },
  };
}

export const it: TranslationSchema = localizeFromEn({
  breadcrumbHome: 'Home',
  breadcrumbAria: 'Percorso di navigazione',
  nav: {
    links: [
      { label: 'Chi siamo', href: '#sobre' },
      { label: 'Servizi', href: '#servicos' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Piani', href: '#planos' },
      { label: 'Contatti', href: '#contato' },
    ],
    cta: 'Richiedi preventivo',
    mobileCta: 'Richiedi preventivo su WhatsApp',
    readingMode: 'Modalità visiva',
    darkName: 'Scuro (Bordeaux)',
    lightName: 'Chiaro (Avorio)',
    openMenu: 'Apri menu',
    closeMenu: 'Chiudi menu',
    switchLanguageLabel: 'Seleziona lingua',
    languageMenuTitle: 'Lingua del sito',
  },
  hero: {
    city: 'Porto Alegre, RS · Brasile',
    tagline: 'Agenzia Web & Presenza Digitale',
    themeDark: 'Modalità Scura',
    themeLight: 'Modalità Chiara',
    h1Line1: 'Progetti che vendono ancora',
    h1Line2Prefix: 'prima che il cliente',
    h1Highlight: 'ti contatti!',
    subtitle:
      'Siti esclusivi, identità visive raffinate e posizionamento strategico per aziende di Porto Alegre e Regione — consegna express in 2–4 giorni.',
    primaryCta: 'Richiedi preventivo su WhatsApp',
    primaryWhatsappMsg: 'Ciao Dual Vision! Vorrei richiedere un preventivo personalizzato per la mia azienda.',
    secondaryCta: 'Vedi progetti realizzati',
    imageKicker: 'Design esclusivo · Consegna 2–4 giorni',
    imageCaption: 'Presenza digitale creata per ispirare fiducia immediata',
    stats: [
      { value: '+4', label: 'Anni di esperienza', detail: 'Al servizio di imprese a Porto Alegre e Area Metropolitana' },
      { value: '+120', label: 'Progetti consegnati', detail: 'Siti web, brand e posizionamento digitale di alto livello' },
      { value: '2 a 4', label: 'Giorni di consegna', detail: 'Tempistica express con finitura editoriale e strategica' },
      { value: '98%', label: 'Clienti soddisfatti', detail: 'Aziende locali che hanno ampliato autorevolezza e vendite' },
    ],
  },
  marquee: {
    headingPrefix: 'Aziende di Porto Alegre e dintorni che scelgono',
  },
  about: {
    kicker: 'Sull’agenzia',
    title: 'Il tuo brand non è nato per essere uno dei tanti nel digitale.',
    paragraph1Suffix:
      ' trasforma attività di Porto Alegre e Regione in brand di prestigio e autorevolezza digitale. Specializzati in siti esclusivi, loghi sofisticati e Instagram strategico.',
    paragraph2:
      'Mentre i concorrenti usano pagine generiche, strutturiamo la tua presenza per distinguerti subito e convertire i visitatori in clienti reali.',
    cta: 'Parla con uno specialista',
    differentials: [
      { number: '01', title: 'Consegna Express di Alto Livello', description: 'Progetti esclusivi in 2–4 giorni unendo rapidità, eleganza ed eccellenza tecnica.' },
      { number: '02', title: 'Garanzia di Qualità', description: 'Attenzione rigorosa a tipografia, struttura e copia commerciale.' },
      { number: '03', title: 'Supporto Tecnico 12 Ore', description: 'Assistenza diretta e umana con il nostro team dopo la pubblicazione.' },
      { number: '04', title: 'Sicurezza e Trasparenza', description: 'Pagamenti sicuri e monitoraggio chiaro dal briefing al lancio.' },
    ],
  },
  metrics: {
    kicker: 'Credibilità dimostrata',
    title: 'Numeri che sostengono l’autorevolezza del tuo brand',
    subtitle: 'Risultati concreti con supporto 100% umano e consegna express in 2–4 giorni.',
    stats: [
      { id: 'sites-entregues', target: 50, prefix: '+', label: 'Siti Consegnati', context: 'Pagine su misura progettate per convertire visite in contatti WhatsApp.' },
      { id: 'indice-satisfacao', target: 100, suffix: '%', label: 'Soddisfazione', context: 'Garanzia di revisione, trasparenza totale e supporto tecnico di 12 ore.' },
      { id: 'anos-excelencia', target: 3, suffix: ' anni', label: 'Anni di Eccellenza', context: 'Esperienza nell’elevare brand locali a uno standard premium.' },
    ],
  },
  services: {
    kicker: 'I nostri servizi',
    title: 'Soluzioni su misura per posizionare la tua azienda al vertice.',
    topCta: 'Richiedi preventivo su misura',
    cardCta: 'Scegli questo servizio',
  },
  portfolio: {
    kicker: 'Portfolio selezionato',
    title: 'Progetti creati per generare autorevolezza e attrarre clienti reali.',
    categories: { all: 'Tutti', sites: 'Siti Web', branding: 'Branding', instagram: 'Instagram' },
    viewDetails: 'Vedi dettagli',
    modalCta: 'Voglio un risultato così',
  },
  caseStudies: {
    kicker: 'Casi studio dettagliati',
    title: 'Dal problema reale alla strategia applicata e ai risultati misurabili.',
    cta: 'Avvia progetto simile',
  },
  testimonials: {
    kicker: 'Testimonianze',
    title: 'Imprenditori che hanno elevato il proprio brand con Dual Vision.',
  },
  pricing: {
    kicker: 'Piani e valori',
    title: 'Soluzioni digitali complete per crescere, vendere e distinguerti online.',
    mostPopular: 'Più scelto',
    selected: 'Selezionato',
    addonsKicker: 'Servizi aggiuntivi',
    addonsTitle: 'Identità visiva e Instagram per completare la tua presenza',
    addonsCta: 'Richiedi preventivo',
    addonIncluded: 'Incluso',
    addonSelect: 'Seleziona',
    plans: [
      { id: 'site-simples', name: 'Sito Semplice', target: 'Ideale per una presenza professionale rapida e chiara.', delivery: 'Consegna in 2–4 giorni', pricePrefix: 'A partire da', priceRange: 'R$ 250 a R$ 580', features: ['Sito vetrina (1 pagina)', 'Design moderno e responsive', 'Contatto diretto (WhatsApp)', 'Consegna rapida'], ctaLabel: 'Richiedi preventivo', whatsappMessage: 'Ciao Dual Vision! Mi interessa Sito Semplice (R$ 250 a R$ 580).' },
      { id: 'site-essencial', name: 'Sito Essenziale', target: 'Il formato più scelto per costruire autorevolezza e acquisire clienti.', delivery: 'Consegna in 2–4 giorni', pricePrefix: 'A partire da', priceRange: 'R$ 600 a R$ 1.000', highlighted: true, features: ['Sito multipagina professionale', 'Integrazione WhatsApp', 'Modulo di contatto', 'Ottimizzazione SEO base', 'Supporto dedicato'], ctaLabel: 'Scegli su WhatsApp', whatsappMessage: 'Ciao Dual Vision! Mi interessa Sito Essenziale (R$ 600 a R$ 1.000).' },
      { id: 'site-premium', name: 'Sito Premium', target: 'Progetto completo e strategico per massima conversione.', delivery: 'Consegna in 2–4 giorni', pricePrefix: 'A partire da', priceRange: 'R$ 1.500 a R$ 2.600', features: ['Sito completo personalizzato', 'Design strategico esclusivo', 'Integrazioni avanzate', 'SEO avanzato', 'Supporto prioritario'], ctaLabel: 'Richiedi proposta completa', whatsappMessage: 'Ciao Dual Vision! Mi interessa Sito Premium (R$ 1.500 a R$ 2.600).' },
    ],
    additionalServices: [
      { id: 'criacao-logo', name: 'Creazione Logo', pricePrefix: 'A partire da', priceRange: 'R$ 260 a R$ 430', description: 'Logo esclusivo per trasmettere eleganza e credibilità.' },
      { id: 'posts-instagram', name: 'Post per Instagram', pricePrefix: 'A partire da', priceRange: 'R$ 680 a R$ 840', description: 'Contenuti visivi strategici per rafforzare il brand.' },
      { id: 'bio-instagram', name: 'Bio & Instagram Professionale', pricePrefix: 'A partire da', priceRange: 'R$ 460 a R$ 620', description: 'Ottimizzazione completa del profilo in vetrina commerciale.' },
    ],
  },
  trust: {
    kicker: 'Garanzie',
    title: 'Chiarezza e serenità dall’inizio alla consegna',
  },
  contact: {
    kicker: 'Contatto diretto',
    title: 'Diamo vita alla nuova presenza digitale della tua azienda.',
    formTitle: 'Richiedi un preventivo personalizzato',
    submitBtn: 'Prepara richiesta su WhatsApp',
    serviceOptions: [
      'Sito Semplice (R$ 250 – R$ 580)',
      'Sito Essenziale (R$ 600 – R$ 1.000)',
      'Sito Premium (R$ 1.500 – R$ 2.600)',
      'Creazione Logo (R$ 260 – R$ 430)',
      'Post per Instagram (R$ 680 – R$ 840)',
      'Bio & Instagram Professionale (R$ 460 – R$ 620)',
      'Preventivo Personalizzato (Progetto su misura)',
    ],
  },
  footer: {
    themeLightLabel: 'Tema Chiaro',
    themeDarkLabel: 'Tema Scuro',
  },
  floating: {
    ctaLabel: 'Preventivo WhatsApp',
    scrollToTopAria: 'Torna su',
  },
});

export const nl: TranslationSchema = localizeFromEn({
  breadcrumbHome: 'Home',
  nav: {
    links: [
      { label: 'Over ons', href: '#sobre' },
      { label: 'Diensten', href: '#servicos' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Pakketten', href: '#planos' },
      { label: 'Contact', href: '#contato' },
    ],
    cta: 'Offerte aanvragen',
    mobileCta: 'Offerte via WhatsApp',
    switchLanguageLabel: 'Kies taal',
    languageMenuTitle: 'Sitetaal',
  },
  hero: {
    tagline: 'Bureau voor Websites & Digitale Aanwezigheid',
    themeDark: 'Donkere modus',
    themeLight: 'Lichte modus',
    h1Line1: 'Projecten die verkopen',
    h1Line2Prefix: 'nog voordat de klant',
    h1Highlight: 'contact opneemt!',
    subtitle:
      'Maatwerk websites, verfijnde merkidentiteit en strategische Instagram-positionering voor lokale bedrijven — express oplevering in 2 tot 4 dagen.',
    primaryCta: 'Offerte aanvragen via WhatsApp',
    secondaryCta: 'Bekijk projecten',
    imageKicker: 'Exclusief design · 2–4 dagen oplevering',
    imageCaption: 'Digitale uitstraling die direct vertrouwen wekt',
  },
  about: {
    kicker: 'Over het bureau',
    title: 'Uw merk is niet gebouwd om op te gaan in de massa.',
    cta: 'Spreek met een specialist',
  },
  metrics: {
    kicker: 'Bewezen autoriteit',
    title: 'Cijfers die de kracht van uw merk ondersteunen',
  },
  services: {
    kicker: 'Onze diensten',
    title: 'Oplossingen op maat om uw bedrijf aan de top te positioneren.',
    topCta: 'Vraag maatwerkofferte aan',
    cardCta: 'Kies deze dienst',
  },
  portfolio: {
    kicker: 'Geselecteerd portfolio',
    title: 'Projecten ontworpen om autoriteit te bouwen en klanten aan te trekken.',
    categories: { all: 'Alle', sites: 'Websites', branding: 'Branding', instagram: 'Instagram' },
    viewDetails: 'Bekijk details',
    modalCta: 'Ik wil dit resultaat',
  },
  caseStudies: {
    kicker: 'Diepgaande casestudy’s',
    title: 'Van knelpunt naar strategie en meetbare groei.',
    cta: 'Vergelijkbaar project starten',
  },
  testimonials: {
    kicker: 'Referenties',
    title: 'Ondernemers die hun merk versterkten met Dual Vision.',
  },
  pricing: {
    kicker: 'Pakketten & tarieven',
    title: 'Complete digitale pakketten om online te groeien en te verkopen.',
    mostPopular: 'Meest gekozen',
    selected: 'Geselecteerd',
    addonsKicker: 'Aanvullende diensten',
    addonsTitle: 'Visuele identiteit & Instagram als perfecte aanvulling',
    addonsCta: 'Offerte aanvragen',
    addonIncluded: 'Inbegrepen',
    addonSelect: 'Selecteer',
    plans: [
      { id: 'site-simples', name: 'Eenvoudige Website', target: 'Ideaal voor een snelle, professionele online start.', delivery: '2–4 dagen', pricePrefix: 'Vanaf', priceRange: 'R$ 250 tot R$ 580', features: ['1-pagina website', 'Modern responsive design', 'Direct WhatsApp-contact', 'Snelle levering'], ctaLabel: 'Offerte aanvragen', whatsappMessage: 'Hallo Dual Vision! Interesse in Eenvoudige Website (R$ 250–580).' },
      { id: 'site-essencial', name: 'Essentiële Website', target: 'Ons meest gekozen pakket voor autoriteit en leadgeneratie.', delivery: '2–4 dagen', pricePrefix: 'Vanaf', priceRange: 'R$ 600 tot R$ 1.000', highlighted: true, features: ['Meerpagina website', 'WhatsApp-integratie', 'Contactformulier', 'Basis SEO', 'Gespecialiseerde support'], ctaLabel: 'Kies via WhatsApp', whatsappMessage: 'Hallo Dual Vision! Interesse in Essentiële Website (R$ 600–1.000).' },
      { id: 'site-premium', name: 'Premium Website', target: 'Compleet maatwerk voor maximale conversie.', delivery: '2–4 dagen', pricePrefix: 'Vanaf', priceRange: 'R$ 1.500 tot R$ 2.600', features: ['Volledige maatwerkwebsite', 'Exclusief strategisch ontwerp', 'Geavanceerde integraties', 'Uitgebreide SEO', 'Prioriteitssupport'], ctaLabel: 'Vraag volledig voorstel', whatsappMessage: 'Hallo Dual Vision! Interesse in Premium Website (R$ 1.500–2.600).' },
    ],
    additionalServices: [
      { id: 'criacao-logo', name: 'Logo-ontwerp', pricePrefix: 'Vanaf', priceRange: 'R$ 260 tot R$ 430', description: 'Exclusief logo dat elegantie en betrouwbaarheid uitstraalt.' },
      { id: 'posts-instagram', name: 'Instagram-posts', pricePrefix: 'Vanaf', priceRange: 'R$ 680 tot R$ 840', description: 'Strategische visuals om gekwalificeerde klanten aan te trekken.' },
      { id: 'bio-instagram', name: 'Bio & Pro Instagram', pricePrefix: 'Vanaf', priceRange: 'R$ 460 tot R$ 620', description: 'Volledige profieloptimalisatie als zakelijke etalage.' },
    ],
  },
  trust: {
    kicker: 'Garanties',
    title: 'Volledige transparantie en zekerheid',
  },
  contact: {
    kicker: 'Direct contact',
    title: 'Laten we uw nieuwe digitale positie realiseren.',
    formTitle: 'Vraag een offerte op maat aan',
    submitBtn: 'WhatsApp-aanvraag voorbereiden',
    serviceOptions: [
      'Eenvoudige Website (R$ 250 – R$ 580)',
      'Essentiële Website (R$ 600 – R$ 1.000)',
      'Premium Website (R$ 1.500 – R$ 2.600)',
      'Logo-ontwerp (R$ 260 – R$ 430)',
      'Instagram-posts (R$ 680 – R$ 840)',
      'Bio & Pro Instagram (R$ 460 – R$ 620)',
      'Offerte op Maat (Specifiek project)',
    ],
  },
  footer: {
    themeLightLabel: 'Licht thema',
    themeDarkLabel: 'Donker thema',
  },
  floating: {
    ctaLabel: 'WhatsApp Offerte',
    scrollToTopAria: 'Terug naar boven',
  },
});

export const ru: TranslationSchema = localizeFromEn({
  breadcrumbHome: 'Главная',
  nav: {
    links: [
      { label: 'О нас', href: '#sobre' },
      { label: 'Услуги', href: '#servicos' },
      { label: 'Портфолио', href: '#portfolio' },
      { label: 'Тарифы', href: '#planos' },
      { label: 'Контакты', href: '#contato' },
    ],
    cta: 'Запросить расчёт',
    mobileCta: 'Расчёт в WhatsApp',
    switchLanguageLabel: 'Выбрать язык',
    languageMenuTitle: 'Язык сайта',
  },
  hero: {
    city: 'Порту-Алегри, RS · Бразилия',
    tagline: 'Агентство сайтов и цифрового присутствия',
    themeDark: 'Тёмная тема',
    themeLight: 'Светлая тема',
    h1Line1: 'Проекты, которые продают ещё',
    h1Line2Prefix: 'до того, как клиент',
    h1Highlight: 'свяжется с вами!',
    subtitle:
      'Эксклюзивные сайты, премиальный брендинг и стратегия в Instagram для локального бизнеса — экспресс-запуск за 2–4 дня.',
    primaryCta: 'Запросить расчёт в WhatsApp',
    secondaryCta: 'Смотреть проекты',
    imageKicker: 'Эксклюзивный дизайн · Срок 2–4 дня',
    imageCaption: 'Цифровое присутствие, вызывающее доверие с первых секунд',
  },
  about: {
    kicker: 'Об агентстве',
    title: 'Ваш бренд создан не для того, чтобы теряться среди конкурентов.',
    cta: 'Связаться со специалистом',
  },
  metrics: {
    kicker: 'Подтверждённый опыт',
    title: 'Цифры, подтверждающие авторитет вашего бренда',
  },
  services: {
    kicker: 'Наши услуги',
    title: 'Индивидуальные решения для лидерства на локальном рынке.',
    topCta: 'Индивидуальный расчёт',
    cardCta: 'Выбрать услугу',
  },
  portfolio: {
    kicker: 'Избранные работы',
    title: 'Проекты, созданные для доверия и реальных обращений клиентов.',
    categories: { all: 'Все', sites: 'Сайты', branding: 'Брендинг', instagram: 'Instagram' },
    viewDetails: 'Подробнее',
    modalCta: 'Хочу такой же результат',
  },
  caseStudies: {
    kicker: 'Подробные кейсы',
    title: 'От задачи бизнеса к точному решению и измеримым результатам.',
    cta: 'Запустить похожий проект',
  },
  testimonials: {
    kicker: 'Отзывы',
    title: 'Компании, усилившие свой бренд вместе с Dual Vision.',
  },
  pricing: {
    kicker: 'Тарифы и стоимость',
    title: 'Комплексные цифровые пакеты для роста, продаж и имиджа.',
    mostPopular: 'Хит выбора',
    selected: 'Выбрано',
    addonsKicker: 'Дополнительные услуги',
    addonsTitle: 'Айдентика и Instagram для цельного позиционирования',
    addonsCta: 'Запросить расчёт',
    addonIncluded: 'Включено',
    addonSelect: 'Выбрать',
    plans: [
      { id: 'site-simples', name: 'Простой сайт', target: 'Идеально для быстрого и профессионального старта.', delivery: 'Срок 2–4 дня', pricePrefix: 'От', priceRange: 'R$ 250 до R$ 580', features: ['Одностраничный сайт', 'Современный адаптивный дизайн', 'Кнопка WhatsApp', 'Быстрый запуск'], ctaLabel: 'Запросить расчёт', whatsappMessage: 'Здравствуйте, Dual Vision! Интересует Простой сайт (R$ 250–580).' },
      { id: 'site-essencial', name: 'Базовый сайт', target: 'Самый популярный формат для укрепления доверия и заявок.', delivery: 'Срок 2–4 дня', pricePrefix: 'От', priceRange: 'R$ 600 до R$ 1.000', highlighted: true, features: ['Многостраничный сайт', 'Интеграция с WhatsApp', 'Форма обратной связи', 'Базовое SEO', 'Поддержка специалистов'], ctaLabel: 'Выбрать в WhatsApp', whatsappMessage: 'Здравствуйте, Dual Vision! Интересует Базовый сайт (R$ 600–1.000).' },
      { id: 'site-premium', name: 'Премиум сайт', target: 'Полный индивидуальный проект для максимальной конверсии.', delivery: 'Срок 2–4 дня', pricePrefix: 'От', priceRange: 'R$ 1.500 до R$ 2.600', features: ['Индивидуальный проект под ключ', 'Эксклюзивный стратегический дизайн', 'Расширенные интеграции', 'Продвинутое SEO', 'Приоритетная поддержка'], ctaLabel: 'Полное предложение', whatsappMessage: 'Здравствуйте, Dual Vision! Интересует Премиум сайт (R$ 1.500–2.600).' },
    ],
    additionalServices: [
      { id: 'criacao-logo', name: 'Разработка логотипа', pricePrefix: 'От', priceRange: 'R$ 260 до R$ 430', description: 'Эксклюзивный логотип, подчёркивающий статус и доверие.' },
      { id: 'posts-instagram', name: 'Посты для Instagram', pricePrefix: 'От', priceRange: 'R$ 680 до R$ 840', description: 'Визуальный контент для укрепления бренда и привлечения заявок.' },
      { id: 'bio-instagram', name: 'Оформление профиля Instagram', pricePrefix: 'От', priceRange: 'R$ 460 до R$ 620', description: 'Полная настройка шапки и профиля как коммерческой витрины.' },
    ],
  },
  trust: {
    kicker: 'Гарантии качества',
    title: 'Прозрачный процесс и надёжный результат',
  },
  contact: {
    kicker: 'Прямой контакт',
    title: 'Воплотим новое цифровое позиционирование вашего бизнеса.',
    formTitle: 'Индивидуальный расчёт проекта',
    submitBtn: 'Отправить заявку в WhatsApp',
    serviceOptions: [
      'Простой сайт (R$ 250 – R$ 580)',
      'Базовый сайт (R$ 600 – R$ 1.000)',
      'Премиум сайт (R$ 1.500 – R$ 2.600)',
      'Разработка логотипа (R$ 260 – R$ 430)',
      'Посты для Instagram (R$ 680 – R$ 840)',
      'Оформление профиля Instagram (R$ 460 – R$ 620)',
      'Индивидуальный расчёт (Проект под ключ)',
    ],
  },
  footer: {
    themeLightLabel: 'Светлая тема',
    themeDarkLabel: 'Тёмная тема',
  },
  floating: {
    ctaLabel: 'Расчёт в WhatsApp',
    scrollToTopAria: 'Наверх',
  },
});
