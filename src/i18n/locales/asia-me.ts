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

export const ja: TranslationSchema = localizeFromEn({
  breadcrumbHome: 'ホーム',
  nav: {
    links: [
      { label: '私たちについて', href: '#sobre' },
      { label: 'サービス', href: '#servicos' },
      { label: '制作実績', href: '#portfolio' },
      { label: '料金プラン', href: '#planos' },
      { label: 'お問い合わせ', href: '#contato' },
    ],
    cta: 'お見積り依頼',
    mobileCta: 'WhatsAppでお見積り',
    switchLanguageLabel: '言語を選択',
    languageMenuTitle: '表示言語',
  },
  hero: {
    tagline: 'Web制作＆デジタルブランドエージェンシー',
    themeDark: 'ダークモード',
    themeLight: 'ライトモード',
    h1Line1: 'お問い合わせ前から顧客の心を動かす',
    h1Line2Prefix: '成約力のある',
    h1Highlight: 'デジタルデザインを！',
    subtitle:
      '地域企業のデジタル競争力を高めるオーダーメイドWebサイト、洗練されたロゴ、Instagram戦略を2〜4日のスピード納品でご提供します。',
    primaryCta: 'WhatsAppでお見積り依頼',
    secondaryCta: '制作実績を見る',
    imageKicker: '独自デザイン · 2〜4営業日納品',
    imageCaption: '第一印象で信頼を獲得するデジタル設計',
  },
  about: {
    kicker: 'エージェンシーについて',
    title: 'あなたのブランドは、埋もれるために生まれたのではありません。',
    cta: '専門スタッフに相談する',
  },
  metrics: {
    kicker: '実績と信頼性',
    title: 'ブランドの権威性を裏付ける実績数値',
  },
  services: {
    kicker: '提供サービス',
    title: '市場のトップに立つためのオーダーメイド制作。',
    topCta: '個別お見積りを依頼',
    cardCta: 'このサービスを選ぶ',
  },
  portfolio: {
    kicker: '厳選ポートフォリオ',
    title: '信頼を築き、実際のお問い合わせを生み出す制作実績。',
    categories: { all: 'すべて', sites: 'Webサイト', branding: 'ブランディング', instagram: 'Instagram' },
    viewDetails: '詳細を見る',
    modalCta: '同じような成果を出したい',
  },
  caseStudies: {
    kicker: 'ケーススタディ詳細',
    title: '課題の特定から戦略実行・数値成果まで。',
    cta: '類似プロジェクトを相談',
  },
  testimonials: {
    kicker: 'お客様の声',
    title: 'Dual Visionでブランド価値を高めた地元企業。',
  },
  pricing: {
    kicker: '料金プラン',
    title: '成長・成約・差別化を叶えるデジタルパッケージ。',
    mostPopular: '人気プラン',
    selected: '選択中',
    addonsKicker: '追加オプション',
    addonsTitle: 'ロゴデザイン＆Instagram運用強化パッケージ',
    addonsCta: 'お見積り依頼',
    addonIncluded: '選択済み',
    addonSelect: '選択する',
    plans: [
      { id: 'site-simples', name: 'シンプルサイト', target: '迅速で洗練されたWeb導入に最適。', delivery: '2〜4日で納品', pricePrefix: '料金目安', priceRange: 'R$ 250 〜 R$ 580', features: ['1ページ完結サイト', 'モダンなレスポンシブ設計', 'WhatsApp直接リンク', 'スピード納品'], ctaLabel: 'お見積り依頼', whatsappMessage: 'こんにちは Dual Vision！シンプルサイト（R$ 250〜580）について相談したいです。' },
      { id: 'site-essencial', name: 'エッセンシャルサイト', target: '権威性と集客力を両立する一番人気の構成。', delivery: '2〜4日で納品', pricePrefix: '料金目安', priceRange: 'R$ 600 〜 R$ 1.000', highlighted: true, features: ['複数ページ構成サイト', 'WhatsApp連携', 'お問い合わせフォーム', '基本SEO最適化', '専任サポート'], ctaLabel: 'WhatsAppで申し込む', whatsappMessage: 'こんにちは Dual Vision！エッセンシャルサイト（R$ 600〜1.000）希望です。' },
      { id: 'site-premium', name: 'プレミアムサイト', target: '成約率最大化のためのフルオーダー戦略サイト。', delivery: '2〜4日で納品', pricePrefix: '料金目安', priceRange: 'R$ 1.500 〜 R$ 2.600', features: ['完全オリジナル制作', '戦略的ブランドデザイン', '高度なシステム連携', '高度SEO設計', '優先サポート'], ctaLabel: '詳細提案を依頼', whatsappMessage: 'こんにちは Dual Vision！プレミアムサイト（R$ 1.500〜2.600）について相談したいです。' },
    ],
    additionalServices: [
      { id: 'criacao-logo', name: 'ロゴ制作', pricePrefix: '料金目安', priceRange: 'R$ 260 〜 R$ 430', description: '品格と信頼感を伝えるオリジナルロゴデザイン。' },
      { id: 'posts-instagram', name: 'Instagram投稿デザイン', pricePrefix: '料金目安', priceRange: 'R$ 680 〜 R$ 840', description: '見込み顧客を惹きつける戦略的ビジュアル。' },
      { id: 'bio-instagram', name: 'プロフィール＆Instagram最適化', pricePrefix: '料金目安', priceRange: 'R$ 460 〜 R$ 620', description: 'プロフィール全体を集客ショーケースへ刷新。' },
    ],
  },
  trust: {
    kicker: '安心の保証体制',
    title: '透明性と安心感のある制作プロセス',
  },
  contact: {
    kicker: 'お問い合わせ',
    title: '貴社の新しいデジタルプレゼンスを実現しましょう。',
    formTitle: '個別お見積りフォーム',
    submitBtn: 'WhatsApp送信内容を作成',
    serviceOptions: [
      'シンプルサイト (R$ 250 – R$ 580)',
      'エッセンシャルサイト (R$ 600 – R$ 1.000)',
      'プレミアムサイト (R$ 1.500 – R$ 2.600)',
      'ロゴ制作 (R$ 260 – R$ 430)',
      'Instagram投稿デザイン (R$ 680 – R$ 840)',
      'プロフィール＆Instagram最適化 (R$ 460 – R$ 620)',
      'カスタムお見積り（個別相談プロジェクト）',
    ],
  },
  footer: {
    themeLightLabel: 'ライトテーマ',
    themeDarkLabel: 'ダークテーマ',
  },
  floating: {
    ctaLabel: 'WhatsApp相談',
    scrollToTopAria: 'トップへ戻る',
  },
});

export const zh: TranslationSchema = localizeFromEn({
  breadcrumbHome: '首页',
  nav: {
    links: [
      { label: '关于我们', href: '#sobre' },
      { label: '核心服务', href: '#servicos' },
      { label: '作品案例', href: '#portfolio' },
      { label: '套餐报价', href: '#planos' },
      { label: '联系我们', href: '#contato' },
    ],
    cta: '获取报价',
    mobileCta: '通过 WhatsApp 获取报价',
    switchLanguageLabel: '切换语言',
    languageMenuTitle: '网站语言',
  },
  hero: {
    tagline: '高端网站设计与数字品牌机构',
    themeDark: '深色模式',
    themeLight: '浅色模式',
    h1Line1: '在客户主动联系之前',
    h1Line2Prefix: '项目本身就能',
    h1Highlight: '打动并促成成交！',
    subtitle:
      '为阿雷格里港及周边企业打造专属高端网站、精致品牌视觉与 Instagram 战略定位——2至4天极速交付。',
    primaryCta: 'WhatsApp 获取定制报价',
    secondaryCta: '查看已交付案例',
    imageKicker: '专属定制 · 2–4天极速交付',
    imageCaption: '致力于第一时间建立品牌信任感',
  },
  about: {
    kicker: '关于 Dual Vision',
    title: '您的品牌不应只是互联网上的平庸之选。',
    cta: '立即咨询专家',
  },
  metrics: {
    kicker: '权威数据',
    title: '用实力与数据支撑您的品牌公信力',
  },
  services: {
    kicker: '专业服务',
    title: '量身定制的数字方案，助您占据本地市场制高点。',
    topCta: '申请定制报价',
    cardCta: '选择此项服务',
  },
  portfolio: {
    kicker: '精选作品集',
    title: '专为建立品牌信任与获取真实询盘打造的项目。',
    categories: { all: '全部', sites: '网站定制', branding: '品牌设计', instagram: 'Instagram' },
    viewDetails: '查看详情',
    modalCta: '我需要类似成果',
  },
  caseStudies: {
    kicker: '深度案例剖析',
    title: '从业务痛点到落地策略与可量化增长。',
    cta: '启动类似项目',
  },
  testimonials: {
    kicker: '客户评价',
    title: '与 Dual Vision 携手升级品牌形象的本地企业。',
  },
  pricing: {
    kicker: '套餐与报价',
    title: '助力品牌增长、成交与脱颖而出的完整数字方案。',
    mostPopular: '最受欢迎',
    selected: '已选择',
    addonsKicker: '增值服务',
    addonsTitle: '品牌标识与 Instagram 形象升级配套服务',
    addonsCta: '获取报价',
    addonIncluded: '已包含',
    addonSelect: '选择',
    plans: [
      { id: 'site-simples', name: '基础官网', target: '适合需要快速建立专业线上形象的企业。', delivery: '2–4天交付', pricePrefix: '参考价', priceRange: 'R$ 250 至 R$ 580', features: ['单页企业网站', '现代响应式布局', 'WhatsApp 直连入口', '极速交付'], ctaLabel: '获取报价', whatsappMessage: '您好 Dual Vision！我想咨询基础官网方案 (R$ 250–580)。' },
      { id: 'site-essencial', name: '标准商业网站', target: '最受青睐的权威形象建设与获客方案。', delivery: '2–4天交付', pricePrefix: '参考价', priceRange: 'R$ 600 至 R$ 1.000', highlighted: true, features: ['多页面专业网站', 'WhatsApp 深度集成', '定制咨询表单', '基础 SEO 优化', '专属团队支持'], ctaLabel: '通过 WhatsApp 选择', whatsappMessage: '您好 Dual Vision！我想选择标准商业网站方案 (R$ 600–1.000)。' },
      { id: 'site-premium', name: '旗舰定制网站', target: '追求极致转化与高端品牌力的全案定制。', delivery: '2–4天交付', pricePrefix: '参考价', priceRange: 'R$ 1.500 至 R$ 2.600', features: ['全站深度定制开发', '独家战略视觉设计', '高级功能集成', '高级 SEO 配置', '优先技术支持'], ctaLabel: '申请完整方案', whatsappMessage: '您好 Dual Vision！我想咨询旗舰定制网站方案 (R$ 1.500–2.600)。' },
    ],
    additionalServices: [
      { id: 'criacao-logo', name: '专属 Logo 设计', pricePrefix: '参考价', priceRange: 'R$ 260 至 R$ 430', description: '打造优雅、具辨识度与公信力的品牌标志。' },
      { id: 'posts-instagram', name: 'Instagram 视觉图文', pricePrefix: '参考价', priceRange: 'R$ 680 至 R$ 840', description: '高质感战略内容设计，精准吸引潜在客户。' },
      { id: 'bio-instagram', name: '专业 Bio 与主页优化', pricePrefix: '参考价', priceRange: 'R$ 460 至 R$ 620', description: '全面重构个人简介与主页布局，转化访客为客户。' },
    ],
  },
  trust: {
    kicker: '服务保障',
    title: '透明清晰的流程与可靠交付承诺',
  },
  contact: {
    kicker: '直接联系',
    title: '立即开启您企业的全新数字品牌升级之旅。',
    formTitle: '在线申请定制报价',
    submitBtn: '生成 WhatsApp 咨询消息',
    serviceOptions: [
      '基础官网 (R$ 250 – R$ 580)',
      '标准商业网站 (R$ 600 – R$ 1.000)',
      '旗舰定制网站 (R$ 1.500 – R$ 2.600)',
      '专属 Logo 设计 (R$ 260 – R$ 430)',
      'Instagram 视觉图文 (R$ 680 – R$ 840)',
      '专业 Bio 与主页优化 (R$ 460 – R$ 620)',
      '个性化定制报价（专属项目）',
    ],
  },
  footer: {
    themeLightLabel: '浅色主题',
    themeDarkLabel: '深色主题',
  },
  floating: {
    ctaLabel: 'WhatsApp 咨询',
    scrollToTopAria: '返回顶部',
  },
});

export const ko: TranslationSchema = localizeFromEn({
  breadcrumbHome: '홈',
  nav: {
    links: [
      { label: '소개', href: '#sobre' },
      { label: '서비스', href: '#servicos' },
      { label: '포트폴리오', href: '#portfolio' },
      { label: '요금제', href: '#planos' },
      { label: '문의', href: '#contato' },
    ],
    cta: '견적 문의',
    mobileCta: 'WhatsApp 견적 문의',
    switchLanguageLabel: '언어 선택',
    languageMenuTitle: '사이트 언어',
  },
  hero: {
    tagline: '프리미엄 웹사이트 & 디지털 브랜드 에이전시',
    themeDark: '다크 모드',
    themeLight: '라이트 모드',
    h1Line1: '고객이 문의하기 전부터',
    h1Line2Prefix: '신뢰와 매출을 이끄는',
    h1Highlight: '맞춤형 프로젝트!',
    subtitle:
      '포르투알레그리 및 인근 기업을 위한 독창적인 웹사이트, 품격 있는 브랜드 아이덴티티, 전략적 Instagram 디자인 — 2~4일 내 초고속 제작.',
    primaryCta: 'WhatsApp 맞춤 견적 요청',
    secondaryCta: '프로젝트 보기',
    imageKicker: '단독 맞춤 디자인 · 2–4일 납품',
    imageCaption: '첫인상부터 즉각적인 신뢰를 주는 디지털 전략',
  },
  about: {
    kicker: '에이전시 소개',
    title: '귀사의 브랜드는 온라인에서 평범하게 묻히지 않아야 합니다.',
    cta: '전문가와 상담하기',
  },
  metrics: {
    kicker: '검증된 신뢰도',
    title: '브랜드 가치를 증명하는 수치',
  },
  services: {
    kicker: '핵심 서비스',
    title: '지역 시장의 정상에 올려놓을 맞춤형 디지털 솔루션.',
    topCta: '맞춤형 견적 요청',
    cardCta: '이 서비스 선택하기',
  },
  portfolio: {
    kicker: '주요 포트폴리오',
    title: '권위를 높이고 실제 고객 문의를 유도하는 프로젝트.',
    categories: { all: '전체', sites: '웹사이트', branding: '브랜딩', instagram: 'Instagram' },
    viewDetails: '자세히 보기',
    modalCta: '비슷한 성과 원합니다',
  },
  caseStudies: {
    kicker: '상세 케이스 스터디',
    title: '실제 비즈니스 과제에서 측정 가능한 성과까지.',
    cta: '유사 프로젝트 시작',
  },
  testimonials: {
    kicker: '고객 후기',
    title: 'Dual Vision과 함께 브랜드 격을 높인 기업들.',
  },
  pricing: {
    kicker: '패키지 및 가격',
    title: '성장과 전환, 차별화를 위한 올인원 디지털 패키지.',
    mostPopular: '인기 선택',
    selected: '선택됨',
    addonsKicker: '추가 서비스',
    addonsTitle: '완벽한 브랜딩을 위한 로고 및 Instagram 패키지',
    addonsCta: '견적 문의',
    addonIncluded: '포함됨',
    addonSelect: '선택',
    plans: [
      { id: 'site-simples', name: '심플 웹사이트', target: '빠르고 전문적인 온라인 존재감이 필요한 기업에 적합.', delivery: '2–4일 납품', pricePrefix: '시작가', priceRange: 'R$ 250 ~ R$ 580', features: ['1페이지 기업 사이트', '모던 반응형 디자인', 'WhatsApp 바로 연결', '빠른 제작 완료'], ctaLabel: '견적 요청', whatsappMessage: '안녕하세요 Dual Vision! 심플 웹사이트(R$ 250~580) 문의드립니다.' },
      { id: 'site-essencial', name: '에센셜 웹사이트', target: '브랜드 권위와 고객 문의를 모두 잡는 인기 플랜.', delivery: '2–4일 납품', pricePrefix: '시작가', priceRange: 'R$ 600 ~ R$ 1.000', highlighted: true, features: ['멀티페이지 전문 웹사이트', 'WhatsApp 연동', '문의 양식 제공', '기본 SEO 최적화', '전담 지원'], ctaLabel: 'WhatsApp으로 선택', whatsappMessage: '안녕하세요 Dual Vision! 에센셜 웹사이트(R$ 600~1.000) 문의드립니다.' },
      { id: 'site-premium', name: '프리미엄 웹사이트', target: '최고 수준의 전환율과 포지셔닝을 위한 풀 커스텀.', delivery: '2–4일 납품', pricePrefix: '시작가', priceRange: 'R$ 1.500 ~ R$ 2.600', features: ['완전 맞춤형 웹 개발', '독점 전략 디자인', '고급 기능 연동', '심화 SEO 적용', '우선 기술 지원'], ctaLabel: '전체 제안 요청', whatsappMessage: '안녕하세요 Dual Vision! 프리미엄 웹사이트(R$ 1.500~2.600) 문의드립니다.' },
    ],
    additionalServices: [
      { id: 'criacao-logo', name: '로고 디자인', pricePrefix: '시작가', priceRange: 'R$ 260 ~ R$ 430', description: '우아함과 신뢰를 전하는 독창적 로고 제작.' },
      { id: 'posts-instagram', name: 'Instagram 게시물 디자인', pricePrefix: '시작가', priceRange: 'R$ 680 ~ R$ 840', description: '잠재 고객의 관심을 사로잡는 전략적 비주얼.' },
      { id: 'bio-instagram', name: '프로필 & 바이오 최적화', pricePrefix: '시작가', priceRange: 'R$ 460 ~ R$ 620', description: '프로필 전체를 세련된 비즈니스 쇼윈도로 탈바꿈.' },
    ],
  },
  trust: {
    kicker: '보증 및 약속',
    title: '투명하고 안심할 수 있는 제작 프로세스',
  },
  contact: {
    kicker: '직접 문의',
    title: '귀사의 새로운 디지털 브랜드 구축을 지금 시작하세요.',
    formTitle: '맞춤형 견적 신청서',
    submitBtn: 'WhatsApp 요청 생성하기',
    serviceOptions: [
      '심플 웹사이트 (R$ 250 – R$ 580)',
      '에센셜 웹사이트 (R$ 600 – R$ 1.000)',
      '프리미엄 웹사이트 (R$ 1.500 – R$ 2.600)',
      '로고 디자인 (R$ 260 – R$ 430)',
      'Instagram 게시물 디자인 (R$ 680 – R$ 840)',
      '프로필 & 바이오 최적화 (R$ 460 – R$ 620)',
      '맞춤형 견적 (개별 주문 프로젝트)',
    ],
  },
  footer: {
    themeLightLabel: '라이트 테마',
    themeDarkLabel: '다크 테마',
  },
  floating: {
    ctaLabel: 'WhatsApp 견적',
    scrollToTopAria: '맨 위로',
  },
});

export const ar: TranslationSchema = localizeFromEn({
  breadcrumbHome: 'الرئيسية',
  breadcrumbAria: 'مسار التنقل',
  nav: {
    links: [
      { label: 'من نحن', href: '#sobre' },
      { label: 'خدماتنا', href: '#servicos' },
      { label: 'أعمالنا', href: '#portfolio' },
      { label: 'الباقات', href: '#planos' },
      { label: 'تواصل معنا', href: '#contato' },
    ],
    cta: 'اطلب عرض سعر',
    mobileCta: 'اطلب عرض سعر عبر واتساب',
    readingMode: 'وضع العرض',
    darkName: 'الوضع الداكن (بورغندي)',
    lightName: 'الوضع الفاتح (عاجي)',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    switchLanguageLabel: 'اختر اللغة',
    languageMenuTitle: 'لغة الموقع',
  },
  hero: {
    city: 'بورتو أليغري، RS · البرازيل',
    tagline: 'وكالة تصميم مواقع وحضور رقمي فاخر',
    themeDark: 'الوضع الداكن',
    themeLight: 'الوضع الفاتح',
    h1Line1: 'مشاريع تبيع وتُقنع العميل',
    h1Line2Prefix: 'حتى قبل أن',
    h1Highlight: 'يتواصل معك!',
    subtitle:
      'مواقع إلكترونية حصرية وهويات بصرية راقية وتموضع استراتيجي للشركات في بورتو أليغري والمنطقة — تسليم سريع خلال 2 إلى 4 أيام.',
    primaryCta: 'اطلب عرض سعر مخصص عبر واتساب',
    primaryWhatsappMsg: 'مرحباً Dual Vision! أرغب في طلب عرض سعر مخصص لشركتي.',
    secondaryCta: 'استعراض المشاريع المنجزة',
    imageKicker: 'تصميم حصري · تسليم خلال 2–4 أيام',
    imageCaption: 'حضور رقمي صُمم ليمنح ثقة فورية',
  },
  marquee: {
    headingPrefix: 'شركات في بورتو أليغري والمنطقة تختار',
  },
  about: {
    kicker: 'عن الوكالة',
    title: 'علامتك التجارية لم تُصنع لتكون مجرد اسم عادي في العالم الرقمي.',
    cta: 'تحدث مع مختص الآن',
  },
  metrics: {
    kicker: 'مصداقية مثبتة',
    title: 'أرقام تدعم قوة علامتك التجارية',
  },
  services: {
    kicker: 'خدماتنا',
    title: 'حلول مصممة خصيصاً لوضع شركتك في قمة السوق المحلي.',
    topCta: 'اطلب عرض سعر مخصص',
    cardCta: 'اختر هذه الخدمة',
  },
  portfolio: {
    kicker: 'أعمال مختارة',
    title: 'مشاريع مصممة لبناء الثقة وجذب عملاء حقيقيين.',
    categories: { all: 'الكل', sites: 'مواقع إلكترونية', branding: 'هوية بصرية', instagram: 'إنستغرام' },
    viewDetails: 'عرض التفاصيل',
    modalCta: 'أريد نتيجة مماثلة',
  },
  caseStudies: {
    kicker: 'دراسات حالة مفصلة',
    title: 'من التحدي الحقيقي إلى التنفيذ الاستراتيجي والنتائج القابلة للقياس.',
    cta: 'ابدأ مشروعاً مشابهاً',
  },
  testimonials: {
    kicker: 'آراء العملاء',
    title: 'رواد أعمال ارتقوا بعلاماتهم التجارية مع Dual Vision.',
  },
  pricing: {
    kicker: 'الباقات والأسعار',
    title: 'حلول رقمية متكاملة لنمو علامتك التجارية ومبيعاتك.',
    mostPopular: 'الأكثر اختياراً',
    selected: 'محدد',
    addonsKicker: 'خدمات إضافية',
    addonsTitle: 'الهوية البصرية وإنستغرام لإكمال حضورك الرقمي',
    addonsCta: 'اطلب عرض سعر',
    addonIncluded: 'مشمول',
    addonSelect: 'تحديد',
    plans: [
      { id: 'site-simples', name: 'الموقع البسيط', target: 'مثالي للشركات التي تحتاج حضوراً احترافياً سريعاً.', delivery: 'تسليم خلال 2–4 أيام', pricePrefix: 'ابتداءً من', priceRange: 'R$ 250 إلى R$ 580', features: ['موقع تعريفي (صفحة واحدة)', 'تصميم عصري متجاوب', 'تواصل مباشر عبر واتساب', 'تسليم سريع'], ctaLabel: 'اطلب عرض سعر', whatsappMessage: 'مرحباً Dual Vision! مهتم بباقة الموقع البسيط (R$ 250–580).' },
      { id: 'site-essencial', name: 'الموقع الأساسي', target: 'الباقة الأكثر طلباً لبناء الثقة وجذب العملاء.', delivery: 'تسليم خلال 2–4 أيام', pricePrefix: 'ابتداءً من', priceRange: 'R$ 600 إلى R$ 1.000', highlighted: true, features: ['موقع متعدد الصفحات', 'ربط كامل بواتساب', 'نموذج تواصل ذكي', 'تحسين SEO أساسي', 'دعم فني متخصص'], ctaLabel: 'اختر عبر واتساب', whatsappMessage: 'مرحباً Dual Vision! مهتم بباقة الموقع الأساسي (R$ 600–1.000).' },
      { id: 'site-premium', name: 'الموقع المتميز (Premium)', target: 'مشروع متكامل ومخصص لأعلى معدل تحويل.', delivery: 'تسليم خلال 2–4 أيام', pricePrefix: 'ابتداءً من', priceRange: 'R$ 1.500 إلى R$ 2.600', features: ['موقع متكامل ومخصص بالكامل', 'تصميم استراتيجي حصري', 'تكاملات متقدمة', 'تحسين SEO متقدم', 'دعم بأولوية قصوى'], ctaLabel: 'اطلب عرضاً شاملاً', whatsappMessage: 'مرحباً Dual Vision! مهتم بباقة الموقع المتميز (R$ 1.500–2.600).' },
    ],
    additionalServices: [
      { id: 'criacao-logo', name: 'تصميم شعار (Logo)', pricePrefix: 'ابتداءً من', priceRange: 'R$ 260 إلى R$ 430', description: 'شعار حصري يعكس الفخامة والمصداقية.' },
      { id: 'posts-instagram', name: 'منشورات إنستغرام', pricePrefix: 'ابتداءً من', priceRange: 'R$ 680 إلى R$ 840', description: 'تصاميم بصرية استراتيجية لجذب العملاء المؤهلين.' },
      { id: 'bio-instagram', name: 'بايو وإنستغرام احترافي', pricePrefix: 'ابتداءً من', priceRange: 'R$ 460 إلى R$ 620', description: 'تحسين شامل للحساب والنبذة التعريفية كواجهة بيع.' },
    ],
  },
  trust: {
    kicker: 'الضمانات والالتزام',
    title: 'وضوح تام وراحة بال من البداية حتى التسليم',
  },
  contact: {
    kicker: 'تواصل مباشر',
    title: 'لنُطلق الحضور الرقمي الجديد لشركتك.',
    formTitle: 'اطلب عرض سعر مخصص',
    submitBtn: 'تجهيز الرسالة عبر واتساب',
    serviceOptions: [
      'الموقع البسيط (R$ 250 – R$ 580)',
      'الموقع الأساسي (R$ 600 – R$ 1.000)',
      'الموقع المتميز (R$ 1.500 – R$ 2.600)',
      'تصميم شعار (R$ 260 – R$ 430)',
      'منشورات إنستغرام (R$ 680 – R$ 840)',
      'بايو وإنستغرام احترافي (R$ 460 – R$ 620)',
      'عرض سعر مخصص (مشروع حسب الطلب)',
    ],
  },
  footer: {
    themeLightLabel: 'المظهر الفاتح',
    themeDarkLabel: 'المظهر الداكن',
  },
  floating: {
    ctaLabel: 'عرض سعر واتساب',
    scrollToTopAria: 'العودة للأعلى',
  },
});
