"use client";

import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { SectionHeader, ButtonLink } from "@/components/ui";
import {
  presentations,
  localized,
  localizedCategory,
  formatPrice,
} from "@/content/presentations";
import { PresentationCard } from "./components";

export function Presentations() {
  const t = useTranslations("work");
  const locale = useLocale();

  return (
    <section id="work" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <SectionHeader
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
          action={
            <ButtonLink
              href="/#contact"
              variant="secondary"
              className="border-2 border-white/20 hover:border-white hover:bg-white/5 group"
            >
              {t("requestCatalog")}
              <ArrowRight className="ms-2 h-4 w-4 rtl:-scale-x-100 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform duration-300" />
            </ButtonLink>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {presentations.map((presentation) => (
            <PresentationCard
              key={presentation.id}
              title={localized(presentation.title, locale)}
              category={localizedCategory(presentation.category, locale)}
              price={formatPrice(presentation.price, locale)}
              slideCount={presentation.slideCount}
              image={presentation.coverImage}
              isDemo={presentation.isDemo}
              href={`/presentations/${presentation.slug}`}
            />
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-40 end-0 w-32 h-32 border border-white/10"></div>
      <div className="absolute bottom-20 start-0 w-48 h-48 border border-white/5"></div>
    </section>
  );
}
