"use client";

import { ConnectivityHeatmap } from "@repo/design_system/app/molecules/charts/ConnectivityHeatmap";
import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { ReportCard } from "@repo/design_system/app/organisms/report/report-card";
import { useT, type TFunction } from "@repo/design_system/i18n/store";
import { heatmapStats } from "@/lib/monitoring/heatmap";
import type { HostDetail } from "@/lib/monitoring/types";

const CARD_ID = "monitoring-host-heatmap";

function Docs({ t }: { t: TFunction }) {
  return (
    <CardDocs
      overview={t(
        "Um quadrado por dia: quanto mais escuro, mais tempo o site esteve online nesse dia.",
        "One square per day: the darker it is, the longer the site was online that day.",
      )}
      reading={[
        t(
          "Cada coluna é uma semana (segunda a domingo); o cursor mostra a data e a % do dia online.",
          "Each column is a week (Monday to Sunday); the cursor shows the date and the % of the day online.",
        ),
        t(
          "Por baixo: dias sem falhas, dias com alguma falha, dias totalmente offline e a maior sequência de dias offline.",
          "Below: days without outages, days with some outage, days fully offline and the longest run of offline days.",
        ),
        t(
          "Registos repetidos da mesma falha contam uma só vez. Uma falha ainda em curso só aparece quando termina.",
          "Repeated records of the same outage count once. An outage still in progress only shows once it ends.",
        ),
        t(
          "Conta o dia inteiro (00:00–24:00 UTC), não só o horário laboral; começa no dia em que o site passou a ser monitorizado.",
          "It counts the whole day (00:00–24:00 UTC), not only working hours; it starts on the day the site began to be monitored.",
        ),
      ]}
      endpoint={t(
        "/teamviewer/offline-history/interval-dates-health-facility (DisaStatus), via /api/hosts/[código]",
        "/teamviewer/offline-history/interval-dates-health-facility (DisaStatus), via /api/hosts/[code]",
      )}
    />
  );
}

export default function HostHeatmap({ detail, loading, error, onRetry }: { detail: HostDetail | null; loading: boolean; error: string | null; onRetry: () => void }) {
  const t = useT();
  const days = detail?.heatmap ?? [];
  const stats = heatmapStats(days);
  const kpis = [
    { label: t("dias sem falhas", "days without outages"), value: stats.clean, tone: "text-success" },
    { label: t("dias com falhas", "days with outages"), value: stats.partial, tone: "text-foreground" },
    { label: t("dias totalmente offline", "days fully offline"), value: stats.offline, tone: stats.offline ? "text-destructive" : "text-foreground" },
    {
      label: t("maior falha seguida", "longest outage"),
      value: `${stats.longestOffline} ${stats.longestOffline === 1 ? t("dia", "day") : t("dias", "days")}`, tone: "text-foreground" },
  ];
  return (
    <ReportCard
      title={t("Conectividade diária", "Daily connectivity")}
      subtitle={t("Últimos 12 meses", "Last 12 months")}
      exportSubtitle={detail?.host.name ?? undefined}
      cardId={CARD_ID}
      loading={loading}
      error={error}
      empty={!loading && !error && days.length === 0}
      onRetry={onRetry}
      excel={() => ({ header: [t("Data", "Date"), t("Conectividade (%)", "Connectivity (%)")], rows: days.map((d) => [d.date, d.uptime]) })}
      documentation={<Docs t={t} />}
    >
      <div className="@container flex flex-col gap-5 px-2 pb-2">
        <ConnectivityHeatmap data={days} />
        {/* What the squares add up to, so the card answers "how bad was it?" without hovering. */}
        <div className="grid grid-cols-2 gap-2.5 @[520px]:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-xl border border-border px-3 py-2.5">
              <p className={`text-xl font-bold tracking-tight ${k.tone}`}>{k.value}</p>
              <p className="text-xs text-muted-foreground">{k.label}</p>
            </div>
          ))}
        </div>
      </div>
    </ReportCard>
  );
}
