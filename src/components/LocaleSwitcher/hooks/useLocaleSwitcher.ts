"use client";

import { useTransition } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function useLocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const targetLocale =
    routing.locales.find((candidate) => candidate !== locale) ??
    routing.defaultLocale;

  const switchLocale = () => {
    // next-intl strips the locale prefix from `pathname`, but it keeps neither
    // the query string nor the hash. Both are read from the browser here, at
    // click time, so a filter (`?category=...`) or an anchor (`#work`) survives
    // the switch. Reading them in the handler also avoids `useSearchParams`,
    // which would force the statically generated pages into client rendering.
    const { search, hash } = window.location;

    startTransition(() => {
      router.replace(`${pathname}${search}${hash}`, {
        locale: targetLocale,
      });
    });
  };

  return { targetLocale, switchLocale, isPending };
}
