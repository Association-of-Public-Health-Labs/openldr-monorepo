"use client";

import { Donut } from "@repo/design_system/app/atoms/charts/apex/Donut";
import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { ReportCard } from "@repo/design_system/app/organisms/report/report-card";
import { chartDomId } from "@repo/design_system/lib/report/export/chart-id";
import { useT, type TFunction } from "@repo/design_system/i18n/store";
import { OFFLINE_COLOR, ONLINE_COLOR } from "@/lib/monitoring/colors";
import type { HostDetail } from "@/lib/monitoring/types";

const CARD_ID = "monitoring-host-connectivity";

function Docs({ t }: { t: TFunction }) {
  return (
    <CardDocs
      overview={t(
        "Parte do tempo, nos últimos 12 meses, em que o site esteve online e offline.",
        "Share of the time, over the last 12 months, the site was online and offline.",
      )}
      legend={[
        { label: "Online", color: ONLINE_COLOR, description: t("Tempo com ligação.", "Time connected.") },
        { label: "Offline", color: OFFLINE_COLOR, description: t("Tempo sem ligação, segundo o TeamViewer.", "Time without a connection, according to TeamViewer.") },
      ]}
      reading={[
        t(
          "É a média da conectividade diária do calendário ao lado, desde que o site começou a ser monitorizado (dias inteiros, não só o horário laboral).",
          "It is the average of the daily connectivity in the calendar alongside, since the site started being monitored (whole days, not only working hours).",
        ),
        t("Uma ausência ainda aberta conta até ao momento da consulta.", "An outage still open counts up to the moment of the query."),
      ]}
      endpoint={t(
        "/teamviewer/offline-history/interval-dates-health-facility (DisaStatus), via /api/hosts/[código]",
        "/teamviewer/offline-history/interval-dates-health-facility (DisaStatus), via /api/hosts/[code]",
      )}
    />
  );
}

export default function HostConnectivity({ detail, loading, error, onRetry }: { detail: HostDetail | null; loading: boolean; error: string | null; onRetry: () => void }) {
  const t = useT();
  const series: [number, number] = [detail?.uptimePct ?? 0, detail?.downtimePct ?? 0];
  return (
    <ReportCard
      title={t("Conectividade do site", "Site connectivity")}
      subtitle={t("Últimos 12 meses", "Last 12 months")}
      exportSubtitle={detail?.host.name ?? undefined}
      cardId={CARD_ID}
      loading={loading}
      error={error}
      empty={!loading && !error && !detail}
      onRetry={onRetry}
      excel={() => ({ header: [t("Estado", "Status"), t("Tempo (%)", "Time (%)")], rows: [["Online", series[0]], ["Offline", series[1]]] })}
      documentation={<Docs t={t} />}
    >
      {detail && (
        <Donut id={chartDomId(CARD_ID)} labels={["Online", "Offline"]} series={series} colors={[ONLINE_COLOR, OFFLINE_COLOR]} totalLabel={t("% do tempo", "% of time")} height={320} />
      )}
    </ReportCard>
  );
}
