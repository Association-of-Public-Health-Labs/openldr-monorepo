"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { COLLAPSE_BUTTON_CLASS } from "./sidebar-styles";
import { useT } from "../i18n/store";

export function CollapseButton({ expanded, onToggle }: { expanded: boolean; onToggle: () => void }) {
  const Icon = expanded ? ChevronLeft : ChevronRight;
  const t = useT();
  return (
    <button
      type="button"
      data-slot="shell-collapse-button"
      aria-label={expanded ? t("Recolher menu", "Collapse menu") : t("Expandir menu", "Expand menu")}
      onClick={onToggle}
      className={COLLAPSE_BUTTON_CLASS}
    >
      <Icon className="size-4" />
    </button>
  );
}
