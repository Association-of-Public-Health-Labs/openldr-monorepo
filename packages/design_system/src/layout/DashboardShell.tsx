"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { dashboardPortalTitle, getDashboard, type DashboardId } from "../dashboards";
import { useLocale } from "../i18n/store";
import type { Locale } from "../i18n/locale";
import { LanguageChangeContext } from "./language-change";
import type { UserAccess } from "../lib/access";
import { SidebarProvider } from "../components/ui/sidebar";
import { Sheet, SheetContent, SheetTitle } from "../components/ui/sheet";
import { DashboardSwitcher } from "./DashboardSwitcher";
import { ShellHeader, type ShellUser } from "./ShellHeader";
import { ShellNavList, ShellSidebar } from "./ShellSidebar";
import { ShellTopNav } from "./ShellTopNav";
import { useLayoutSettings, type LayoutSettings } from "./layoutSettings";
import { CONTENT_PADDING_X, CONTENT_WIDTH, sidebarContainerClass } from "./sidebar-styles";
import { headerTitle } from "./shell-utils";
import { TutorialContext } from "../tutorial/tutorial-context";
import { TutorialDialog } from "../tutorial/TutorialDialog";
import type { Tutorial } from "../tutorial/tutorial";

export type { ShellUser } from "./ShellHeader";

export interface ShellNavItem {
  label: string;
  /** Shown instead of `label` in the collapsed (compact) sidebar; the full label stays the tooltip and accessible name. */
  shortLabel?: string;
  href: string;
  icon?: React.ReactNode;
  active: boolean;
}

export interface DashboardShellProps {
  dashboard: DashboardId;
  nav: ShellNavItem[];
  user: ShellUser;
  onSignOut: () => void;
  /** Opens the user's profile (e.g. Clerk's `openUserProfile`); "Meu perfil" is hidden without it. */
  onOpenProfile?: () => void;
  pageTitle?: string;
  /** What the user may open (Clerk `publicMetadata`, via `parseAccess`); the switcher and account drawer list only that. */
  access?: UserAccess | null;
  /**
   * Saves the language picked in the settings drawer (e.g. to the Clerk profile, via `useSyncUserLocale`).
   * Without it the choice is kept in this browser only.
   */
  onLanguageChange?: (locale: Locale) => void;
  /**
   * The dashboard's tutorial video. It opens by itself when `seen` is false (then `onSeen` is called, e.g.
   * `useTutorialSeen`'s `markSeen`), and the settings drawer always offers it.
   */
  tutorial?: { video: Tutorial; seen: boolean | undefined; onSeen: () => void };
  /** Reserved for the future AI chat; nothing is rendered when undefined. */
  rightPanel?: React.ReactNode;
  children: React.ReactNode;
}

// Content background as the old layout: positive = MUI background.default, negative = background.paper.
const CONTENT_BG: Record<LayoutSettings["contrast"], string> = {
  positive: "bg-[#f4f4f4] dark:bg-[#141a21]",
  negative: "bg-white dark:bg-[#1d232a]",
};

/** Wait a moment after the dashboard appears before the tutorial opens by itself. */
const TUTORIAL_DELAY_MS = 1200;

export function DashboardShell(props: DashboardShellProps) {
  const { tutorial } = props;
  const [tutorialOpen, setTutorialOpen] = React.useState(false);
  const openTutorial = React.useCallback(() => setTutorialOpen(true), []);
  const seen = tutorial?.seen;
  const onSeen = tutorial?.onSeen;

  // First visit: open it once, and record that right away (closing the tab must not show it again).
  React.useEffect(() => {
    if (seen !== false || !onSeen) return;
    const timer = window.setTimeout(() => {
      setTutorialOpen(true);
      onSeen();
    }, TUTORIAL_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [seen, onSeen]);

  return (
    <LanguageChangeContext.Provider value={props.onLanguageChange}>
      <TutorialContext.Provider value={tutorial ? openTutorial : undefined}>
        <Shell {...props} />
        {tutorial && <TutorialDialog tutorial={tutorial.video} open={tutorialOpen} onOpenChange={setTutorialOpen} />}
      </TutorialContext.Provider>
    </LanguageChangeContext.Provider>
  );
}

function Shell({ dashboard, nav, user, onSignOut, onOpenProfile, pageTitle, access, rightPanel, children }: DashboardShellProps) {
  const info = getDashboard(dashboard);
  const locale = useLocale();
  const { settings, setSettings } = useLayoutSettings();
  const { setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleSettingsChange = React.useCallback(
    (next: LayoutSettings) => {
      // Unconditional, as the old layouts: next-themes may hold a different mode than the stored settings.
      setTheme(next.mode);
      setSettings(next);
    },
    [setSettings, setTheme],
  );

  const setLayout = (layout: LayoutSettings["layout"]) => handleSettingsChange({ ...settings, layout });

  const title = headerTitle(dashboardPortalTitle(info, locale), pageTitle);
  const openMenu = () => setMobileOpen(true);

  // Phones: the slide-in panel with the switcher and the menu, in every layout.
  const mobileSheet = (
    <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
      <SheetContent side="left" className={`w-[300px] p-0 ${sidebarContainerClass(settings.color)}`}>
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="px-4 pt-5 pb-2">
          <DashboardSwitcher dashboard={dashboard} access={access} />
        </div>
        <nav className="pb-8">
          <ShellNavList nav={nav} variant="expanded" color={settings.color} />
        </nav>
      </SheetContent>
    </Sheet>
  );

  const contentInner = (
    <div data-slot="shell-content-inner" className={`pb-8 ${CONTENT_PADDING_X}`}>
      <div className={CONTENT_WIDTH[settings.compact]}>{children}</div>
    </div>
  );

  const rightAside =
    rightPanel !== undefined ? (
      <aside data-slot="shell-right-panel" className="h-svh shrink-0 border-l">
        {rightPanel}
      </aside>
    ) : null;

  if (settings.layout === "stacked") {
    // Top layout, after the Minimals horizontal layout. The SidebarProvider only gives the switcher
    // its context here (always "expanded"), so Ctrl/Cmd+B does nothing in this layout.
    return (
      <SidebarProvider open onOpenChange={() => {}} className="min-h-svh">
        {mobileSheet}
        <main
          data-slot="shell-content"
          className={`h-svh min-w-0 flex-1 overflow-y-auto overflow-x-hidden [container-type:inline-size] ${CONTENT_BG[settings.contrast]}`}
        >
          <ShellTopNav
            dashboard={dashboard}
            nav={nav}
            title={title}
            user={user}
            onSignOut={onSignOut}
            onOpenProfile={onOpenProfile}
            settings={settings}
            onSettingsChange={handleSettingsChange}
            onOpenMenu={openMenu}
            access={access}
          />
          <div className="pt-6">{contentInner}</div>
        </main>
        {rightAside}
      </SidebarProvider>
    );
  }

  const variant = settings.layout === "expanded" ? "expanded" : "compact";
  const toggle = () => setLayout(variant === "expanded" ? "compact" : "expanded");

  return (
    // Controlled by the layout setting, so Ctrl/Cmd+B, the round button and the drawer agree.
    <SidebarProvider
      open={variant === "expanded"}
      onOpenChange={(open) => setLayout(open ? "expanded" : "compact")}
      className="min-h-svh"
    >
      <ShellSidebar dashboard={dashboard} nav={nav} variant={variant} color={settings.color} onToggle={toggle} access={access} />
      {mobileSheet}
      <main
        data-slot="shell-content"
        className={`h-svh min-w-0 flex-1 overflow-y-auto overflow-x-hidden [container-type:inline-size] ${CONTENT_BG[settings.contrast]}`}
      >
        <ShellHeader
          dashboard={dashboard}
          title={title}
          user={user}
          onSignOut={onSignOut}
          onOpenProfile={onOpenProfile}
          settings={settings}
          onSettingsChange={handleSettingsChange}
          onOpenMenu={openMenu}
          access={access}
        />
        {contentInner}
      </main>
      {rightAside}
    </SidebarProvider>
  );
}
