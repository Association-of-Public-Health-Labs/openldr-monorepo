"use client";

import { useT } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t("Amostras rejeitadas por local requisitante.", "Rejected samples by requesting location.")}
      legend={[
        { label: t("Amostras Rejeitadas", "Rejected Samples"), color: "#ef5350", description: t("Amostras com código de rejeição.", "Samples with a rejection code.") },
      ]}
      reading={[
        t("Uma barra por província, distrito ou unidade sanitária, conforme o nível.", "One bar per province, district or health facility, depending on the level."),
      ]}
      filters={[
        t("Editar filtros: nível (Província, Distrito ou Unidade Sanitária), locais e período (por omissão, últimos 12 meses).", "Edit filters: level (Province, District or Health Facility), locations and period (by default, the last 12 months)."),
        t("Clique numa barra para descer de nível: província → distrito → unidade sanitária. Na unidade sanitária, os Administradores vêem a lista de pacientes.", "Click a bar to go down a level: province → district → health facility. At the health facility, Administrators see the patient list."),
      ]}
      notes={[
        t("Período pela data de registo, ambos os dias incluídos.", "Period by registration date, both days included."),
        t("Rejeitada = código de rejeição LIMS ou HIVVL (o sistema anterior exigia os dois).", "Rejected = LIMS or HIVVL rejection code (the previous system required both)."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
