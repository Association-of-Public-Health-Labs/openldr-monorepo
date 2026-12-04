"use client";

import { useI18n } from "@repo/design_system/i18n/store";
import { bandLabel, SUPPRESSION_BANDS } from "@/lib/vl/suppression";

export function SuppressionLegend() {
  const { locale, t } = useI18n();
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-[#637381] dark:text-[#919EAB]" aria-label={t("Legenda", "Legend")}>
      {SUPPRESSION_BANDS.map((band) => (
        <li key={band.id} className="flex items-center gap-1.5">
          <span aria-hidden className="size-2 rounded-full" style={{ backgroundColor: band.color }} />
          {bandLabel(band, locale)}
        </li>
      ))}
    </ul>
  );
}
