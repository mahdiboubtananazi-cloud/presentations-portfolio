"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { sectionLinks, contactLink } from "../../constants";

export function FooterNav() {
  const t = useTranslations("navigation");

  return (
    <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3">
      {sectionLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-neutral-400 hover:text-white transition-colors text-sm"
        >
          {t(link.key)}
        </Link>
      ))}
      <Link
        href={contactLink.href}
        className="text-neutral-400 hover:text-white transition-colors text-sm"
      >
        {t(contactLink.key)}
      </Link>
    </nav>
  );
}
