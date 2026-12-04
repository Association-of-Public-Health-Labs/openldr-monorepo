"use client";

import { DistributionBar } from "../../../atoms/progress/DistributionBar";
import { TargetProgress } from "../../../atoms/progress/TargetProgress";
import { StatusBadge } from "../../../atoms/badges/StatusBadge";
import { OVERLINE, SummaryStrip, SummaryStripItem } from "../../../molecules/metrics/SummaryStrip";
import { formatNumber } from "../../../../lib/format-number";
import type { TransportData } from "../../../../lib/report/transport/data";
import { statusOf, TARGET, TARGET_DAYS, totalOf, withinTarget } from "../../../../lib/report/tat";
import { childLabel, formatShare, offTargetCount, toSegments } from "./actions";
import { useLocale, useT } from "../../../../i18n/store";

const BONE = "animate-pulse rounded-md bg-[rgba(145,158,171,0.2)]";

/** Headline figures of the area being viewed, as the mockup's strip under its header. */
export function TransportSummary({ view, place }: { view: TransportData | null; place: string }) {
  const t = useT();
  const locale = useLocale();
  if (!view) {
    return (
      <SummaryStrip>
        {[0, 1, 2, 3, 4].map((i) => (
          <SummaryStripItem key={i} grow={i === 1}>
            <span className={`${BONE} h-7 w-20`} />
            <span className={`${BONE} h-3 w-28`} />
          </SummaryStripItem>
        ))}
      </SummaryStrip>
    );
  }

  const { area, children, childLevel } = view;
  const share = withinTarget(area.counts);
  const status = statusOf(area.counts, locale);
  const off = offTargetCount(children);

  return (
    <SummaryStrip>
      <SummaryStripItem>
        <span className="text-base leading-6 font-bold text-[#1C252E] dark:text-white">{place}</span>
        <StatusBadge label={status.label} color={status.color} className="self-start" />
      </SummaryStripItem>
      <SummaryStripItem grow>
        <div className="flex items-center gap-4">
          <span className="text-[32px] leading-10 font-bold text-[#1C252E] tabular-nums dark:text-white">{formatShare(share)}</span>
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <span className={OVERLINE}>
              {t(`% transportadas <${TARGET_DAYS} dias`, `% transported <${TARGET_DAYS} days`)} ·{" "}
              <span className="text-[#637381] normal-case dark:text-[#C4CDD5]">
                {t("alvo", "target")} {Math.round(TARGET * 100)}%
              </span>
            </span>
            <TargetProgress value={share} target={TARGET} />
          </div>
        </div>
      </SummaryStripItem>
      <SummaryStripItem label={t("Distribuição TAT (dias)", "TAT distribution (days)")}>
        <DistributionBar variant="micro" segments={toSegments(area.counts, locale)} className="mt-1" />
      </SummaryStripItem>
      <SummaryStripItem value={formatNumber(totalOf(area.counts))} label={t("Amostras", "Samples")} />
      <SummaryStripItem value={off} alert={off > 0} label={childLabel(childLevel, locale).offTarget} />
      <SummaryStripItem value={formatNumber(area.noReceptionDate)} label={t("Sem data de recepção", "No reception date")} />
    </SummaryStrip>
  );
}
