"use client"
import { useMemo } from "react"
import { History } from "lucide-react"
import { useUser, useAuth, useClerk } from "@clerk/nextjs"
import { useSyncUserLocale } from "@repo/design_system/i18n/user-locale"
import { useTutorialSeen } from "@repo/design_system/tutorial/use-tutorial"
import type { Tutorial } from "@repo/design_system/tutorial/tutorial"
import { useLocale } from "@repo/design_system/i18n/store"
import { usePathname } from "next/navigation"
import { DashboardShell, type ShellNavItem } from "@repo/design_system/layout/DashboardShell"
import { SplashScreen } from "@repo/design_system/layout/SplashScreen"
import { parseAccess } from "@repo/design_system/lib/access"
import { IconlyGrid } from "@repo/design_system/app/atoms/icons/Grid"
import { IconlyLocation } from "@repo/design_system/app/atoms/icons/Location"
import { useUsageBeacon } from "@repo/design_system/hooks/report/use-usage-beacon"
import { ReportProvider, type ReportServices } from "@repo/design_system/hooks/report/report-context"
import { SuggestionProvider } from "@repo/design_system/app/organisms/cards/suggestion-context"
import type { Params } from "@repo/design_system/lib/report/params"
import { monitoringGet } from "@/lib/monitoring/api"
import { buildNavItems, pageLabel, type NavItem } from "@/lib/monitoring/nav"

const ICONS: Record<NavItem["icon"], React.ReactNode> = {
  grid: <IconlyGrid style="two-tone" size={18} />,
  location: <IconlyLocation style="two-tone" size={19} />,
  history: <History size={19} />,
};

/** Report params as query strings; arrays are joined with commas. */
/** The tutorial video (public/tutorial/monitoring-pt.mp4 and -en.mp4). Bump `version` when it is replaced. */
const TUTORIAL: Tutorial = { dashboard: "monitoring", version: 1, duration: "6 min" };
/** Off until the Monitoring video is recorded: it needs site data from DisaStatus, which is unavailable. */
const TUTORIAL_READY = false;

function toQuery(params: Params): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    out[key] = Array.isArray(value) ? value.join(",") : String(value);
  }
  return out;
}

function Shell({ children }: { children: React.ReactNode }) {
  const { user, isLoaded } = useUser();
  const onLanguageChange = useSyncUserLocale(user);
  const tutorial = useTutorialSeen(user, TUTORIAL);
  const { signOut, getToken, isSignedIn } = useAuth();
  const { openUserProfile } = useClerk();
  const pathname = usePathname();
  const locale = useLocale();
  useUsageBeacon("monitoring", pathname, () => getToken(), isLoaded && !!isSignedIn);

  const nav: ShellNavItem[] = buildNavItems(pathname, undefined, locale).map((item) => ({
    label: item.label,
    href: item.href,
    active: item.active,
    icon: ICONS[item.icon],
  }));

  // Clerk is still starting: the Minimals splash, centred on the page.
  if (!isLoaded) return <SplashScreen />;

  return (
    <DashboardShell
      onLanguageChange={onLanguageChange}
      tutorial={TUTORIAL_READY ? { video: TUTORIAL, seen: tutorial.seen, onSeen: tutorial.markSeen } : undefined}
      access={parseAccess(user?.publicMetadata)}
      dashboard="monitoring"
      pageTitle={pageLabel(pathname, locale)}
      nav={nav}
      user={{
        name: user?.fullName || "",
        email: user?.emailAddresses[0]?.emailAddress || "",
        imageUrl: user?.imageUrl || undefined,
      }}
      onSignOut={() => signOut()}
      onOpenProfile={() => openUserProfile()}
    >
      {children}
    </DashboardShell>
  );
}

function Reports({ children }: { children: React.ReactNode }) {
  const { getToken } = useAuth();
  const { user } = useUser();
  const name = user?.fullName ?? "";
  const email = user?.primaryEmailAddress?.emailAddress ?? "";

  // The cards read this app's own route handlers (DisaStatus aggregates), not the analytics API.
  const value = useMemo<ReportServices>(
    () => ({
      getToken: () => getToken(),
      user: { name, email },
      getList: <Row,>(endpoint: string, params: Params) => monitoringGet<Row[]>(endpoint, toQuery(params)),
      adminStatus: "user",
    }),
    [getToken, name, email],
  );

  return (
    // The analytics API needs a /monitoring suggestions module before this path answers.
    <SuggestionProvider getToken={getToken} endpointPath={process.env.NEXT_PUBLIC_OPENLDR_SUGGESTION_PATH || "/monitoring/send-suggestion"}>
      <ReportProvider value={value}>{children}</ReportProvider>
    </SuggestionProvider>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Reports>
      <Shell>{children}</Shell>
    </Reports>
  );
}
