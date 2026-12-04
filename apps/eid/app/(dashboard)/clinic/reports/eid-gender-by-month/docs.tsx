import { useI18n } from "@repo/design_system/i18n/store";
import { CardDocs } from "@/components/card-docs";
import { genderLegend } from "@/lib/eid/legends";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const { locale, t } = useI18n();
  return (
    <CardDocs
      overview={t("Amostras testadas por sexo e resultado, por mês.", "Tested samples by sex and result, by month.")}
      legend={genderLegend(locale)}
      reading={[
        t("Data de referência: data de análise. As amostras rejeitadas não são excluídas.", "Reference date: analysis date. Rejected samples are not excluded."),
        t("Cada coluna tem duas pilhas: Masculino e Feminino, cada uma com Positivos e Negativos.", "Each column has two stacks, Male and Female, each with Positive and Negative."),
        t("Todos não envia filtro de tipo; Convencional e PoC filtram por IsPoc. O título indica a categoria seleccionada.", "All sends no type filter; Conventional and PoC filter by IsPoc. The title shows the selected category."),
        t("Este cartão não tem descida de nível.", "This card has no drill-down."),
      ]}
      filters={[
        t("Editar período: intervalo de datas (por omissão, últimos 12 meses).", "Edit period: date range (default: last 12 months)."),
        t("Reiniciar o relatório volta a Todos.", "Reset the report returns to All."),
      ]}
      endpoint={ENDPOINT}
    />
  );
}
