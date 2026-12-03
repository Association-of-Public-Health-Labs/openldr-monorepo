import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { rejectionLegend } from "@/lib/eid/legends";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t("Amostras rejeitadas por mês, por motivo de rejeição.", "Rejected samples by month, by rejection reason.")}
      legend={rejectionLegend("facility", "summary", locale)}
      reading={[
        t("Data de referência: data de análise. Conta apenas amostras convencionais (IsPoc = No) com código de rejeição preenchido.", "Reference date: analysis date. Counts only conventional samples (IsPoc = No) with a rejection code filled in."),
        t("Variante «unidade sanitária» (R20): REJOL conta como Repetir Teste e PRTLA como Problemas Técnicos. No cartão por província ambos contam como Outros.", "\"Health facility\" variant (R20): REJOL counts as Repeat Test and PRTLA as Technical Problems. On the by-province card both count as Other."),
        t("Os valores diferem dos cartões de rejeição do Sumário e do Laboratório, que usam a data de registo e outras regras.", "The values differ from the Summary and Laboratory rejection cards, which use the registration date and other rules."),
        t("O Total do ficheiro Excel pode ser superior à soma dos motivos (R10).", "The Total in the Excel file can exceed the sum of the reasons (R10)."),
        t("Este cartão não tem descida de nível nem filtro de tipo de laboratório.", "This card has no drill-down and no laboratory type filter."),
      ]}
      filters={[t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months).")]}
      endpoint={ENDPOINT}
    />
  );
}
