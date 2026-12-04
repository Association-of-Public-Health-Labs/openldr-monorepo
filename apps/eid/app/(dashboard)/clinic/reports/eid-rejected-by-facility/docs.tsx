import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { rejectionLegend } from "@/lib/eid/legends";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t("Amostras rejeitadas por província, por motivo de rejeição, com descida até à unidade sanitária.", "Rejected samples by province, by rejection reason, with drill-down to the health facility.")}
      legend={rejectionLegend("default", "province", locale)}
      reading={[
        t("Data de referência: data de análise. Conta apenas amostras convencionais (IsPoc = No) com código de rejeição preenchido.", "Reference date: analysis date. Counts only conventional samples (IsPoc = No) with a rejection code filled in."),
        t("Cada barra empilha os nove motivos. O Total do ficheiro Excel conta todas as amostras com código de rejeição e pode ser superior à soma dos motivos (R10).", "Each bar stacks the nine reasons. The Total in the Excel file counts every sample with a rejection code and can exceed the sum of the reasons (R10)."),
        t("Regra deste cartão (R20): REJOL e PRTLA contam como Outros. Os valores diferem dos cartões de rejeição do Sumário e do Laboratório, que usam a data de registo e outras regras.", "Rule of this card (R20): REJOL and PRTLA count as Other. The values differ from the Summary and Laboratory rejection cards, which use the registration date and other rules."),
        t("Clique numa barra para descer: província → distrito → unidade sanitária. No último nível, a lista de pacientes rejeitados está disponível apenas para Administradores.", "Click a bar to drill down: province → district → health facility. At the last level, the list of rejected patients is available to Administrators only."),
        t("O subtítulo mostra o caminho percorrido (por exemplo, Gaza → Chókwè).", "The subtitle shows the path taken (for example, Gaza → Chókwè)."),
        t("As amostras sem província, distrito ou unidade sanitária registados não são contadas em nenhum nível.", "Samples with no recorded province, district or health facility are not counted at any level."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t("Reiniciar o relatório volta ao nível das províncias.", "Reset the report returns to the province level."),
      ]}
      notes={[t("Este cartão não tem filtro de tipo de laboratório: só entram amostras convencionais.", "This card has no laboratory type filter: only conventional samples are included.")]}
      endpoint={ENDPOINT}
    />
  );
}
