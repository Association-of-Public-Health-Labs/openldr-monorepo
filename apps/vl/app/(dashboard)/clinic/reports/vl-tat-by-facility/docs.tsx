"use client";

import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { tatDocsLegend } from "@/lib/vl/series";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t("Tempo médio de cada etapa do circuito da amostra, por local requisitante.", "Average time of each stage of the sample circuit, by requesting location.")}
      legend={tatDocsLegend(locale)}
      reading={[
        t("Quatro etapas empilhadas por local; a altura total é a soma das médias, em dias.", "Four stages stacked per location; the total height is the sum of the averages, in days."),
      ]}
      filters={[
        t("Editar filtros: nível (Província, Distrito ou Unidade Sanitária), locais e período (por omissão, últimos 12 meses).", "Edit filters: level (Province, District or Health Facility), locations and period (by default, the last 12 months)."),
        t("Clique numa barra para descer de nível: província → distrito → unidade sanitária. Na unidade sanitária, os Administradores vêem a lista de pacientes.", "Click a bar to go down a level: province → district → health facility. At the health facility, Administrators see the patient list."),
      ]}
      notes={[
        t("Sem limite de 90 dias.", "No 90-day limit."),
        t("A lista de pacientes mostra as amostras com resultado, pela data de análise.", "The patient list shows the samples with a result, by analysis date."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
