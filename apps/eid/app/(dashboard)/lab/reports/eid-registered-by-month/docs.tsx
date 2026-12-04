import { CardDocs } from "@/components/card-docs";
import { labTypeLegend } from "@/lib/eid/legends";
import { useI18n } from "@repo/design_system/i18n/store";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t(
        "Amostras registadas por mês, separadas em convencionais e PoC.",
        "Registered samples by month, split into conventional and PoC.",
      )}
      legend={labTypeLegend(locale)}
      reading={[
        t(
          "Contam-se todas as amostras registadas no mês, incluindo as rejeitadas; a separação usa apenas IsPoc.",
          "All samples registered in the month are counted, including rejected ones; the split uses IsPoc only.",
        ),
        t(
          "✱ O filtro de laboratórios aplica-se ao laboratório que recebeu a amostra (ReceivingFacilityCode), não ao laboratório que a analisou.",
          "✱ The laboratory filter applies to the laboratory that received the sample (ReceivingFacilityCode), not the laboratory that analysed it.",
        ),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t(
          "Seleccionar laboratórios: laboratórios convencionais e locais PoC (estes com o sufixo (PoC)); filtra pelo laboratório receptor.",
          "Select laboratories: conventional laboratories and PoC sites (the latter with the suffix (PoC)); filters by the receiving laboratory.",
        ),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
