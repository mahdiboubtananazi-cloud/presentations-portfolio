import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Badge, ButtonLink } from "@/components/ui";
import {
  presentations,
  getPresentationBySlug,
  localized,
  localizedCategory,
  formatPrice,
} from "@/content/presentations";
import { routing, openGraphLocales } from "@/i18n";

interface PresentationPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

/** One static page per presentation, in each locale. */
export function generateStaticParams() {
  return presentations.map((presentation) => ({ slug: presentation.slug }));
}

export async function generateMetadata({
  params,
}: PresentationPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const presentation = getPresentationBySlug(slug);

  if (!presentation) {
    return {};
  }

  const meta = await getTranslations({ locale, namespace: "metadata" });

  const title = localized(presentation.title, locale);
  const description = localized(presentation.description, locale);
  const path = `/${locale}/presentations/${slug}`;
  const ogLocale = hasLocale(routing.locales, locale)
    ? openGraphLocales[locale]
    : openGraphLocales[routing.defaultLocale];

  return {
    title: `${title} — ${meta("siteName")}`,
    description,
    alternates: {
      canonical: path,
      languages: Object.fromEntries(
        routing.locales.map((code) => [
          code,
          `/${code}/presentations/${slug}`,
        ])
      ),
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: meta("siteName"),
      locale: ogLocale,
      type: "website",
      images: [{ url: presentation.coverImage, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [presentation.coverImage],
    },
  };
}

export default async function PresentationPage({
  params,
}: PresentationPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const presentation = getPresentationBySlug(slug);

  if (!presentation) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "presentationDetail" });

  const title = localized(presentation.title, locale);
  const category = localizedCategory(presentation.category, locale);
  const description = localized(presentation.description, locale);
  const total = String(presentation.previewImages.length).padStart(2, "0");

  return (
    <main className="relative overflow-hidden pt-32 md:pt-40 pb-24">
      {/* Decorative elements, same language as the home page sections */}
      <div className="absolute top-40 end-0 w-32 h-32 border border-white/10"></div>
      <div className="absolute bottom-20 start-0 w-48 h-48 border border-white/5"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft
            className="h-4 w-4 rtl:-scale-x-100"
            aria-hidden="true"
          />
          {t("back")}
        </Link>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Cover */}
          <div className="relative aspect-[16/9] overflow-hidden border-2 border-white/20">
            <Image
              src={presentation.coverImage}
              alt={title}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            {presentation.isDemo && (
              <div className="absolute top-4 end-4">
                <Badge>{t("demo")}</Badge>
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-white/40"></div>
              <div className="text-xs uppercase tracking-widest text-white/80">
                {t("label")}
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-white">
              {title}
            </h1>

            <p className="mt-6 max-w-xl text-lg text-neutral-400">
              {description}
            </p>

            {(presentation.hasAnimation ||
              presentation.has3D ||
              presentation.editable) && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {presentation.hasAnimation && (
                  <li>
                    <Badge variant="outline">{t("hasAnimation")}</Badge>
                  </li>
                )}
                {presentation.has3D && (
                  <li>
                    <Badge variant="outline">{t("has3D")}</Badge>
                  </li>
                )}
                {presentation.editable && (
                  <li>
                    <Badge variant="outline">{t("editable")}</Badge>
                  </li>
                )}
              </ul>
            )}

            <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-white/10 py-6">
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-white/50">
                  {t("slidesLabel")}
                </dt>
                <dd className="mt-1 text-xl font-bold tracking-tighter text-white">
                  {presentation.slideCount}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-white/50">
                  {t("categoryLabel")}
                </dt>
                <dd className="mt-1 text-xl font-bold tracking-tighter text-white">
                  {category}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-white/50">
                  {t("priceLabel")}
                </dt>
                <dd className="mt-1 text-xl font-bold tracking-tighter text-white">
                  {formatPrice(presentation.price, locale)}
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <ButtonLink
                href={{
                  pathname: "/",
                  query: { deck: presentation.slug },
                  hash: "contact",
                }}
                className="group w-full sm:w-auto"
              >
                {t("request")}
                <ArrowRight className="ms-2 h-4 w-4 rtl:-scale-x-100 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform duration-300" />
              </ButtonLink>
            </div>

            <p className="mt-4 text-sm text-neutral-500">{t("soldAsIs")}</p>
            <p className="mt-2 text-sm text-neutral-500">{t("demoNote")}</p>
          </div>
        </div>

        {/* Slide previews */}
        <section className="mt-24">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-12 bg-white/40"></div>
            <h2 className="text-xs uppercase tracking-widest text-white/80">
              {t("previewTitle")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {presentation.previewImages.map((src, index) => (
              <figure
                key={src}
                className="group relative aspect-[16/9] overflow-hidden border border-white/15"
              >
                <Image
                  src={src}
                  alt={`${title} — ${t("slideAlt", { number: index + 1 })}`}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <figcaption className="absolute bottom-3 end-3 text-[10px] uppercase tracking-widest text-white/60">
                  {String(index + 1).padStart(2, "0")} / {total}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
