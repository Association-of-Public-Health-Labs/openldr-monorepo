"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@repo/design_system/components/ui/select";
import { useI18n } from "@repo/design_system/i18n/store";
import { labelIn, TAT_SEGMENTS } from "@/lib/eid/series";

type Props = { value: number; onChange: (category: number) => void };

/** Picks which of the 6 TAT segments a card breaks down (category 0-5). */
export function TatSegmentSelect({ value, onChange }: Props) {
  const { locale, t } = useI18n();
  return (
    <div className="mx-4 flex items-center justify-end gap-2">
      <span className="text-sm text-muted-foreground">{t("Segmento", "Segment")}</span>
      <Select value={String(value)} onValueChange={(v) => onChange(Number(v))}>
        <SelectTrigger className="w-[320px] max-w-full" aria-label={t("Segmento do tempo de resposta", "Turnaround time segment")}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {TAT_SEGMENTS.map((segment, i) => (
            <SelectItem key={segment.key} value={String(i)}>
              {labelIn(segment, locale)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
