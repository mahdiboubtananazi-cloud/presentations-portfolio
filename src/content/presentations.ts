/**
 * The catalogue of presentations.
 *
 * This file is the single source of truth for product data. It is deliberately
 * independent of `messages/*.json`: the translation files hold interface text,
 * while the text that belongs to a product lives next to the product itself.
 *
 * Everything here is sample data for a demo catalogue. No payment or download
 * link is stored, and no entry describes a product that is actually on sale.
 */

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface PresentationPrice {
  /** Whole US dollars. Demo value, not a final or live price. */
  amount: number;
  currency: "USD";
}

export interface Presentation {
  /** Stable identifier. Never shown to visitors. */
  id: string;
  /** Unique, URL-safe name reserved for the future detail route. */
  slug: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  /** Longer copy shown on the detail page. */
  description: LocalizedText;
  category: LocalizedText;
  price: PresentationPrice;
  /** Cover shown in the grid. An existing file under `public/`. */
  coverImage: string;
  /** Slide images, in order. Real local files, not placeholders. */
  previewImages: string[];
  slideCount: number;
  featured: boolean;
  /** Every entry in this catalogue is a sample product. */
  isDemo: true;
}

export const presentations: Presentation[] = [
  {
    id: "pres-business-strategy",
    slug: "business-strategy",
    title: {
      en: "Business Strategy Presentation",
      ar: "عرض استراتيجية الأعمال",
    },
    shortDescription: {
      en: "A structured deck for setting direction, framing priorities and aligning a team around one plan.",
      ar: "عرض منظم لتحديد الاتجاه وترتيب الأولويات وتوحيد الفريق حول خطة واحدة.",
    },
    description: {
      en: "A complete deck for turning a direction into a plan. It walks through the situation, the strategic choices, the priorities that follow and the milestones that keep the work on track. Every section sits on a quiet grid, so the argument stays in front and the decoration stays out of the way.",
      ar: "عرض متكامل يحوّل الاتجاه إلى خطة. يستعرض الوضع الراهن والخيارات الاستراتيجية والأولويات الناتجة عنها والمحطات التي تُبقي العمل على المسار. كل قسم مبني على شبكة هادئة، فيبقى جوهر الطرح في المقدمة بعيداً عن الزخرفة.",
    },
    category: { en: "Strategy", ar: "استراتيجية" },
    price: { amount: 29, currency: "USD" },
    coverImage: "/works/1.webp",
    previewImages: [
      "/works/presentations/business-strategy/slide-1.svg",
      "/works/presentations/business-strategy/slide-2.svg",
      "/works/presentations/business-strategy/slide-3.svg",
    ],
    slideCount: 24,
    featured: true,
    isDemo: true,
  },
  {
    id: "pres-marketing-plan",
    slug: "marketing-plan",
    title: {
      en: "Marketing Plan Presentation",
      ar: "عرض خطة تسويقية",
    },
    shortDescription: {
      en: "Campaign goals, audience, channels and a clear timeline in one concise deck.",
      ar: "أهداف الحملة والجمهور والقنوات وجدول زمني واضح في عرض موجز.",
    },
    description: {
      en: "Everything a campaign needs before it starts: goals, audience, channels, budget and a week-by-week timeline. The deck separates the thinking from the execution, so a team can agree on the plan first and then move into production.",
      ar: "كل ما تحتاجه الحملة قبل أن تبدأ: الأهداف والجمهور والقنوات والميزانية وجدول زمني أسبوعاً بأسبوع. يفصل العرض بين التفكير والتنفيذ، حتى يتفق الفريق على الخطة أولاً ثم ينتقل إلى الإنتاج.",
    },
    category: { en: "Marketing", ar: "تسويق" },
    price: { amount: 39, currency: "USD" },
    coverImage: "/works/2.webp",
    previewImages: [
      "/works/presentations/marketing-plan/slide-1.svg",
      "/works/presentations/marketing-plan/slide-2.svg",
      "/works/presentations/marketing-plan/slide-3.svg",
    ],
    slideCount: 28,
    featured: false,
    isDemo: true,
  },
  {
    id: "pres-startup-pitch",
    slug: "startup-pitch",
    title: {
      en: "Startup Pitch Deck",
      ar: "عرض تقديم شركة ناشئة",
    },
    shortDescription: {
      en: "Problem, solution, traction and the ask — the classic investor story, ready to adapt.",
      ar: "المشكلة والحل والنمو والطلب الاستثماري — قصة المستثمر الكلاسيكية جاهزة للتخصيص.",
    },
    description: {
      en: "A concise investor narrative built around the question that matters: why this, why now and why you. It covers the problem, the solution, traction, the market and the ask, with room to replace the sample numbers with your own.",
      ar: "قصة مختصرة للمستثمر مبنية حول السؤال الأهم: لماذا هذا؟ ولماذا الآن؟ ولماذا أنت؟ يغطي العرض المشكلة والحل والنمو والسوق والطلب الاستثماري، مع مساحة لاستبدال الأرقام التجريبية بأرقامك.",
    },
    category: { en: "Pitch", ar: "جذب المستثمرين" },
    price: { amount: 49, currency: "USD" },
    coverImage: "/works/3.webp",
    previewImages: [
      "/works/presentations/startup-pitch/slide-1.svg",
      "/works/presentations/startup-pitch/slide-2.svg",
      "/works/presentations/startup-pitch/slide-3.svg",
    ],
    slideCount: 20,
    featured: true,
    isDemo: true,
  },
  {
    id: "pres-education",
    slug: "education",
    title: {
      en: "Education Presentation",
      ar: "عرض تعليمي",
    },
    shortDescription: {
      en: "Clean lesson and workshop slides that keep attention on the content.",
      ar: "شرائح دروس وورش عمل أنيقة تُبقي التركيز على المحتوى.",
    },
    description: {
      en: "A calm, readable structure for lessons and workshops. Each section pairs a single idea with enough space for explanation, examples and practice, so the slides support the teaching instead of competing with it.",
      ar: "بنية هادئة وسهلة القراءة للدروس وورش العمل. يقرن كل قسم فكرة واحدة بمساحة كافية للشرح والأمثلة والتدريب، فتأتي الشرائح لدعم التدريس لا لمنافسته.",
    },
    category: { en: "Education", ar: "تعليم" },
    price: { amount: 19, currency: "USD" },
    coverImage: "/works/4.webp",
    previewImages: [
      "/works/presentations/education/slide-1.svg",
      "/works/presentations/education/slide-2.svg",
      "/works/presentations/education/slide-3.svg",
    ],
    slideCount: 32,
    featured: false,
    isDemo: true,
  },
];

/** Returns the text for the active locale, falling back to English. */
export function localized(text: LocalizedText, locale: string): string {
  return locale === "ar" ? text.ar : text.en;
}

/** Finds one presentation by its URL segment. */
export function getPresentationBySlug(
  slug: string
): Presentation | undefined {
  return presentations.find((presentation) => presentation.slug === slug);
}

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/**
 * Demo prices are always shown in Latin digits with the currency symbol, in
 * both locales: the layout is built around the MONO typography and mixed
 * Arabic-Indic digits would break the line.
 */
export function formatPrice(price: PresentationPrice): string {
  return priceFormatter.format(price.amount);
}
