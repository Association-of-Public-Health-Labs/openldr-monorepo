"use client";

import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { tatDocsLegend } from "@/lib/vl/series";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t("Tempo médio de cada etapa do circuito da amostra, por mês de análise.", "Average time of each stage of the sample circuit, by month of analysis.")}
      legend={tatDocsLegend(locale)}
      reading={[
        t("Quatro etapas empilhadas por mês; a altura total é a soma das médias, em dias.", "Four stages stacked per month; the total height is the sum of the averages, in days."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (by default, the last 12 months)."),
        t("Seleccionar laboratórios: grupos de laboratórios (sem selecção, ver nota).", "Select laboratories: laboratory groups (with no selection, see note)."),
      ]}
      notes={[
        t("Sem limite de 90 dias.", "No 90-day limit."),
        t("Sem selecção de laboratórios: convencionais (códigos P*).", "With no laboratory selection: conventional (P* codes)."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
