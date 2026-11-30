"use client";

import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui";
import { ContactInfo, RequestForm } from "./components";

function RequestFormFallback() {
  return (
    <div className="space-y-5" aria-hidden="true">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {[0, 1, 2, 3].map((row) => (
          <div
            key={row}
            className="h-[68px] border-2 border-white/10 bg-white/5"
          />
        ))}
      </div>
      <div className="h-28 border-2 border-white/10 bg-white/5" />
      <div className="h-12 bg-white/10" />
    </div>
  );
}

export function Contact() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <SectionHeader
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* `useSearchParams` (for `?deck=`) needs a Suspense boundary so the
              page stays statically generated. */}
          <Suspense fallback={<RequestFormFallback />}>
            <RequestForm />
          </Suspense>
          <ContactInfo />
        </div>
      </div>
    </section>
  );
}
