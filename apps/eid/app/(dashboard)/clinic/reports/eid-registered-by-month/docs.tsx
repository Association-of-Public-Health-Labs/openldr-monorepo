import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { labTypeLegend } from "@/lib/eid/legends";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t("Amostras registadas por mês, separadas em convencionais e PoC.", "Registered samples by month, split into conventional and PoC.")}
      legend={labTypeLegend(locale)}
      reading={[
        t("Data de referência: data de registo da amostra. Contam-se todas as amostras registadas, incluindo as rejeitadas.", "Reference date: sample registration date. All registered samples are counted, including rejected ones."),
        t("A separação usa apenas IsPoc: Convencional = IsPoc No; PoC = IsPoc Yes. As barras são agrupadas, não empilhadas.", "The split uses IsPoc only: Conventional = IsPoc No; PoC = IsPoc Yes. The bars are grouped, not stacked."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
