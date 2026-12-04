"use client";

import { Check, ChevronsUpDown } from "lucide-react";
import { getDashboard, getDashboards, type DashboardId } from "../dashboards";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "../components/ui/sidebar";
import type { UserAccess } from "../lib/access";
import { EMBLEM_URL, switcherItems } from "./shell-utils";
import { useT } from "../i18n/store";

function ColorMark({ color, className = "size-2.5" }: { color: string; className?: string }) {
  return <span aria-hidden className={`${className} shrink-0 rounded-full`} style={{ backgroundColor: color }} />;
}

export function DashboardSwitcher({ dashboard, access }: { dashboard: DashboardId; access?: UserAccess | null }) {
  const current = getDashboard(dashboard);
  const items = switcherItems(dashboard, getDashboards(), undefined, access);
  const t = useT();
  const currentName = t(current.name, current.en.name);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              tooltip={currentName}
              // Collapsed: shadcn shrinks the button to 32px and clips it; keep the 40px emblem whole and
              // centred, let the colour dot (which sits past the emblem's corner) show, and hide the text.
              className="data-[state=open]:bg-sidebar-accent group-data-[collapsible=icon]:size-10! group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:overflow-visible"
            >
              <span className="relative flex size-10 shrink-0 items-center justify-center">
                <img src={EMBLEM_URL} alt="" className="size-10 object-contain" />
                <ColorMark color={current.primary} className="absolute -right-0.5 -bottom-0.5 size-3 ring-2 ring-sidebar" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col text-left leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate text-xs text-sidebar-foreground/70">OpenLDR</span>
                <span className="truncate font-semibold">{currentName}</span>
              </span>
              <ChevronsUpDown className="ml-auto size-4 shrink-0 group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" side="right" sideOffset={8} className="min-w-56">
            <DropdownMenuLabel className="text-xs text-muted-foreground">{t("Painéis", "Dashboards")}</DropdownMenuLabel>
            {items.map((item) =>
              item.current ? (
                <DropdownMenuItem key={item.id} disabled className="gap-2 opacity-100">
                  <ColorMark color={item.primary} />
                  <span className="flex-1 font-semibold">{t(item.name, item.nameEn)}</span>
                  <Check className="size-4" aria-label={t("Painel atual", "Current dashboard")} />
                </DropdownMenuItem>
              ) : item.disabled ? (
                <DropdownMenuItem key={item.id} disabled className="gap-2">
                  <ColorMark color={item.primary} />
                  <span className="flex-1">{t(item.name, item.nameEn)}</span>
                  <span className="text-xs text-muted-foreground">{t("Em breve", "Coming soon")}</span>
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem key={item.id} asChild className="gap-2">
                  <a href={item.href}>
                    <ColorMark color={item.primary} />
                    <span className="flex-1">{t(item.name, item.nameEn)}</span>
                  </a>
                </DropdownMenuItem>
              ),
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
