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

/** The fixed set of university categories used across the store. */
export type PresentationCategoryKey =
  | "graduation"
  | "research"
  | "internship"
  | "other-university";

export interface PresentationCategory {
  key: PresentationCategoryKey;
  label: LocalizedText;
}

export const presentationCategories: PresentationCategory[] = [
  {
    key: "graduation",
    label: { en: "Graduation Theses", ar: "مذكرات التخرج" },
  },
  {
    key: "research",
    label: { en: "Research & Directed Work", ar: "البحوث والأعمال الموجهة" },
  },
  {
    key: "internship",
    label: { en: "Internship Reports", ar: "تقارير التربص" },
  },
  {
    key: "other-university",
    label: { en: "Other University Work", ar: "أعمال جامعية أخرى" },
  },
];

export interface PresentationPrice {
  /** Whole Algerian dinars. Demo value, not a final or live price. */
  amount: number;
  currency: "DZD";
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
  category: PresentationCategoryKey;
  price: PresentationPrice;
  /** Cover shown in the grid. An existing file under `public/`. */
  coverImage: string;
  /** Slide images, in order. Real local files, not placeholders. */
  previewImages: string[];
  slideCount: number;
  featured: boolean;
  /** Whether the deck includes animated slides. */
  hasAnimation: boolean;
  /** Whether the deck includes 3D elements. */
  has3D: boolean;
  /** Whether the buyer can edit the .pptx file. */
  editable: boolean;
  /** Every entry in this catalogue is a sample product. */
  isDemo: true;
}

export const presentations: Presentation[] = [
  {
    id: "pres-graduation-thesis-demo",
    slug: "graduation-thesis-demo",
    title: {
      en: "Graduation Thesis Defense — Demo Deck",
      ar: "مناقشة مذكرة التخرج — عرض تجريبي",
    },
    shortDescription: {
      en: "A demo defense deck that follows the arc of a graduation thesis, from research question to conclusion.",
      ar: "عرض تجريبي لمناقشة مذكرة تخرج يتبع مسار البحث من السؤال إلى الخاتمة.",
    },
    description: {
      en: "A sample structure for a graduation thesis defense: research question, literature review, methodology, results, discussion, and conclusion. The deck is a ready-made .pptx file sold as is, so you can replace the sample text with your own content and adapt it to your university's requirements.",
      ar: "هيكل تجريبي لمناقشة مذكرة التخرج: سؤال البحث ومراجعة الأدبيات والمنهجية والنتائج والمناقشة والخاتمة. العرض ملف .pptx جاهز يُباع كما هو، يمكنك استبدال النص التجريبي بمحتواك وتكييفه مع متطلبات جامعتك.",
    },
    category: "graduation",
    price: { amount: 1000, currency: "DZD" },
    coverImage: "/works/presentations/graduation-thesis/slide-1.svg",
    previewImages: [
      "/works/presentations/graduation-thesis/slide-1.svg",
      "/works/presentations/graduation-thesis/slide-2.svg",
      "/works/presentations/graduation-thesis/slide-3.svg",
    ],
    slideCount: 24,
    featured: true,
    hasAnimation: true,
    has3D: false,
    editable: true,
    isDemo: true,
  },
  {
    id: "pres-research-presentation-demo",
    slug: "research-presentation-demo",
    title: {
      en: "Research Presentation — Demo Deck",
      ar: "عرض بحثي — عرض تجريبي",
    },
    shortDescription: {
      en: "A demo research deck for presenting a question, method, findings, and conclusion with a clear academic flow.",
      ar: "عرض بحثي تجريبي لعرض السؤال والمنهجية والنتائج والخاتمة بتسلسل أكاديمي واضح.",
    },
    description: {
      en: "A sample structure for research projects, seminars, and directed work. It moves from the research question and literature review to methodology, findings, and discussion, with room to add your own sources and data. The deck is a ready-made .pptx file sold as is.",
      ar: "هيكل تجريبي للمشاريع البحثية والندوات والأعمال الموجهة. ينتقل من سؤال البحث ومراجعة الأدبيات إلى المنهجية والنتائج والمناقشة، مع مساحة لإضافة مصادرك وبياناتك. العرض ملف .pptx جاهز يُباع كما هو.",
    },
    category: "research",
    price: { amount: 1000, currency: "DZD" },
    coverImage: "/works/presentations/research-presentation/slide-1.svg",
    previewImages: [
      "/works/presentations/research-presentation/slide-1.svg",
      "/works/presentations/research-presentation/slide-2.svg",
      "/works/presentations/research-presentation/slide-3.svg",
    ],
    slideCount: 20,
    featured: true,
    hasAnimation: true,
    has3D: true,
    editable: true,
    isDemo: true,
  },
  {
    id: "pres-internship-report-demo",
    slug: "internship-report-demo",
    title: {
      en: "Internship Report — Demo Deck",
      ar: "تقرير تربص — عرض تجريبي",
    },
    shortDescription: {
      en: "A demo report deck for presenting your internship context, tasks, skills, and outcomes.",
      ar: "عرض تجريبي لتقرير تربص يعرض السياق والمهام والمهارات والنتائج.",
    },
    description: {
      en: "A sample structure for an internship report presentation: host context, mission, tasks, tools, skills developed, and outcomes. The deck is a ready-made .pptx file sold as is, ready for you to add your own placement details.",
      ar: "هيكل تجريبي لعرض تقرير التربص: سياق مؤسسة التربص والمهمة والمهام والأدوات والمهارات المكتسبة والنتائج. العرض ملف .pptx جاهز يُباع كما هو، جاهز لإضافة تفاصيل تربصك.",
    },
    category: "internship",
    price: { amount: 1000, currency: "DZD" },
    coverImage: "/works/presentations/internship-report/slide-1.svg",
    previewImages: [
      "/works/presentations/internship-report/slide-1.svg",
      "/works/presentations/internship-report/slide-2.svg",
      "/works/presentations/internship-report/slide-3.svg",
    ],
    slideCount: 18,
    featured: false,
    hasAnimation: false,
    has3D: false,
    editable: true,
    isDemo: true,
  },
  {
    id: "pres-other-university-work-demo",
    slug: "other-university-work-demo",
    title: {
      en: "University Project — Demo Deck",
      ar: "مشروع جامعي — عرض تجريبي",
    },
    shortDescription: {
      en: "A demo deck for other university work such as coursework projects, seminars, and presentations.",
      ar: "عرض تجريبي لأعمال جامعية أخرى مثل مشاريع الوحدات والندوات والعروض.",
    },
    description: {
      en: "A flexible sample structure for other university work: topic, objectives, process, results, and conclusion. Use it for coursework projects, seminars, or group presentations. The deck is a ready-made .pptx file sold as is.",
      ar: "هيكل تجريبي مرن لأعمال جامعية أخرى: الموضوع والأهداف والخطوات والنتائج والخاتمة. استخدمه لمشاريع الوحدات أو الندوات أو العروض الجماعية. العرض ملف .pptx جاهز يُباع كما هو.",
    },
    category: "other-university",
    price: { amount: 1000, currency: "DZD" },
    coverImage: "/works/presentations/other-university-work/slide-1.svg",
    previewImages: [
      "/works/presentations/other-university-work/slide-1.svg",
      "/works/presentations/other-university-work/slide-2.svg",
      "/works/presentations/other-university-work/slide-3.svg",
    ],
    slideCount: 16,
    featured: false,
    hasAnimation: false,
    has3D: true,
    editable: true,
    isDemo: true,
  },
];

/** Returns the text for the active locale, falling back to English. */
export function localized(text: LocalizedText, locale: string): string {
  return locale === "ar" ? text.ar : text.en;
}

/** Returns the localized label for one of the fixed category keys. */
export function localizedCategory(
  category: PresentationCategoryKey,
  locale: string
): string {
  const entry = presentationCategories.find((item) => item.key === category);
  return entry ? localized(entry.label, locale) : category;
}

/** Finds one presentation by its URL segment. */
export function getPresentationBySlug(
  slug: string
): Presentation | undefined {
  return presentations.find((presentation) => presentation.slug === slug);
}

const amountFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
  useGrouping: false,
});

/**
 * Demo prices are always shown in Latin digits with the local currency label:
 * "1000 DA" in English and "1000 دج" in Arabic. Latin digits keep the MONO
 * typography consistent across both locales.
 */
export function formatPrice(
  price: PresentationPrice,
  locale: string
): string {
  const amount = amountFormatter.format(price.amount);
  return locale === "ar" ? `${amount} دج` : `${amount} DA`;
}
