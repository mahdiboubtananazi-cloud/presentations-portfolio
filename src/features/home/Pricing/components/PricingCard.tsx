"use client";

import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui";
import type { PricingPlanItem } from "../types";

interface PricingCardProps {
  plan: PricingPlanItem;
}

export function PricingCard({ plan }: PricingCardProps) {
  const t = useTranslations("pricing");
  const features = t.raw(`plans.${plan.key}.features`) as string[];

  return (
    <div className="border-2 border-white/20 p-8 relative bg-white/5 backdrop-blur-sm group hover:bg-white/10 hover:border-white/40 transition-all duration-300 flex flex-col">
      <h3 className="text-2xl font-bold mb-2 text-white">
        {t(`plans.${plan.key}.name`)}
      </h3>
      <p className="text-white/70 mb-6">{t(`plans.${plan.key}.description`)}</p>
      <ul className="space-y-4 mb-8">
        {features.map((feature) => (
          <li key={feature} className="flex items-start group">
            <Check className="w-5 h-5 me-2 text-white/60 group-hover:text-white flex-shrink-0 mt-0.5 transition-colors duration-300" />
            <span className="text-white/80 group-hover:text-white transition-colors duration-300">
              {feature}
            </span>
          </li>
        ))}
      </ul>
      <ButtonLink
        href="/#contact"
        variant="outline"
        className="w-full mt-auto border-2 border-white/30 hover:border-white hover:bg-white/10"
      >
        {t(`plans.${plan.key}.cta`)}
      </ButtonLink>
    </div>
  );
}
