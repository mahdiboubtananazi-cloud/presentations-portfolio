"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui";

interface PresentationCardProps {
  title: string;
  category: string;
  price: string;
  slideCount: number;
  image: string;
  isDemo: boolean;
  href: string;
}

export function PresentationCard({
  title,
  category,
  price,
  slideCount,
  image,
  isDemo,
  href,
}: PresentationCardProps) {
  const t = useTranslations("work");

  return (
    <Link
      href={href}
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-4 focus-visible:ring-offset-black"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-2 border-white/20 mb-4 group-hover:border-white/50 transition-all duration-300">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-all duration-500 transform scale-100 [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover:grayscale-0 [@media(hover:hover)]:group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/25 [@media(hover:hover)]:bg-black/40 [@media(hover:hover)]:group-hover:bg-black/20 transition-colors"></div>

        {/* Slide count */}
        <div className="absolute top-4 start-4">
          <Badge>{t("slides", { count: slideCount })}</Badge>
        </div>

        {/* Demo marker */}
        {isDemo && (
          <div className="absolute top-4 end-4">
            <Badge>{t("demo")}</Badge>
          </div>
        )}

        {/* Overlay content */}
        <div className="absolute bottom-0 inset-x-0 p-4 bg-black/55 backdrop-blur-sm translate-y-full [@media(hover:hover)]:group-hover:translate-y-0 transition-transform duration-300">
          <div className="text-xs uppercase tracking-widest text-white/80 mb-1">
            {t("viewPresentation")}
          </div>
        </div>
      </div>

      {/* Title, category and demo price */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold tracking-tighter text-white group-hover:translate-x-2 rtl:group-hover:-translate-x-2 transition-transform duration-300">
            {title}
          </h3>
          <p className="text-white/70 group-hover:text-white/90 transition-colors">
            {category}
          </p>
        </div>
        <div className="shrink-0 text-end">
          <div className="text-2xl font-bold tracking-tighter text-white">
            {price}
          </div>
          <div className="text-[10px] uppercase tracking-widest text-white/50">
            {t("demoPrice")}
          </div>
        </div>
      </div>

      {/* Animated underline */}
      <div className="h-px w-0 bg-white group-hover:w-20 transition-all duration-300 mt-2"></div>
    </Link>
  );
}
