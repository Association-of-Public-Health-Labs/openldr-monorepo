import { CardDocs } from "@/components/card-docs";
import { rejectionLegend } from "@/lib/eid/legends";
import { useI18n } from "@repo/design_system/i18n/store";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t(
        "Número de amostras de diagnóstico precoce infantil (EID) rejeitadas em cada laboratório receptor, por motivo de rejeição.",
        "Number of early infant diagnosis (EID) samples rejected at each receiving laboratory, by rejection reason.",
      )}
      legend={rejectionLegend("default", "lab", locale)}
      reading={[
        t(
          "Cada barra empilha os nove motivos de rejeição do laboratório receptor.",
          "Each bar stacks the nine rejection reasons of the receiving laboratory.",
        ),
        t(
          "O Total do ficheiro Excel (por laboratório) conta todas as amostras rejeitadas e pode ser superior à soma dos motivos: uma amostra rejeitada só com descrição (sem código) conta no Total mas em nenhum motivo (R10).",
          "The Excel file's Total (per laboratory) counts all rejected samples and can exceed the sum of the reasons: a sample rejected with a description only (no code) counts in the Total but in no reason (R10).",
        ),
        t("Este cartão não tem descida de nível.", "This card has no drill-down."),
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
