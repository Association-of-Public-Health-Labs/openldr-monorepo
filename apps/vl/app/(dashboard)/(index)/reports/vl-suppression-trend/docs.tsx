"use client";

import { useT } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Amostras testadas por mês, divididas em suprimidas e não suprimidas, com a taxa de supressão viral do mês.",
        "Tested samples by month, split into suppressed and unsuppressed, with the month's viral suppression rate.",
      )}
      legend={[
        {
          label: t("Suprimidas", "Suppressed"),
          color: "#00B000",
          description: t("Amostras com CV < 1000 cópias/mL (colunas).", "Samples with VL < 1000 copies/mL (columns)."),
        },
        {
          label: t("Não suprimidas", "Unsuppressed"),
          color: "#EF5350",
          description: t("Amostras com CV ≥ 1000 cópias/mL (colunas).", "Samples with VL ≥ 1000 copies/mL (columns)."),
        },
        {
          label: t("Taxa de supressão", "Suppression rate"),
          color: "#006C9C",
          description: t("Linha, em percentagem; meta de 95% a tracejado.", "Line, as a percentage; the 95% target is dashed."),
        },
      ]}
      reading={[
        t(
          "Cada coluna é um mês de análise (data de análise); a altura é o número de amostras com resultado (eixo da esquerda).",
          "Each column is a month of analysis (analysis date); the height is the number of samples with a result (left axis).",
        ),
        t(
          "A linha é a taxa de supressão = suprimidas ÷ amostras com resultado × 100, com uma casa decimal (eixo da direita, 0–100%). Meses sem resultados mostram 0%.",
          "The line is the suppression rate = suppressed ÷ samples with a result × 100, with one decimal place (right axis, 0–100%). Months without results show 0%.",
        ),
        t("A linha tracejada marca a meta de 95% de supressão.", "The dashed line marks the 95% suppression target."),
        t(
          "Acima do gráfico, a legenda mostra os totais do período; passe o cursor sobre um mês para ver os valores.",
          "Above the chart, the legend shows the period's totals; hover over a month to see its values.",
        ),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (by default, the last 12 months)."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
