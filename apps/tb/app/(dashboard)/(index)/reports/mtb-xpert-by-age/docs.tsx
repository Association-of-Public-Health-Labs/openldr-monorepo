import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function MTBXpertByAgeDocs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Resultado dos testes Xpert MTB por faixa etária do paciente, a nível nacional. Serve para ver em que idades há mais resultados positivos.",
        "Xpert MTB test results by patient age group, nationwide. Use it to see which ages have the most positive results.",
      )}
      legend={[
        { label: t("Resultados Positivos", "Positive results"), color: "#f54a00", description: t("Amostras com MTB detectado.", "Samples with MTB detected.") },
        { label: t("Resultados Negativos", "Negative results"), color: "#009689", description: t("Amostras com MTB não detectado.", "Samples with MTB not detected.") },
        { label: t("Erros", "Errors"), color: "#104e64", description: t("Testes que terminaram com erro.", "Tests that ended with an error.") },
        { label: t("Inválido", "Invalid"), color: "#ffba00", description: t("Amostras com resultado inválido.", "Samples with an invalid result.") },
      ]}
      reading={[
        t(
          "O eixo horizontal tem as faixas etárias, de 5 em 5 anos: 0-4, 5-9, até 60-64, e 65+.",
          "The horizontal axis shows age groups in 5-year bands: 0-4, 5-9, up to 60-64, and 65+.",
        ),
        t(
          "O eixo vertical é o número de casos. As barras são empilhadas: cada cor é um tipo de resultado.",
          "The vertical axis is the number of cases. The bars are stacked: each colour is a result type.",
        ),
      ]}
      options={[
        t(
          "Separadores Ultra e XDR: alternam entre os testes Xpert MTB Ultra (6 Cores) e Xpert MTB XDR (10 Cores).",
          "Ultra and XDR tabs: switch between Xpert MTB Ultra (6 Cores) and Xpert MTB XDR (10 Cores) tests.",
        ),
        t("Menu, Editar período: escolhe as datas inicial e final.", "Menu, Edit period: choose the start and end dates."),
        t("Menu: Exportar para Excel, Exportar imagem e Reiniciar o relatório.", "Menu: Export to Excel, Export image and Reset report."),
      ]}
      endpoint="/tb/gx/summary/positivity_by_lab_by_age/"
      notes={[t("Por defeito, mostra os últimos 12 meses.", "By default, it shows the last 12 months.")]}
    />
  );
}
