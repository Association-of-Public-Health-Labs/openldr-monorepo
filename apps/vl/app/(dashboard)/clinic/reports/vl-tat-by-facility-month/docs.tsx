"use client";

import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { tatDocsLegend } from "@/lib/vl/series";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t("Tempo médio de cada etapa do circuito da amostra, por mês, para os locais seleccionados.", "Average time of each stage of the sample circuit, by month, for the selected locations.")}
      legend={tatDocsLegend(locale)}
      reading={[
        t("Quatro etapas empilhadas por mês; a altura total é a soma das médias, em dias.", "Four stages stacked per month; the total height is the sum of the averages, in days."),
      ]}
      filters={[
        t("Editar filtros: nível (Província, Distrito ou Unidade Sanitária), locais e período (por omissão, últimos 12 meses).", "Edit filters: level (Province, District or Health Facility), locations and period (by default, the last 12 months)."),
      ]}
      notes={[
        t("Sem limite de 90 dias.", "No 90-day limit."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
