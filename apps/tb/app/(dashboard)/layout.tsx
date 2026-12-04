"use client"
import { DashboardShell, type ShellNavItem } from "@repo/design_system/layout/DashboardShell"
import { parseAccess } from "@repo/design_system/lib/access"
import { SplashScreen } from "@repo/design_system/layout/SplashScreen"
import { IconlyGrid } from "@repo/design_system/app/atoms/icons/Grid"
import { IconlyLocation } from "@repo/design_system/app/atoms/icons/Location"
import { IconlyPatients } from "@repo/design_system/app/atoms/icons/Patients"
import { useLayoutSettings } from "@repo/design_system/layout/layoutSettings"
import { AIChatProvider } from "@repo/ai/src/context/ai-chat-provider"
import { useUser, useAuth, useClerk } from "@clerk/nextjs"
import { useSyncUserLocale } from "@repo/design_system/i18n/user-locale"
import { useTutorialSeen } from "@repo/design_system/tutorial/use-tutorial"
import type { Tutorial } from "@repo/design_system/tutorial/tutorial"
import { useT } from "@repo/design_system/i18n/store"
import type { Localized } from "@repo/design_system/i18n/locale"
import { usePathname } from "next/navigation"
import { useUsageBeacon } from "@repo/design_system/hooks/report/use-usage-beacon"
import { SuggestionProvider } from "@repo/design_system/app/organisms/cards/suggestion-context"

const pathToLabel: Record<string, Localized> = {
  "/": { pt: "Sumário", en: "Summary" },
  "/clinic": { pt: "Província", en: "Province" },
  "/patients": { pt: "Resultados de Pacientes", en: "Patient Results" },
};

/** The tutorial video (public/tutorial/tb-pt.mp4 and -en.mp4). Bump `version` when it is replaced. */
const TUTORIAL: Tutorial = { dashboard: "tb", version: 1, duration: "DURATION" };

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, isLoaded } = useUser();
  const onLanguageChange = useSyncUserLocale(user);
  const tutorial = useTutorialSeen(user, TUTORIAL);
  const { signOut, getToken, isSignedIn } = useAuth();
  const { openUserProfile } = useClerk();
  const pathname = usePathname();
  const { settings, setSettings } = useLayoutSettings();
  const t = useT();
  useUsageBeacon("tb", pathname, () => getToken(), isLoaded && !!isSignedIn);

  const nav: ShellNavItem[] = [
    { label: t("Sumário", "Summary"), icon: <IconlyGrid style="two-tone" size={18} />, href: "/" },
    { label: t("Província", "Province"), icon: <IconlyLocation style="two-tone" size={19} />, href: "/clinic" },
    { label: t("Pacientes", "Patients"), icon: <IconlyPatients style="two-tone" size={19} />, href: "/patients" },
  ].map((option) => ({ ...option, active: option.href === pathname }));

  // Clerk is still starting: the Minimals splash, centred on the page.
  if (!isLoaded) return <SplashScreen />;

  return (
    <SuggestionProvider getToken={getToken} endpointPath={process.env.NEXT_PUBLIC_OPENLDR_SUGGESTION_PATH || "/tb/gx/send-suggestion"}>
      <AIChatProvider
        dashboard="tb"
        panelSizes={{ left: settings.leftPanelWidth, right: settings.rightPanelWidth }}
        onPanelResize={(sizes) => setSettings({ ...settings, leftPanelWidth: sizes.left, rightPanelWidth: sizes.right })}
      >
        <DashboardShell
          onLanguageChange={onLanguageChange}
      tutorial={{ video: TUTORIAL, seen: tutorial.seen, onSeen: tutorial.markSeen }}
          access={parseAccess(user?.publicMetadata)}
          dashboard="tb"
          pageTitle={pathToLabel[pathname] ? t(pathToLabel[pathname]) : undefined}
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
      </AIChatProvider>
    </SuggestionProvider>
  );
}
