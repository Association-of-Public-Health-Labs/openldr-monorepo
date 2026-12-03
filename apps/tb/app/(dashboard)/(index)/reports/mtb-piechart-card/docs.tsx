import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function MTBPieChartDocs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Distribuição dos resultados dos testes Xpert MTB a nível nacional, em percentagem do total do período.",
        "Distribution of Xpert MTB test results nationwide, as a percentage of the period total.",
      )}
      legend={[
        { label: t("Resultados Positivos", "Positive results"), color: "#f54a00", description: t("Amostras com MTB detectado.", "Samples with MTB detected.") },
        { label: t("Resultados Negativos", "Negative results"), color: "#009689", description: t("Amostras com MTB não detectado.", "Samples with MTB not detected.") },
        { label: t("Inválidos", "Invalid"), color: "#104e64", description: t("Amostras com resultado inválido.", "Samples with an invalid result.") },
        { label: t("Erros", "Errors"), color: "#ffba00", description: t("Testes que terminaram com erro.", "Tests that ended with an error.") },
        {
          label: t("Não Preenchido", "Not filled in"),
          color: "#00E396",
          description: t("Amostras registadas mas sem análise: registadas menos analisadas.", "Samples registered but not analysed: registered minus analysed."),
        },
      ]}
      reading={[
        t(
          "Cada fatia é um tipo de resultado, somado em todos os meses do período. A percentagem na fatia é o seu peso no total mostrado.",
          "Each slice is a result type, summed over all months of the period. The percentage on the slice is its share of the total shown.",
        ),
        t("Os tipos de resultado sem casos não aparecem no gráfico.", "Result types with no cases are not shown in the chart."),
      ]}
      options={[
        t(
          "Separadores Ultra e XDR: alternam entre os testes Xpert MTB Ultra (6 Cores) e Xpert MTB XDR (10 Cores). O título muda com o separador.",
          "Ultra and XDR tabs: switch between Xpert MTB Ultra (6 Cores) and Xpert MTB XDR (10 Cores) tests. The title changes with the tab.",
        ),
        t("Menu, Editar período: escolhe as datas inicial e final.", "Menu, Edit period: choose the start and end dates."),
        t("Menu: Exportar para Excel, Exportar imagem e Reiniciar o relatório.", "Menu: Export to Excel, Export image and Reset report."),
      ]}
      endpoint="/tb/gx/summary/positivity_by_month/"
      notes={[t("Por defeito, mostra os últimos 12 meses.", "By default, it shows the last 12 months.")]}
    />
  );
}
