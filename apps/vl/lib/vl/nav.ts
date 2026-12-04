import { tr, type Locale, type Localized } from "@repo/design_system/i18n/locale";

export type NavItem = {
  label: string;
  /** Label in the collapsed sidebar, when the full one does not fit. */
  shortLabel?: string;
  href: string;
  icon: "grid" | "lab" | "location" | "patients" | "truck";
  active: boolean;
};

const LABELS = {
  summary: { pt: "Sumário", en: "Summary" },
  lab: { pt: "Laboratório", en: "Laboratory" },
  clinic: { pt: "Província/Distrito/US", en: "Province/District/HF" },
  clinicShort: { pt: "Província", en: "Province" },
  patients: { pt: "Pacientes", en: "Patients" },
  transport: { pt: "Transporte", en: "Transport" },
} satisfies Record<string, Localized>;

/** Page titles in Portuguese (the default); `pageLabel` gives them in either language. */
export const PAGE_LABELS_L: Record<string, Localized> = {
  "/": LABELS.summary,
  "/lab": LABELS.lab,
  "/clinic": LABELS.clinic,
  "/patients": LABELS.patients,
  "/transport": LABELS.transport,
};

export const PAGE_LABELS: Record<string, string> = Object.fromEntries(
  Object.entries(PAGE_LABELS_L).map(([path, label]) => [path, label.pt]),
);

export const pageLabel = (pathname: string, locale: Locale = "pt"): string | undefined => {
  const label = PAGE_LABELS_L[pathname];
  return label ? tr(locale, label) : undefined;
};

// Pages still being built: listed outside production builds only (none at the moment).
export const UNRELEASED_PAGES: string[] = [];

// `next build` (every deployment) is production; `next dev` shows the pages being built.
const IS_PRODUCTION = process.env.NODE_ENV === "production";

const ITEMS: (Omit<NavItem, "active" | "label" | "shortLabel"> & { label: Localized; shortLabel?: Localized })[] = [
  { label: LABELS.summary, href: "/", icon: "grid" },
  { label: LABELS.lab, href: "/lab", icon: "lab" },
  { label: LABELS.clinic, shortLabel: LABELS.clinicShort, href: "/clinic", icon: "location" },
  { label: LABELS.patients, href: "/patients", icon: "patients" },
  { label: LABELS.transport, href: "/transport", icon: "truck" },
];

export function buildNavItems(pathname: string, isAdmin: boolean, production = IS_PRODUCTION, locale: Locale = "pt"): NavItem[] {
  return ITEMS.filter((item) => isAdmin || item.href !== "/patients")
    .filter((item) => !production || !UNRELEASED_PAGES.includes(item.href))
    .map(({ label, shortLabel, ...item }) => ({
      ...item,
      label: tr(locale, label),
      ...(shortLabel ? { shortLabel: tr(locale, shortLabel) } : {}),
      active: item.href === pathname,
    }));
}
