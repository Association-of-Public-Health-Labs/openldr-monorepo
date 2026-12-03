"use client";

import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Cada vez que o site ficou offline no período: quando caiu, quando voltou e quanto tempo esteve fora.",
        "Every time the site went offline in the period: when it went down, when it came back and how long it was out.",
      )}
      reading={[
        t(
          "Pendente: o site ainda não voltou (sem hora de regresso); o tempo offline conta até agora.",
          "Pending: the site has not come back yet (no return time); the offline time counts up to now.",
        ),
        t(
          "Datas na hora de Maputo. O tempo offline é o tempo total (não só o horário laboral), arredondado a minutos, horas ou dias.",
          "Dates in Maputo time. The offline time is the total time (not only working hours), rounded to minutes, hours or days.",
        ),
      ]}
      options={[
        t("Todos / Pendentes / Completos: filtra pelo estado da ausência.", "All / Pending / Completed: filters by the outage's status."),
        t(
          "Editar período: intervalo de datas (por omissão, últimos 12 meses).",
          "Edit period: date range (the last 12 months by default).",
        ),
        t("Ordene clicando no título de uma coluna; procure pelo ID.", "Sort by clicking a column title; search by ID."),
        t("Exportar para Excel exporta as linhas do filtro actual.", "Export to Excel exports the rows of the current filter."),
      ]}
      endpoint="/teamviewer/offline-history/interval-dates-health-facility (DisaStatus), via /api/history"
    />
  );
}
