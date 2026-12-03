"use client";

import { useT } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t("Amostras registadas por local requisitante.", "Registered samples by requesting location.")}
      legend={[
        { label: t("Amostras Registadas", "Registered Samples"), color: "#ef5350", description: t("Amostras registadas no local.", "Samples registered at the location.") },
      ]}
      reading={[
        t("Uma barra por província, distrito ou unidade sanitária, conforme o nível; a altura é o número de amostras registadas.", "One bar per province, district or health facility, depending on the level; the height is the number of registered samples."),
      ]}
      filters={[
        t("Editar filtros: nível (Província, Distrito ou Unidade Sanitária), locais e período (por omissão, últimos 12 meses).", "Edit filters: level (Province, District or Health Facility), locations and period (by default, the last 12 months)."),
        t("Clique numa barra para descer de nível: província → distrito → unidade sanitária. Na unidade sanitária, os Administradores vêem a lista de pacientes.", "Click a bar to go down a level: province → district → health facility. At the health facility, Administrators see the patient list."),
      ]}
      notes={[
        t("Período pela data de registo.", "Period by registration date."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
