import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { genderLegend } from "@/lib/eid/legends";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t("Amostras testadas por sexo e resultado, por província, com descida até à unidade sanitária.", "Tested samples by sex and result, by province, with drill-down to the health facility.")}
      legend={genderLegend(locale)}
      reading={[
        t("Data de referência: data de análise. As amostras rejeitadas não são excluídas.", "Reference date: analysis date. Rejected samples are not excluded."),
        t("Cada coluna tem duas pilhas: Masculino e Feminino, cada uma com Positivos e Negativos.", "Each column has two stacks, Male and Female, each with Positive and Negative."),
        t("Todos não envia filtro de tipo; Convencional e PoC filtram por IsPoc. O título indica a categoria seleccionada.", "All sends no type filter; Conventional and PoC filter by IsPoc. The title shows the selected category."),
        t("Clique numa barra para descer: província → distrito → unidade sanitária. A lista de pacientes (Administradores) respeita o separador seleccionado e mantém-se ao mudar de separador.", "Click a bar to drill down: province → district → health facility. The patient list (Administrators) follows the selected tab and stays open when the tab changes."),
        t("As amostras sem província, distrito ou unidade sanitária registados não são contadas em nenhum nível.", "Samples with no recorded province, district or health facility are not counted at any level."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t("Reiniciar o relatório volta a Todos e ao nível das províncias.", "Reset the report returns to All and to the province level."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
