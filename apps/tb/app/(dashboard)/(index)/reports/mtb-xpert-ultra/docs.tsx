import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function MTBXpertUltraDocs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Resultado mensal dos testes Xpert MTB a nível nacional: quantas amostras tiveram MTB detectado, não detectado, inválido ou erro em cada mês.",
        "Monthly Xpert MTB test results nationwide: how many samples had MTB detected, not detected, invalid or an error each month.",
      )}
      legend={[
        { label: t("Resultado Positivo", "Positive result"), color: "#f54a00", description: t("Amostras com MTB detectado.", "Samples with MTB detected.") },
        { label: t("Resultado Negativo", "Negative result"), color: "#009689", description: t("Amostras com MTB não detectado.", "Samples with MTB not detected.") },
        { label: t("Inválido", "Invalid"), color: "#104e64", description: t("Amostras com resultado inválido.", "Samples with an invalid result.") },
        { label: t("Erros", "Errors"), color: "#ffba00", description: t("Testes que terminaram com erro.", "Tests that ended with an error.") },
      ]}
      reading={[
        t(
          "O eixo horizontal tem os meses do período; o ano aparece junto ao mês quando o período passa de 13 meses ou abrange mais de um ano.",
          "The horizontal axis shows the months of the period; the year appears next to the month when the period exceeds 13 months or spans more than one year.",
        ),
        t(
          "O eixo vertical é o número de casos. As barras são empilhadas: cada cor é um tipo de resultado e o total da barra é a soma dos quatro.",
          "The vertical axis is the number of cases. The bars are stacked: each colour is a result type and the bar total is the sum of the four.",
        ),
      ]}
      options={[
        t(
          "Separadores Ultra e XDR: alternam entre os testes Xpert MTB Ultra (6 Cores) e Xpert MTB XDR (10 Cores). O título muda com o separador.",
          "Ultra and XDR tabs: switch between Xpert MTB Ultra (6 Cores) and Xpert MTB XDR (10 Cores) tests. The title changes with the tab.",
        ),
        t("Menu, Editar período: escolhe as datas inicial e final.", "Menu, Edit period: choose the start and end dates."),
        t(
          "Menu: Exportar para Excel, Exportar imagem e Reiniciar o relatório (últimos 12 meses, separador Ultra).",
          "Menu: Export to Excel, Export image and Reset report (last 12 months, Ultra tab).",
        ),
      ]}
      endpoint="/tb/gx/summary/positivity_by_month/"
      notes={[t("Por defeito, mostra os últimos 12 meses.", "By default, it shows the last 12 months.")]}
    />
  );
}
