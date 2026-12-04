import { tr, type Locale } from "@repo/design_system/i18n/locale";

export type NavItem = {
  label: string;
  /** English label. */
  labelEn: string;
  /** Label in the collapsed sidebar, when the full one does not fit. */
  shortLabel?: string;
  shortLabelEn?: string;
  href: string;
  icon: "grid" | "lab" | "location" | "patients" | "truck";
  active: boolean;
};

export const PAGE_LABELS: Record<string, string> = {
  "/": "Sumário",
  "/lab": "Laboratório",
  "/clinic": "Província/Distrito/US",
  "/patients": "Pacientes",
  "/transport": "Transporte",
};

export const PAGE_LABELS_EN: Record<string, string> = {
  "/": "Summary",
  "/lab": "Laboratory",
  "/clinic": "Province/District/HF",
  "/patients": "Patients",
  "/transport": "Transport",
};

/** The page title of `pathname` in `locale` (undefined for an unknown page). */
export const pageLabel = (pathname: string, locale: Locale = "pt"): string | undefined =>
  PAGE_LABELS[pathname] === undefined ? undefined : tr(locale, PAGE_LABELS[pathname], PAGE_LABELS_EN[pathname]);

// Pages still being built: listed outside production builds only.
export const UNRELEASED_PAGES: string[] = [];

// `next build` (every deployment) is production; `next dev` shows the pages being built.
const IS_PRODUCTION = process.env.NODE_ENV === "production";

const ITEMS: Omit<NavItem, "active">[] = [
  { label: "Sumário", labelEn: "Summary", href: "/", icon: "grid" },
  { label: "Laboratório", labelEn: "Laboratory", href: "/lab", icon: "lab" },
  { label: "Província/Distrito/US", labelEn: "Province/District/HF", shortLabel: "Província", shortLabelEn: "Province", href: "/clinic", icon: "location" },
  { label: "Pacientes", labelEn: "Patients", href: "/patients", icon: "patients" },
  { label: "Transporte", labelEn: "Transport", href: "/transport", icon: "truck" },
];

export function buildNavItems(pathname: string, isAdmin: boolean, production = IS_PRODUCTION): NavItem[] {
  return ITEMS.filter((item) => isAdmin || item.href !== "/patients")
    .filter((item) => !production || !UNRELEASED_PAGES.includes(item.href))
    .map((item) => ({ ...item, active: item.href === pathname }));
}
