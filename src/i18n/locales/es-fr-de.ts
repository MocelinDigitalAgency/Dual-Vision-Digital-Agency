import { IMAGES } from '../../data/agencyData';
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

export const es: TranslationSchema = localizeFromEn({
  breadcrumbHome: 'Inicio',
  breadcrumbAria: 'Ruta de navegación',
  nav: {
    links: [
      { label: 'Nosotros', href: '#sobre' },
      { label: 'Servicios', href: '#servicos' },
      { label: 'Portafolio', href: '#portfolio' },
      { label: 'Planes', href: '#planos' },
      { label: 'Contacto', href: '#contato' },
    ],
    cta: 'Solicitar presupuesto',
    mobileCta: 'Solicitar presupuesto por WhatsApp',
    readingMode: 'Modo visual',
    darkName: 'Oscuro (Burdeos)',
    lightName: 'Claro (Marfil)',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    switchLanguageLabel: 'Seleccionar idioma',
    languageMenuTitle: 'Idioma del sitio',
    primaryAria: 'Navegación principal',
    mobileAria: 'Menú móvil',
  },
  hero: {
    city: 'Porto Alegre, RS · Brasil',
    tagline: 'Agencia de Sitios Web y Presencia Digital',
    themeDark: 'Modo Oscuro',
    themeLight: 'Modo Claro',
    themeAriaPrefix: 'Cambiar tema visual (actual:',
    h1Line1: 'Proyectos que venden antes',
    h1Line2Prefix: 'incluso, de que el cliente',
    h1Highlight: 'entre en contacto!',
    subtitle:
      'Sitios exclusivos, identidades visuales sofisticadas y posicionamiento estratégico para empresas de Porto Alegre y Región — entrega exprés en 2 a 4 días.',
    primaryCta: 'Solicitar presupuesto por WhatsApp',
    primaryWhatsappMsg: '¡Hola, Dual Vision! Quiero solicitar un presupuesto personalizado para mi empresa.',
    secondaryCta: 'Ver proyectos realizados',
    imageKicker: 'Diseño exclusivo · Entrega en 2–4 días',
    imageCaption: 'Presencia digital creada para transmitir confianza inmediata',
    stats: [
      { value: '+4', label: 'Años de trayectoria', detail: 'Atendiendo empresas en Porto Alegre y Área Metropolitana' },
      { value: '+120', label: 'Proyectos entregados', detail: 'Sitios web, marcas y posicionamiento digital de alto nivel' },
      { value: '2 a 4', label: 'Días de entrega', detail: 'Plazo exprés con acabado editorial y estratégico' },
      { value: '98%', label: 'Clientes satisfechos', detail: 'Empresas locales que ampliaron autoridad y facturación' },
    ],
  },
  marquee: {
    ariaLabel: 'Empresas atendidas',
    headingPrefix: 'Negocios de Porto Alegre y región que eligen a',
  },
  about: {
    kicker: 'Sobre la agencia',
    title: 'Tu marca no fue creada para ser solo una más en el mundo digital.',
    paragraph1Prefix: '',
    paragraph1Brand: 'Dual Vision Digital Agency',
    paragraph1Suffix:
      ' transforma negocios de Porto Alegre y Región en marcas de prestigio y autoridad digital. Especializados en sitios exclusivos, logotipos sofisticados e Instagram estratégico.',
    paragraph2:
      'Mientras la competencia usa páginas genéricas, estructuramos tu presencia para destacar de inmediato y convertir visitas en oportunidades reales.',
    cta: 'Hablar con un especialista',
    differentials: [
      { number: '01', title: 'Entrega Exprés de Alto Nivel', description: 'Proyectos exclusivos en 2 a 4 días uniendo rapidez, elegancia y excelencia técnica.' },
      { number: '02', title: 'Garantía de Calidad', description: 'Cuidado riguroso en cada detalle tipográfico, estructural y comercial.' },
      { number: '03', title: 'Soporte Técnico 12 Horas', description: 'Asistencia directa y humana con nuestro equipo tras la publicación.' },
      { number: '04', title: 'Seguridad y Transparencia', description: 'Pagos seguros y seguimiento claro desde el briefing hasta el lanzamiento.' },
    ],
  },
  metrics: {
    kicker: 'Credibilidad comprobada',
    title: 'Números que respaldan la autoridad de tu marca',
    subtitle: 'Resultados con atención 100% humana, entrega en 2 a 4 días y enfoque local.',
    stats: [
      { id: 'sites-entregues', target: 50, prefix: '+', label: 'Sitios Entregados', context: 'Páginas a medida pensadas para convertir visitas en contactos por WhatsApp.' },
      { id: 'indice-satisfacao', target: 100, suffix: '%', label: 'Satisfacción', context: 'Garantía de revisión, transparencia total y soporte técnico de 12 horas.' },
      { id: 'anos-excelencia', target: 3, suffix: ' años', label: 'Años de Excelencia', context: 'Experiencia elevando marcas de Porto Alegre y Región a un nivel premium.' },
    ],
  },
  services: {
    kicker: 'Nuestros servicios',
    title: 'Soluciones a medida para posicionar tu empresa en la cima del mercado.',
    topCta: 'Solicitar presupuesto a medida',
    cardFooterNote: 'Entrega rápida (2–4 días) · Revisión garantizada',
    cardCta: 'Elegir este servicio',
    items: [
      { id: 'sites', number: '01', subtitle: 'Diseño Web & Conversión', title: 'Desarrollo de Sitios Web Exclusivos', description: 'Sitios de alto estándar con diseño refinado y autoridad antes del primer contacto.', deliverables: ['Diseño 100% a medida (sin plantillas genéricas)', 'Estructura enfocada en conversión a WhatsApp', 'Velocidad optimizada y mobile-first', 'SEO local para Porto Alegre y Región'], whatsappMessage: '¡Hola, Dual Vision! Me interesa Desarrollo de Sitios Web Exclusivos.', featured: true },
      { id: 'branding', number: '02', subtitle: 'Identidad & Logotipo', title: 'Branding e Identidad Visual Premium', description: 'Logotipos exclusivos e identidades estratégicas para proyectar credibilidad inmediata.', deliverables: ['Logotipo principal y variaciones', 'Paleta, tipografía y manual de marca', 'Papelería y materiales digitales'], whatsappMessage: '¡Hola, Dual Vision! Quiero cotizar Branding e Identidad Visual.' },
      { id: 'instagram-design', number: '03', subtitle: 'Contenido & Arte', title: 'Diseño Estratégico para Instagram', description: 'Piezas visuales sofisticadas para fortalecer tu marca y atraer clientes calificados.', deliverables: ['Dirección de arte para feed e historias', 'Plantillas editables de alto nivel', 'Estética alineada a la marca'], whatsappMessage: '¡Hola, Dual Vision! Quiero saber sobre Diseño para Instagram.' },
      { id: 'instagram-positioning', number: '04', subtitle: 'Bio & Perfil Pro', title: 'Posicionamiento e Instagram Profesional', description: 'Biografía estratégica y optimización integral para convertir tu perfil en una vitrina premium.', deliverables: ['Reestructuración de bio y enlaces de conversión', 'Portadas de destacados a medida', 'Diagnóstico de autoridad'], whatsappMessage: '¡Hola, Dual Vision! Quiero optimizar mi Instagram Profesional.', featured: true },
    ],
  },
  portfolio: {
    kicker: 'Portafolio seleccionado',
    title: 'Proyectos diseñados para generar credibilidad y atraer clientes reales.',
    categories: { all: 'Todos', sites: 'Sitios', branding: 'Branding', instagram: 'Instagram' },
    showing: 'Mostrando',
    projectSingular: 'proyecto',
    projectPlural: 'proyectos',
    inCategory: 'en',
    resetFilter: 'Mostrar todas',
    viewDetails: 'Ver detalles',
    readDetails: 'Leer detalles',
    challengeHeading: 'Desafío del cliente',
    solutionHeading: 'Solución Dual Vision',
    outcomeLabel: 'Resultado alcanzado',
    modalCta: 'Quiero un resultado así',
  },
  caseStudies: {
    kicker: 'Casos de estudio detallados',
    title: 'Del problema real a la ejecución estratégica y los resultados medibles.',
    caseLabel: 'Caso de estudio',
    problemHeading: 'Problema del cliente',
    solutionHeading: 'Solución Dual Vision',
    implementedHeading: 'Qué se implementó',
    resultsHeading: 'Resultados alcanzados',
    cta: 'Iniciar proyecto similar',
  },
  testimonials: {
    kicker: 'Testimonios',
    title: 'Empresarios de Porto Alegre y Región que elevaron su marca con Dual Vision.',
  },
  pricing: {
    kicker: 'Planes y valores',
    title: 'Soluciones digitales completas para crecer, vender y destacar en línea.',
    helper: 'Haz clic en un plan para comparar entregables y agrega servicios adicionales a tu presupuesto.',
    mostPopular: 'Más elegido',
    selected: 'Seleccionado',
    addonsKicker: 'Servicios adicionales',
    addonsTitle: 'Identidad visual e Instagram para completar tu presencia',
    addonsCta: 'Solicitar presupuesto',
    addonIncluded: 'Incluido',
    addonSelect: 'Seleccionar',
    planSelectedLabel: 'Paquete seleccionado:',
    addonsEmptyPrompt: 'Selecciona uno o más adicionales arriba para incluir en tu presupuesto.',
    addonsSelectedHeading: 'Adicionales seleccionados:',
    addonsClearSelection: 'Limpiar selección',
    addonsIncludeInQuote: 'Incluir en el presupuesto',
    plans: [
      { id: 'site-simples', name: 'Sitio Simple', target: 'Ideal para empresas que necesitan presencia rápida y profesional.', delivery: 'Entrega en 2 a 4 días', pricePrefix: 'Desde', priceRange: 'R$ 250 a R$ 580', features: ['Sitio institucional (1 página)', 'Diseño moderno y responsivo', 'Contacto directo (WhatsApp)', 'Entrega rápida'], ctaLabel: 'Solicitar presupuesto', whatsappMessage: '¡Hola, Dual Vision! Me interesa Sitio Simple (R$ 250 a R$ 580).' },
      { id: 'site-essencial', name: 'Sitio Esencial', target: 'El formato más elegido para construir autoridad y captar clientes.', delivery: 'Entrega en 2 a 4 días', pricePrefix: 'Desde', priceRange: 'R$ 600 a R$ 1.000', highlighted: true, features: ['Sitio profesional (multipágina)', 'Integración con WhatsApp', 'Formulario de contacto', 'Optimización SEO básica', 'Soporte especializado'], ctaLabel: 'Quiero este plan por WhatsApp', whatsappMessage: '¡Hola, Dual Vision! Me interesa Sitio Esencial (R$ 600 a R$ 1.000).' },
      { id: 'site-premium', name: 'Sitio Premium', target: 'Proyecto completo y estratégico para máxima conversión.', delivery: 'Entrega en 2 a 4 días', pricePrefix: 'Desde', priceRange: 'R$ 1.500 a R$ 2.600', features: ['Sitio completo y personalizado', 'Diseño exclusivo estratégico', 'Integraciones avanzadas', 'SEO avanzado', 'Soporte prioritario'], ctaLabel: 'Solicitar propuesta completa', whatsappMessage: '¡Hola, Dual Vision! Me interesa Sitio Premium (R$ 1.500 a R$ 2.600).' },
    ],
    additionalServices: [
      { id: 'criacao-logo', name: 'Creación de Logo', pricePrefix: 'Desde', priceRange: 'R$ 260 a R$ 430', description: 'Logotipo exclusivo para transmitir elegancia y credibilidad.' },
      { id: 'posts-instagram', name: 'Posts para Instagram', pricePrefix: 'Desde', priceRange: 'R$ 680 a R$ 840', description: 'Contenidos visuales estratégicos para fortalecer tu marca.' },
      { id: 'bio-instagram', name: 'Biografía e Instagram Profesional', pricePrefix: 'Desde', priceRange: 'R$ 460 a R$ 620', description: 'Optimización completa de perfil y bio para atraer clientes.' },
    ],
  },
  trust: {
    kicker: 'Garantías y compromiso',
    title: 'Contrata con total tranquilidad y transparencia',
    subtitle: 'Proceso directo, atención 100% humana y entrega exprés de 2 a 4 días.',
    badges: [
      { id: 'secure-payment', title: 'Seguridad y Transparencia', subtitle: 'Claridad desde el día uno', description: 'Alcance y valores acordados por adelantado, pagos seguros y cero costos ocultos.' },
      { id: 'support-12h', title: 'Soporte Técnico 12h', subtitle: 'Atención 100% Humana', description: 'Canal directo por WhatsApp con nuestro equipo para dudas y soporte post-entrega.' },
      { id: 'satisfaction-guarantee', title: 'Garantía de Revisión', subtitle: 'Acabado aprobado por ti', description: 'Rondas de revisión incluidas para asegurar un resultado fiel a tu marca.' },
    ],
  },
  contact: {
    kicker: 'Contacto directo',
    title: 'Hagamos realidad la nueva presencia digital de tu empresa.',
    subtitle: 'Completa tus datos para generar tu briefing o escríbenos por WhatsApp.',
    whatsappLabel: 'WhatsApp comercial',
    instagramLabel: 'Instagram oficial',
    locationLabel: 'Área de atención',
    locationValue: 'Porto Alegre · RS y Región Metropolitana',
    successTitle: 'Briefing listo para enviar',
    successDesc: 'Compilamos tu información. Haz clic abajo para abrir WhatsApp con el mensaje listo:',
    sendWhatsAppBtn: 'Enviar por WhatsApp',
    editInfoBtn: 'Editar datos',
    formTitle: 'Solicita un presupuesto personalizado',
    formSubtitle: 'Respuesta rápida y entrega exprés en 2 a 4 días.',
    nameLabel: 'Tu nombre *',
    namePlaceholder: 'Ej: Mariana Souza',
    companyLabel: 'Empresa o rubro *',
    companyPlaceholder: 'Ej: Clínica Dental en POA',
    phoneLabel: 'WhatsApp *',
    serviceLabel: 'Servicio de interés',
    serviceOptions: [
      'Sitio Simple (R$ 250 – R$ 580)',
      'Sitio Esencial (R$ 600 – R$ 1.000)',
      'Sitio Premium (R$ 1.500 – R$ 2.600)',
      'Creación de Logo (R$ 260 – R$ 430)',
      'Posts para Instagram (R$ 680 – R$ 840)',
      'Biografía e Instagram Profesional (R$ 460 – R$ 620)',
      'Presupuesto Personalizado (Proyecto a medida)',
    ],
    messageLabel: 'Cuéntanos brevemente tu objetivo (opcional)',
    submitBtn: 'Preparar solicitud por WhatsApp',
    directCallLink: 'O escribir ahora',
  },
  footer: {
    summary: 'Porto Alegre, RS · Sitios exclusivos, identidad visual e Instagram estratégico para empresas locales.',
    themeToLight: 'Cambiar a tema claro',
    themeToDark: 'Cambiar a tema oscuro',
    themeLightLabel: 'Tema Claro',
    themeDarkLabel: 'Tema Oscuro',
    copyrightSuffix: 'Dual Vision Digital Agency. Todos los derechos reservados.',
  },
  floating: {
    tooltipHighlight: 'Atención humana directa',
    tooltipSuffix: 'Solicita tu presupuesto',
    ariaLabel: 'Solicitar presupuesto por WhatsApp',
    ctaLabel: 'Presupuesto WhatsApp',
    scrollToTopAria: 'Volver arriba',
  },
});

export const fr: TranslationSchema = localizeFromEn({
  breadcrumbHome: 'Accueil',
  nav: {
    links: [
      { label: 'À propos', href: '#sobre' },
      { label: 'Services', href: '#servicos' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Tarifs', href: '#planos' },
      { label: 'Contact', href: '#contato' },
    ],
    cta: 'Demander un devis',
    mobileCta: 'Demander un devis sur WhatsApp',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    switchLanguageLabel: 'Choisir la langue',
    languageMenuTitle: 'Langue du site',
  },
  hero: {
    tagline: 'Agence Web & Présence Digitale',
    themeDark: 'Mode Sombre',
    themeLight: 'Mode Clair',
    h1Line1: 'Des projets qui vendent avant',
    h1Line2Prefix: 'même que le client',
    h1Highlight: 'ne vous contacte !',
    subtitle:
      'Sites web sur mesure, identités visuelles raffinées et stratégie Instagram pour les entreprises de Porto Alegre & Région — livraison express en 2 à 4 jours.',
    primaryCta: 'Demander un devis sur WhatsApp',
    secondaryCta: 'Voir les réalisations',
    imageKicker: 'Design exclusif · Livraison 2–4 jours',
    imageCaption: 'Présence digitale conçue pour inspirer confiance immédiatement',
  },
  about: {
    kicker: 'À propos de l’agence',
    title: 'Votre marque n’a pas été créée pour passer inaperçue en ligne.',
    cta: 'Parler à un spécialiste',
  },
  metrics: {
    kicker: 'Crédibilité prouvée',
    title: 'Des chiffres qui renforcent votre autorité',
  },
  services: {
    kicker: 'Nos services',
    title: 'Solutions sur mesure pour hisser votre entreprise au sommet.',
    topCta: 'Demander un devis sur mesure',
    cardCta: 'Choisir ce service',
  },
  portfolio: {
    kicker: 'Portfolio sélectionné',
    title: 'Des projets conçus pour inspirer confiance et convertir.',
    categories: { all: 'Tous', sites: 'Sites Web', branding: 'Branding', instagram: 'Instagram' },
    viewDetails: 'Voir détails',
    modalCta: 'Je veux ce résultat',
  },
  caseStudies: {
    kicker: 'Études de cas détaillées',
    title: 'Du besoin réel à l’exécution et aux résultats mesurables.',
    cta: 'Lancer un projet similaire',
  },
  testimonials: {
    kicker: 'Témoignages',
    title: 'Entreprises ayant élevé leur image avec Dual Vision.',
  },
  pricing: {
    kicker: 'Investissement transparent',
    title: 'Formules digitales complètes pour croître, vendre et vous démarquer.',
    mostPopular: 'Le plus choisi',
    selected: 'Sélectionné',
    addonsKicker: 'Services complémentaires',
    addonsTitle: 'Identité visuelle et Instagram pour compléter votre présence',
    addonsCta: 'Demander un devis',
    addonIncluded: 'Inclus',
    addonSelect: 'Sélectionner',
    plans: [
      { id: 'site-simples', name: 'Site Simple', target: 'Idéal pour une présence rapide et professionnelle.', delivery: 'Livraison 2–4 jours', pricePrefix: 'À partir de', priceRange: 'R$ 250 à R$ 580', features: ['Site vitrine (1 page)', 'Design moderne & responsive', 'Contact direct WhatsApp', 'Livraison rapide'], ctaLabel: 'Demander un devis', whatsappMessage: 'Bonjour Dual Vision ! Je souhaite le forfait Site Simple (R$ 250 à R$ 580).' },
      { id: 'site-essencial', name: 'Site Essentiel', target: 'Notre formule phare pour bâtir votre autorité.', delivery: 'Livraison 2–4 jours', pricePrefix: 'À partir de', priceRange: 'R$ 600 à R$ 1.000', highlighted: true, features: ['Site multipages professionnel', 'Intégration WhatsApp', 'Formulaire de contact', 'SEO de base', 'Support dédié'], ctaLabel: 'Choisir sur WhatsApp', whatsappMessage: 'Bonjour Dual Vision ! Je souhaite le forfait Site Essentiel (R$ 600 à R$ 1.000).' },
      { id: 'site-premium', name: 'Site Premium', target: 'Plateforme complète sur mesure pour une conversion maximale.', delivery: 'Livraison 2–4 jours', pricePrefix: 'À partir de', priceRange: 'R$ 1.500 à R$ 2.600', features: ['Site complet personnalisé', 'Design stratégique exclusif', 'Intégrations avancées', 'SEO avancé', 'Support prioritaire'], ctaLabel: 'Demander une offre complète', whatsappMessage: 'Bonjour Dual Vision ! Je souhaite le forfait Site Premium (R$ 1.500 à R$ 2.600).' },
    ],
    additionalServices: [
      { id: 'criacao-logo', name: 'Création de Logo', pricePrefix: 'À partir de', priceRange: 'R$ 260 à R$ 430', description: 'Logo exclusif exprimant élégance et crédibilité.' },
      { id: 'posts-instagram', name: 'Posts Instagram', pricePrefix: 'À partir de', priceRange: 'R$ 680 à R$ 840', description: 'Visuels stratégiques pour attirer des clients qualifiés.' },
      { id: 'bio-instagram', name: 'Bio & Instagram Pro', pricePrefix: 'À partir de', priceRange: 'R$ 460 à R$ 620', description: 'Optimisation complète du profil en vitrine commerciale.' },
    ],
  },
  trust: {
    kicker: 'Garanties',
    title: 'Un accompagnement clair pour votre sérénité',
  },
  contact: {
    kicker: 'Contact direct',
    title: 'Donnons vie au nouveau positionnement digital de votre marque.',
    formTitle: 'Demander un devis personnalisé',
    submitBtn: 'Préparer la demande WhatsApp',
    serviceOptions: [
      'Site Simple (R$ 250 – R$ 580)',
      'Site Essentiel (R$ 600 – R$ 1.000)',
      'Site Premium (R$ 1.500 – R$ 2.600)',
      'Création de Logo (R$ 260 – R$ 430)',
      'Posts Instagram (R$ 680 – R$ 840)',
      'Bio & Instagram Pro (R$ 460 – R$ 620)',
      'Devis Personnalisé (Projet sur mesure)',
    ],
  },
  footer: {
    themeLightLabel: 'Thème Clair',
    themeDarkLabel: 'Thème Sombre',
  },
  floating: {
    ctaLabel: 'Devis WhatsApp',
    scrollToTopAria: 'Haut de page',
  },
});

export const de: TranslationSchema = localizeFromEn({
  breadcrumbHome: 'Start',
  nav: {
    links: [
      { label: 'Über uns', href: '#sobre' },
      { label: 'Leistungen', href: '#servicos' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Preise', href: '#planos' },
      { label: 'Kontakt', href: '#contato' },
    ],
    cta: 'Angebot anfordern',
    mobileCta: 'Angebot per WhatsApp anfordern',
    switchLanguageLabel: 'Sprache wählen',
    languageMenuTitle: 'Website-Sprache',
  },
  hero: {
    tagline: 'Agentur für Websites & Digitale Präsenz',
    themeDark: 'Dunkelmodus',
    themeLight: 'Hellmodus',
    h1Line1: 'Projekte, die verkaufen,',
    h1Line2Prefix: 'noch bevor der Kunde',
    h1Highlight: 'Kontakt aufnimmt!',
    subtitle:
      'Maßgeschneiderte Websites, edle Markenidentitäten und strategisches Instagram-Marketing für Unternehmen in Porto Alegre & Region — Express-Lieferung in 2 bis 4 Tagen.',
    primaryCta: 'Angebot per WhatsApp anfordern',
    secondaryCta: 'Projekte ansehen',
    imageKicker: 'Exklusives Design · 2–4 Tage Lieferung',
    imageCaption: 'Digitale Präsenz für sofortiges Vertrauen',
  },
  about: {
    kicker: 'Über die Agentur',
    title: 'Ihre Marke verdient mehr als einen gewöhnlichen Webauftritt.',
    cta: 'Jetzt mit Spezialist sprechen',
  },
  metrics: {
    kicker: 'Bewiesene Autorität',
    title: 'Zahlen, die Ihre Markenstärke belegen',
  },
  services: {
    kicker: 'Unsere Leistungen',
    title: 'Maßgeschneiderte Lösungen für Ihre Spitzenposition.',
    topCta: 'Individuelles Angebot anfordern',
    cardCta: 'Leistung wählen',
  },
  portfolio: {
    kicker: 'Ausgewähltes Portfolio',
    title: 'Projekte für Glaubwürdigkeit und echte Kundenanfragen.',
    categories: { all: 'Alle', sites: 'Websites', branding: 'Branding', instagram: 'Instagram' },
    viewDetails: 'Details ansehen',
    modalCta: 'Ähnliches Ergebnis anfragen',
  },
  caseStudies: {
    kicker: 'Detaillierte Fallstudien',
    title: 'Vom echten Engpass zur Umsetzung und messbarem Wachstum.',
    cta: 'Ähnliches Projekt starten',
  },
  testimonials: {
    kicker: 'Referenzen',
    title: 'Unternehmen, die ihre Marke mit Dual Vision gestärkt haben.',
  },
  pricing: {
    kicker: 'Transparente Investition',
    title: 'Komplette digitale Pakete für Wachstum und Konversion.',
    mostPopular: 'Beliebteste Wahl',
    selected: 'Ausgewählt',
    addonsKicker: 'Zusatzleistungen',
    addonsTitle: 'Markenidentität & Instagram als perfekte Ergänzung',
    addonsCta: 'Angebot anfordern',
    addonIncluded: 'Enthalten',
    addonSelect: 'Auswählen',
    plans: [
      { id: 'site-simples', name: 'Simple Website', target: 'Ideal für einen schnellen, professionellen Start.', delivery: '2–4 Tage', pricePrefix: 'Ab', priceRange: 'R$ 250 bis R$ 580', features: ['1-Seiten-Website', 'Modernes Responsive Design', 'Direkter WhatsApp-Kontakt', 'Schnelle Lieferung'], ctaLabel: 'Angebot anfordern', whatsappMessage: 'Hallo Dual Vision! Interesse an Simple Website (R$ 250–580).' },
      { id: 'site-essencial', name: 'Essential Website', target: 'Unser beliebtestes Paket für Autorität und Leads.', delivery: '2–4 Tage', pricePrefix: 'Ab', priceRange: 'R$ 600 bis R$ 1.000', highlighted: true, features: ['Mehrseitige Website', 'WhatsApp-Integration', 'Kontaktformular', 'Basis-SEO', 'Fester Ansprechpartner'], ctaLabel: 'Per WhatsApp wählen', whatsappMessage: 'Hallo Dual Vision! Interesse an Essential Website (R$ 600–1.000).' },
      { id: 'site-premium', name: 'Premium Website', target: 'Maßgeschneiderte Komplettlösung für maximale Konversion.', delivery: '2–4 Tage', pricePrefix: 'Ab', priceRange: 'R$ 1.500 bis R$ 2.600', features: ['Vollständig individuell', 'Strategisches Design', 'Erweiterte Integrationen', 'Erweitertes SEO', 'Prioritäts-Support'], ctaLabel: 'Angebot anfordern', whatsappMessage: 'Hallo Dual Vision! Interesse an Premium Website (R$ 1.500–2.600).' },
    ],
    additionalServices: [
      { id: 'criacao-logo', name: 'Logo-Design', pricePrefix: 'Ab', priceRange: 'R$ 260 bis R$ 430', description: 'Exklusives Logo für Eleganz und Glaubwürdigkeit.' },
      { id: 'posts-instagram', name: 'Instagram-Beiträge', pricePrefix: 'Ab', priceRange: 'R$ 680 bis R$ 840', description: 'Strategische Visuals zur Kundengewinnung.' },
      { id: 'bio-instagram', name: 'Bio & Pro Instagram', pricePrefix: 'Ab', priceRange: 'R$ 460 bis R$ 620', description: 'Komplette Profiloptimierung als digitales Schaufenster.' },
    ],
  },
  trust: {
    kicker: 'Garantien',
    title: 'Klare Zusagen für Ihre Sicherheit',
  },
  contact: {
    kicker: 'Direkter Kontakt',
    title: 'Lassen Sie uns Ihre neue digitale Positionierung umsetzen.',
    formTitle: 'Individuelles Angebot anfordern',
    submitBtn: 'WhatsApp-Anfrage vorbereiten',
    serviceOptions: [
      'Simple Website (R$ 250 – R$ 580)',
      'Essential Website (R$ 600 – R$ 1.000)',
      'Premium Website (R$ 1.500 – R$ 2.600)',
      'Logo-Design (R$ 260 – R$ 430)',
      'Instagram-Beiträge (R$ 680 – R$ 840)',
      'Bio & Pro Instagram (R$ 460 – R$ 620)',
      'Individuelles Angebot (Projekt nach Maß)',
    ],
  },
  footer: {
    themeLightLabel: 'Helles Design',
    themeDarkLabel: 'Dunkles Design',
  },
  floating: {
    ctaLabel: 'WhatsApp-Angebot',
    scrollToTopAria: 'Nach oben',
  },
});
