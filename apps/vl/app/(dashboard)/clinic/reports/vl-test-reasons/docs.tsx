"use client";

import { useT } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t("Distribuição das amostras testadas pelos três motivos de teste do portal anterior.", "Distribution of the tested samples by the three test reasons of the previous portal.")}
      legend={[
        { label: t("Motivo não especificado", "Reason not specified"), color: "#00b000", description: t("Amostras sem motivo indicado.", "Samples without a stated reason.") },
        { label: t("Rotina", "Routine"), color: "#fb8c00", description: t("Testes de rotina.", "Routine tests.") },
        { label: t("Falência Terapêutica", "Treatment Failure"), color: "#ef5350", description: t("Testes por falência terapêutica.", "Tests for treatment failure.") },
      ]}
      reading={[
        t("Gráfico em anel com Motivo não especificado, Rotina e Falência Terapêutica: o total ao centro (o motivo sob o cursor ao passar por cima) e, na legenda, o número e a percentagem de cada motivo.", "Donut chart with Reason not specified, Routine and Treatment Failure: the total in the centre (the reason under the cursor when hovering) and, in the legend, the number and percentage of each reason."),
        t("Outros motivos (por exemplo, repetição após aleitamento) não aparecem, tal como no portal anterior.", "Other reasons (for example, repeat after breastfeeding) do not appear, as in the previous portal."),
      ]}
      filters={[
        t("Editar filtros: nível (Província, Distrito ou Unidade Sanitária), locais e período (por omissão, últimos 12 meses).", "Edit filters: level (Province, District or Health Facility), locations and period (by default, the last 12 months)."),
      ]}
      notes={[
        t("Os totais somam todos os locais da selecção.", "The totals add up every location in the selection."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
