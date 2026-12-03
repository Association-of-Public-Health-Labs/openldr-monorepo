import { CardDocs } from "@/components/card-docs";
import { rejectionLegend } from "@/lib/eid/legends";
import { useI18n } from "@repo/design_system/i18n/store";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t(
        "Número de amostras de diagnóstico precoce infantil (EID) rejeitadas em cada mês, por motivo de rejeição.",
        "Number of early infant diagnosis (EID) samples rejected each month, by rejection reason.",
      )}
      legend={rejectionLegend("default", "summary", locale)}
      reading={[
        t("Cada barra empilha os nove motivos de rejeição do mês.", "Each bar stacks the month's nine rejection reasons."),
        t(
          "O Total do ficheiro Excel conta todas as amostras rejeitadas e pode ser superior à soma dos motivos: uma amostra rejeitada só com descrição (sem código) conta no Total mas em nenhum motivo.",
          "The Total in the Excel file counts all rejected samples and can exceed the sum of the reasons: a sample rejected with a description only (no code) counts in the Total but in no reason.",
        ),
        t("Os meses são os da data de registo da amostra.", "The months are those of the sample's registration date."),
      ]}
      filters={[
        t(
          "Editar período: intervalo de datas, aplicado à data de registo (por omissão, últimos 12 meses).",
          "Edit period: date range, applied to the registration date (default: last 12 months).",
        ),
      ]}
      notes={[t("Só entram amostras convencionais (não PoC).", "Only conventional (non-PoC) samples are included.")]}
      endpoint={ENDPOINT}
    />
  );
}
