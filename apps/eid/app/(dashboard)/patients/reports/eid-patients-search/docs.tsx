import { CardDocs } from "@/components/card-docs";
import { useI18n } from "@repo/design_system/i18n/store";

export default function Docs() {
  const { t } = useI18n();
  return (
    <CardDocs
      overview={t(
        "Pesquisa de resultados de diagnóstico precoce infantil (EID) por paciente. Acesso exclusivo a Administradores.",
        "Search of early infant diagnosis (EID) results by patient. Administrators only.",
      )}
      reading={[
        t(
          "Por Nome: nome completo ou parte dele (contém, sem distinção de maiúsculas).",
          "By Name: full name or part of it (contains, case-insensitive).",
        ),
        t(
          "Por US: nome exacto da unidade sanitária requisitante; província, distrito e tipo de laboratório (Convencional ou PoC) são opcionais.",
          "By HF: exact name of the requesting health facility; province, district and laboratory type (Conventional or PoC) are optional.",
        ),
        t(
          "Por Resultado: Positivo, Negativo, Indeterminado, Rejeitada ou Pendente. Estas classes derivam do resultado final (FinalResult) da amostra: Rejeitada é uma amostra com código de rejeição; Pendente é uma amostra sem resultado final.",
          "By Result: Positive, Negative, Indeterminate, Rejected or Pending. These classes derive from the sample's final result (FinalResult): Rejected is a sample with a rejection code; Pending is a sample without a final result.",
        ),
        t(
          "Data de referência: Registo (por omissão) filtra pela data de registo da amostra; Análise filtra pela data de análise.",
          "Reference date: Registration (default) filters by the sample's registration date; Analysis filters by the analysis date.",
        ),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t("Resultados por página: 50, 100 ou 500.", "Results per page: 50, 100 or 500."),
        t("Reiniciar o relatório limpa a pesquisa e repõe o período.", "Reset the report clears the search and restores the period."),
      ]}
      endpoint="/patients/{by_name|by_facility|by_result_type}/"
      notes={[
        t(
          "Os contactos do cuidador e o PTV da mãe são dados confidenciais: ficam visíveis apenas para Administradores e não são registados em logs.",
          "The caregiver's contacts and the mother's PMTCT ID are confidential: they are visible to Administrators only and are never written to logs.",
        ),
        t(
          "A opção \"Exportar página para Excel\" inclui apenas a página actual, com o nome completo e os contactos.",
          "The \"Export page to Excel\" option includes only the current page, with the full name and the contacts.",
        ),
      ]}
    />
  );
}
