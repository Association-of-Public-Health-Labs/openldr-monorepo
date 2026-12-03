"use client";

import { useT } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Pesquisa de resultados de carga viral por paciente. Acesso exclusivo a Administradores.",
        "Search of viral load results by patient. Administrators only.",
      )}
      reading={[
        t("Por Nome: nome e/ou apelido (contém, sem distinção de maiúsculas).", "By Name: first name and/or surname (contains, case-insensitive)."),
        t(
          "Por US: nome exacto da unidade sanitária requisitante; província e distrito são opcionais.",
          "By Facility: exact name of the requesting health facility; province and district are optional.",
        ),
        t("Por Resultado: CV < 1000 ou CV > 1000, pela data de análise.", "By Result: VL < 1000 or VL > 1000, by analysis date."),
        t("Por Motivo: motivo do teste, pela data de registo.", "By Reason: reason for the test, by registration date."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (by default, the last 12 months)."),
        t("Resultados por página: 50, 100 ou 500.", "Results per page: 50, 100 or 500."),
        t("Reiniciar o relatório limpa a pesquisa e repõe o período.", "Reset report clears the search and restores the period."),
      ]}
      endpoint="/patients/{by_name|by_facility|by_result_type|by_test_reason}/"
      notes={[
        t(
          "A opção \"Exportar página para Excel\" inclui apenas a página actual.",
          "The \"Export page to Excel\" option includes only the current page.",
        ),
      ]}
    />
  );
}
