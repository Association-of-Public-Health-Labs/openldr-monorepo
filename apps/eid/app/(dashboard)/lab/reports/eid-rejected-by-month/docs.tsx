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
      legend={rejectionLegend("default", "lab", locale)}
      reading={[
        t("Cada barra empilha os nove motivos de rejeição do mês.", "Each bar stacks the month's nine rejection reasons."),
        t(
          "O Total do ficheiro Excel conta todas as amostras rejeitadas e pode ser superior à soma dos motivos: uma amostra rejeitada só com descrição (sem código) conta no Total mas em nenhum motivo (R10).",
          "The Excel file's Total counts all rejected samples and can exceed the sum of the reasons: a sample rejected with a description only (no code) counts in the Total but in no reason (R10).",
        ),
        t("Os meses são os da data de registo da amostra.", "Months are those of the sample's registration date."),
        t(
          "✱2 O filtro de laboratórios aplica-se ao laboratório que recebeu a amostra (ReceivingFacilityCode), não ao que a analisou.",
          "✱2 The laboratory filter applies to the laboratory that received the sample (ReceivingFacilityCode), not the one that analysed it.",
        ),
      ]}
      filters={[
        t(
          "Editar período: intervalo de datas, aplicado à data de registo (por omissão, últimos 12 meses).",
          "Edit period: date range, applied to the registration date (default: last 12 months).",
        ),
        t(
          "Seleccionar laboratórios: laboratórios convencionais; filtra pelo laboratório receptor.",
          "Select laboratories: conventional laboratories; filters by the receiving laboratory.",
        ),
      ]}
      notes={[t("Só entram amostras convencionais (IsPoc = No).", "Only conventional samples (IsPoc = No) are included.")]}
      endpoint={ENDPOINT}
    />
  );
}
