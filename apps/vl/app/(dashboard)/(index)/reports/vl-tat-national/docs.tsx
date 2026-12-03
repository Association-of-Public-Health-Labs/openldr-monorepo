"use client";

import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { tatDocsLegend } from "@/lib/vl/series";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t(
        "Tempo médio, em dias, de cada etapa do circuito da amostra a nível nacional, por mês de análise.",
        "Average time, in days, of each stage of the sample circuit at national level, by month of analysis.",
      )}
      legend={tatDocsLegend(locale)}
      reading={[
        t(
          "Cada barra empilha quatro etapas; a altura total é a soma das médias das etapas.",
          "Each bar stacks four stages; the total height is the sum of the stage averages.",
        ),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (by default, the last 12 months)."),
      ]}
      notes={[
        t(
          "Só entram amostras com resultado e com data de recepção igual ou posterior à de colheita.",
          "Only samples with a result and a reception date on or after the collection date are included.",
        ),
        t(
          "Sem limite de 90 dias: o sistema anterior pretendia aplicá-lo, mas nunca o aplicou.",
          "No 90-day limit: the previous system intended to apply it, but never did.",
        ),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
