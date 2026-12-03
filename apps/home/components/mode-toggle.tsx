"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@repo/design_system/components/ui/button";
import { useT } from "@repo/design_system/i18n/store";
import { useLayoutSettings } from "@repo/design_system/layout/layoutSettings";

/** Light/dark switch on the settings the dashboards share, so the choice follows the user to them. */
export function ModeToggle() {
  const t = useT();
  const { settings, setSettings } = useLayoutSettings();
  const dark = settings.mode === "dark";

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={dark ? t("Mudar para o modo claro", "Switch to light mode") : t("Mudar para o modo escuro", "Switch to dark mode")}
      onClick={() => setSettings({ ...settings, mode: dark ? "light" : "dark" })}
    >
      {dark ? <Sun /> : <Moon />}
    </Button>
  );
}
