// Hash links are written with a leading slash so they still work from a
// sub-page: "/#work" navigates home and scrolls, while "#work" would do nothing
// outside the home page. The locale prefix is added by the i18n `Link`.
export const sectionLinks = [
  { href: "/#features", key: "features" },
  { href: "/#work", key: "work" },
  { href: "/#process", key: "process" },
  { href: "/#pricing", key: "pricing" },
] as const;
