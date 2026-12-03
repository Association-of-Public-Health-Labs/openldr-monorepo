"use client";

import { useT } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t("Amostras rejeitadas por mês de registo, para os locais seleccionados.", "Rejected samples by month of registration, for the selected locations.")}
      legend={[
        { label: t("Amostras Rejeitadas", "Rejected Samples"), color: "#ef5350", description: t("Amostras com código de rejeição.", "Samples with a rejection code.") },
      ]}
      reading={[
        t("Uma barra por mês.", "One bar per month."),
      ]}
      filters={[
        t("Editar filtros: nível (Província, Distrito ou Unidade Sanitária), locais e período (por omissão, últimos 12 meses).", "Edit filters: level (Province, District or Health Facility), locations and period (by default, the last 12 months)."),
      ]}
      notes={[
        t("Período pela data de registo, ambos os dias incluídos.", "Period by registration date, both days included."),
        t("Rejeitada = código de rejeição LIMS ou HIVVL.", "Rejected = LIMS or HIVVL rejection code."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
