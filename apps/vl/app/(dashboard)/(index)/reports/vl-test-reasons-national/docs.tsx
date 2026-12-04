"use client";

import { useT } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { ENDPOINT } from "./actions";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Distribuição nacional das amostras testadas pelo motivo de requisição do teste.",
        "National distribution of the tested samples by the reason the test was requested.",
      )}
      legend={[
        { label: t("Motivo não especificado", "Reason not specified"), color: "#00b000", description: t("Amostras sem motivo indicado.", "Samples without a stated reason.") },
        { label: t("Rotina", "Routine"), color: "#fb8c00", description: t("Testes de rotina.", "Routine tests.") },
        { label: t("Falência Terapêutica", "Treatment Failure"), color: "#ef5350", description: t("Testes por falência terapêutica.", "Tests for treatment failure.") },
      ]}
      reading={[
        t(
          "Gráfico em anel: o total ao centro (o motivo sob o cursor ao passar por cima) e, na legenda, o número e a percentagem de cada motivo.",
          "Donut chart: the total in the centre (the reason under the cursor when hovering) and, in the legend, the number and percentage of each reason.",
        ),
        t(
          "Outros motivos (por exemplo, repetição após aleitamento) não aparecem, tal como no portal anterior.",
          "Other reasons (for example, repeat after breastfeeding) do not appear, as in the previous portal.",
        ),
      ]}
      filters={[
        t(
          "Editar período: intervalo de datas (por omissão, últimos 12 meses). O relatório é sempre nacional.",
          "Edit period: date range (by default, the last 12 months). The report is always national.",
        ),
      ]}
      notes={[
        t(
          "Os mesmos números de «Amostras Testadas por Motivo» na página Província/Distrito/US sem filtro de locais.",
          "The same figures as “Tested Samples by Reason” on the Province/District/HF page without a location filter.",
        ),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
