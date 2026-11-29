"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui";
import { LocaleSwitcher } from "@/components";
import { sectionLinks, contactLink } from "../../constants";

export function DesktopNav() {
  const t = useTranslations("navigation");

  return (
    <>
      <nav className="hidden lg:flex items-center gap-8">
        {sectionLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-neutral-400 hover:text-white transition-colors text-sm uppercase tracking-widest"
          >
            {t(link.key)}
          </Link>
        ))}
      </nav>

      <div className="hidden lg:flex items-center gap-4">
        <LocaleSwitcher />
        <ButtonLink
          href={contactLink.href}
          variant="outline"
          className="px-5 py-2 transition-colors"
        >
          {t(contactLink.key)}
        </ButtonLink>
      </div>
    </>
  );
}
