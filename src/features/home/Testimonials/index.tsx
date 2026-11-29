"use client";

import { ArrowRight, Quote } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeader, Card, ButtonLink } from "@/components/ui";

export function Testimonials() {
  const t = useTranslations("testimonials");

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <SectionHeader
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="max-w-4xl mx-auto">
          <Card className="relative p-8 md:p-12">
            <div className="absolute top-6 end-8 text-white/10 opacity-60">
              <Quote size={120} />
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-light mb-6 leading-relaxed text-white max-w-2xl">
                {t("cta.title")}
              </h3>
              <p className="text-white/70 mb-8 max-w-2xl leading-relaxed">
                {t("cta.description")}
              </p>
              <ButtonLink
                href="/#contact"
                variant="primary"
                className="px-8 py-3"
              >
                {t("cta.button")}
                <ArrowRight className="ms-2 h-4 w-4 rtl:-scale-x-100" />
              </ButtonLink>
            </div>
          </Card>
        </div>
      </div>

      {/* Visual accent elements */}
      <div className="absolute top-40 end-20 w-56 h-56 border border-white/5"></div>
      <div className="absolute bottom-20 start-10 w-32 h-32 border-2 border-white/10"></div>
    </section>
  );
}
