export const WHATSAPP_DISPLAY = '(51) 9748-7354';
export const WHATSAPP_NUMBER = '555197487354';
export const INSTAGRAM_URL =
  'https://www.instagram.com/dualvision.digitalagency?psln=MW5zOXl3ZTBhc2ht&utm_source=qr';

export const LOGO_URL =
  '/assets/aistudio/WhatsApp_Image_2026-11-17_at_16.42.20_f74d65c4.jpeg';

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Olá, Dual Vision! Gostaria de solicitar um orçamento personalizado para elevar a presença digital da minha empresa.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_agency_showcase_1794944027751.jpg',
  about: '/src/assets/images/about_studio_architecture_1794944029829.jpg',
  portfolioSite: '/src/assets/images/portfolio_site_clinica_1794944028339.jpg',
  portfolioBranding: '/src/assets/images/portfolio_branding_veloce_1794944029270.jpg',
  portfolioInstagram: '/src/assets/images/portfolio_instagram_grid_1794944029885.jpg',
};

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export const AGENCY_STATS: StatItem[] = [
  {
    value: '+4',
    label: 'Anos de atuação',
    detail: 'Atendendo empresas em Porto Alegre e Região Metropolitana',
  },
  {
    value: '+120',
    label: 'Projetos entregues',
    detail: 'Sites, marcas e posicionamentos digitais de alto padrão',
  },
  {
    value: '2 a 4',
    label: 'Dias de entrega',
    detail: 'Prazo expresso com acabamento editorial e estratégico',
  },
  {
    value: '98%',
    label: 'Clientes satisfeitos',
    detail: 'Empresas locais que ampliaram autoridade e faturamento',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  whatsappMessage: string;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'sites',
    number: '01.',
    title: 'Desenvolvimento de Sites Exclusivos',
    description:
      'Sites de alto padrão, com design sofisticado, navegação intuitiva e experiências digitais que transmitem autoridade e valorizam sua marca antes mesmo do primeiro contato.',
    deliverables: [
      'Design exclusivo sob medida (sem templates genéricos)',
      'Estrutura focada em conversão para WhatsApp',
      'Velocidade otimizada e responsivo mobile-first',
      'SEO local configurado para Porto Alegre e Região',
    ],
    whatsappMessage:
      'Olá, Dual Vision! Tenho interesse em Desenvolvimento de Sites Exclusivos para a minha empresa.',
    featured: true,
  },
  {
    id: 'branding',
    number: '02.',
    title: 'Branding & Identidade Visual Premium',
    description:
      'Logotipos exclusivos e identidades visuais estratégicas, desenvolvidos para transmitir elegância, credibilidade e posicionamento profissional imediato.',
    deliverables: [
      'Criação de logotipo principal e variações',
      'Paleta cromática, tipografia e manual de marca',
      'Aplicações em papelaria e materiais digitais',
    ],
    whatsappMessage:
      'Olá, Dual Vision! Gostaria de solicitar um orçamento para Branding & Identidade Visual Premium.',
  },
  {
    id: 'instagram-design',
    number: '03.',
    title: 'Design Estratégico para Instagram',
    description:
      'Conteúdos visuais sofisticados e personalizados para fortalecer sua presença digital, despertar interesse imediato e atrair potenciais clientes qualificados.',
    deliverables: [
      'Direção de arte consistente para o feed e stories',
      'Templates editáveis de alto padrão visual',
      'Estética alinhada ao posicionamento da marca',
    ],
    whatsappMessage:
      'Olá, Dual Vision! Quero saber mais sobre Design Estratégico para Instagram.',
  },
  {
    id: 'instagram-positioning',
    number: '04.',
    title: 'Posicionamento & Instagram Profissional',
    description:
      'Biografias estratégicas e otimização completa de perfis para transformar seu Instagram em uma vitrine profissional, atrativa e de alto valor percebido.',
    deliverables: [
      'Reestruturação completa de bio e links de conversão',
      'Capas de destaques sob medida e arquitetura de perfil',
      'Diagnóstico de autoridade e clareza de oferta',
    ],
    whatsappMessage:
      'Olá, Dual Vision! Gostaria de otimizar meu perfil com Posicionamento & Instagram Profissional.',
    featured: true,
  },
];

export interface DifferentialItem {
  number: string;
  title: string;
  description: string;
}

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    number: '01',
    title: 'Entrega Expressa de Alto Padrão',
    description:
      'Projetos exclusivos desenvolvidos em apenas 2 a 4 dias, unindo agilidade real, sofisticação visual e excelência técnica.',
  },
  {
    number: '02',
    title: 'Garantia de Qualidade e Excelência',
    description:
      'Atenção rigorosa a cada detalhe tipográfico, estrutural e comercial, entregando soluções digitais profissionais.',
  },
  {
    number: '03',
    title: 'Suporte Técnico Exclusivo de 12 Horas',
    description:
      'Assistência personalizada e direta com nossa equipe, proporcionando segurança, tranquilidade e agilidade no pós-entrega.',
  },
  {
    number: '04',
    title: 'Segurança e Transparência Absoluta',
    description:
      'Pagamentos seguros e acompanhamento claro em todas as etapas do projeto, do briefing inicial à publicação final.',
  },
];

export interface BackstageProject {
  id: string;
  clientType: string;
  region: string;
  scope: string;
  stageLabel: string;
  progress: number;
  eta: string;
  note: string;
}

export const BACKSTAGE_PROJECTS: BackstageProject[] = [
  {
    id: 'bk-1',
    clientType: 'Clínica Odontológica Premium',
    region: 'Moinhos de Vento, Porto Alegre',
    scope: 'Site Exclusivo + Integração WhatsApp',
    stageLabel: 'Revisão final com o cliente',
    progress: 90,
    eta: 'Publicação em 24h',
    note: 'Ajuste fino de copywriting para implantes e otimização de velocidade no mobile antes de ir ao ar.',
  },
  {
    id: 'bk-2',
    clientType: 'Escritório de Advocacia Empresarial',
    region: 'Bela Vista, Porto Alegre',
    scope: 'Branding & Identidade Visual',
    stageLabel: 'Direção de arte aprovada',
    progress: 70,
    eta: 'Entrega em 2 dias',
    note: 'Monograma em ouro e bordô aprovado pela diretoria; finalizando manual de marca e assinaturas digitais.',
  },
  {
    id: 'bk-3',
    clientType: 'Restaurante & Parrilla Contemporânea',
    region: 'Canoas, Região Metropolitana',
    scope: 'Posicionamento & Design Instagram',
    stageLabel: 'Produção de vitrine e destaques',
    progress: 55,
    eta: 'Entrega em 3 dias',
    note: 'Reorganização completa da bio com link direto de reservas e criação de 12 artes editoriais para o feed.',
  },
  {
    id: 'bk-4',
    clientType: 'Bastidores Dual Vision',
    region: 'Agenda Semanal · Porto Alegre',
    scope: 'Sprint Expresso de 2 a 4 Dias',
    stageLabel: 'Vagas abertas esta semana',
    progress: 100,
    eta: 'Atendimento imediato',
    note: 'Limitamos os atendimentos semanais para garantir dedicação exclusiva e suporte técnico de 12 horas em cada entrega.',
  },
];

export type PortfolioCategory = 'Todos' | 'Sites' | 'Branding' | 'Instagram';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  location: string;
  category: Exclude<PortfolioCategory, 'Todos'>;
  year: string;
  metric: string;
  summary: string;
  challenge: string;
  solution: string;
  image: string;
  imageAlt: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aurum-clinica',
    title: 'Site Institucional & Conversão',
    client: 'Aurum Estética & Arquitetura Facial',
    location: 'Moinhos de Vento, Porto Alegre',
    category: 'Sites',
    year: '2026',
    metric: '+165% em agendamentos pelo WhatsApp em 60 dias',
    summary:
      'Presença digital sob medida com estética de alto padrão, desenvolvida em 3 dias para elevar o ticket médio da clínica.',
    challenge:
      'A clínica possuía atendimento presencial de alto padrão, mas o site antigo não transmitia o valor dos procedimentos nem convertia visitantes mobile.',
    solution:
      'Criamos uma vitrine digital minimalista, com carregamento instantâneo, copywriting focado em autoridade e botões estratégicos direcionando ao WhatsApp.',
    image: IMAGES.portfolioSite,
    imageAlt: 'Notebook em alumínio exibindo site de luxo desenvolvido pela Dual Vision Digital Agency',
  },
  {
    id: 'aurelius-advocacia',
    title: 'Identidade Visual & Rebranding',
    client: 'Aurelius Consultoria Empresarial',
    location: 'Bela Vista, Porto Alegre',
    category: 'Branding',
    year: '2026',
    metric: 'Reposicionamento completo com +40% no valor percebido',
    summary:
      'Sistema visual completo com logotipo em tipografia serifada, papelaria nobre e acabamento metálico.',
    challenge:
      'A consultoria atendia grandes empresas da região metropolitana, mas sua identidade visual parecia amadora diante de concorrentes nacionais.',
    solution:
      'Desenvolvemos uma marca sóbria, atemporal e imponente, acompanhada de manual de uso e kits digitais prontos para propostas comerciais.',
    image: IMAGES.portfolioBranding,
    imageAlt: 'Papelaria corporativa de luxo com acabamento metálico desenvolvido pela agência',
  },
  {
    id: 'studio-archive',
    title: 'Vitrine & Direção de Arte no Instagram',
    client: 'Studio Archive Arquitetura',
    location: 'Canoas & Porto Alegre',
    category: 'Instagram',
    year: '2025',
    metric: '3,2x mais solicitações de orçamento via Direct e WhatsApp',
    summary:
      'Otimização completa de perfil, bio estratégica e grade editorial que posiciona o escritório como referência.',
    challenge:
      'O perfil recebia visitas de leads locais, porém a falta de padrão visual e bio confusa faziam os clientes fecharem com concorrentes.',
    solution:
      'Reestruturamos a bio com proposta de valor clara, criamos destaques minimalistas e um sistema de posts editoriais de alta conversão.',
    image: IMAGES.portfolioInstagram,
    imageAlt: 'Smartphone exibindo grade editorial de Instagram desenvolvida pela agência',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  location: string;
  result: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Antes do novo site, precisávamos explicar muito no WhatsApp para justificar nossos valores. Em 3 dias a Dual Vision entregou uma presença impecável. Hoje o cliente já chega pronto para fechar.',
    author: 'Dra. Camila Ferraz',
    role: 'Sócia-Diretora',
    company: 'Aurum Estética Avançada',
    location: 'Porto Alegre, RS',
    result: '+165% em agendamentos',
  },
  {
    id: 't2',
    quote:
      'A agilidade impressiona, mas o nível de acabamento é o que realmente diferencia. Nossa nova identidade visual colocou nossa consultoria em outro patamar diante de empresários da região.',
    author: 'Ricardo Vasconcelos',
    role: 'Fundador',
    company: 'Aurelius Consultoria',
    location: 'Porto Alegre, RS',
    result: 'Entrega em 4 dias úteis',
  },
  {
    id: 't3',
    quote:
      'Nosso Instagram era apenas uma galeria sem estratégia. Depois do reposicionamento e do design criado pela Dual Vision, triplicamos os pedidos de orçamento vindos do perfil.',
    author: 'Mariana Silveira',
    role: 'Arquiteta Titular',
    company: 'Studio Archive',
    location: 'Canoas, RS',
    result: '3,2x mais orçamentos',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  delivery: string;
  priceLabel: string;
  priceNote: string;
  recommended?: boolean;
  features: string[];
  ctaLabel: string;
  whatsappMessage: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'site-simples',
    name: 'Site Simples',
    subtitle: 'Ideal para empresas que precisam marcar presença profissional rápida e objetiva.',
    delivery: 'Entrega em 2 a 4 dias',
    priceLabel: 'R$ 250 a R$ 580',
    priceNote: 'A partir de · Valores sob escopo',
    features: [
      'Site institucional (1 página)',
      'Design moderno e responsivo',
      'Contato direto (WhatsApp)',
      'Entrega rápida',
    ],
    ctaLabel: 'Solicitar orçamento',
    whatsappMessage:
      'Olá, Dual Vision! Tenho interesse no pacote Site Simples (a partir de R$ 250 a R$ 580).',
  },
  {
    id: 'site-essencial',
    name: 'Site Essencial',
    subtitle: 'Nosso formato mais procurado para estruturar autoridade e captar clientes no digital.',
    delivery: 'Entrega em 2 a 4 dias',
    priceLabel: 'R$ 600 a R$ 1.000',
    priceNote: 'A partir de · Valores sob escopo',
    recommended: true,
    features: [
      'Site profissional (multipáginas)',
      'Integração com WhatsApp',
      'Formulário de contato',
      'Otimização básica (SEO)',
      'Suporte especializado',
    ],
    ctaLabel: 'Quero este plano no WhatsApp',
    whatsappMessage:
      'Olá, Dual Vision! Tenho interesse no pacote Site Essencial (a partir de R$ 600 a R$ 1.000).',
  },
  {
    id: 'site-premium',
    name: 'Site Premium',
    subtitle: 'Projeto completo, sob medida e estratégico para máxima conversão e posicionamento.',
    delivery: 'Entrega em 2 a 4 dias',
    priceLabel: 'R$ 1.500 a R$ 2.600',
    priceNote: 'A partir de · Valores sob escopo',
    features: [
      'Site completo e personalizado',
      'Design exclusivo e estratégico',
      'Integrações avançadas',
      'SEO avançado',
      'Suporte prioritário',
    ],
    ctaLabel: 'Solicitar proposta completa',
    whatsappMessage:
      'Olá, Dual Vision! Tenho interesse no pacote Site Premium (a partir de R$ 1.500 a R$ 2.600).',
  },
];

export interface AdditionalServicePrice {
  id: string;
  name: string;
  priceRange: string;
  description: string;
  whatsappMessage: string;
}

export const ADDITIONAL_SERVICES: AdditionalServicePrice[] = [
  {
    id: 'criacao-logo',
    name: 'Criação de Logo',
    priceRange: 'A partir de R$ 260 a R$ 430',
    description: 'Logotipo exclusivo desenvolvido para transmitir elegância e credibilidade.',
    whatsappMessage:
      'Olá, Dual Vision! Tenho interesse em Criação de Logo (a partir de R$ 260 a R$ 430).',
  },
  {
    id: 'posts-instagram',
    name: 'Posts para Instagram',
    priceRange: 'A partir de R$ 680 a R$ 840',
    description: 'Conteúdos visuais estratégicos para fortalecer sua marca e atrair clientes.',
    whatsappMessage:
      'Olá, Dual Vision! Tenho interesse em Posts para Instagram (a partir de R$ 680 a R$ 840).',
  },
  {
    id: 'bio-instagram',
    name: 'Biografia e Instagram Profissional',
    priceRange: 'A partir de R$ 460 a R$ 620',
    description: 'Otimização completa de perfil e bio para transformar seu Instagram em vitrine.',
    whatsappMessage:
      'Olá, Dual Vision! Tenho interesse em Biografia e Instagram Profissional (a partir de R$ 460 a R$ 620).',
  },
];

export const PRICING_GUARANTEES: string[] = [
  'Entrega expressa (2 a 4 dias)',
  'Atendimento 100% humano',
  'Garantia de revisão',
  'Qualidade e segurança',
];

