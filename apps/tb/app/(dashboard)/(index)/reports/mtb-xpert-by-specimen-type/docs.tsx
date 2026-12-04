import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function MTBXpertBySpecimenTypeDocs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Número de amostras testadas com Xpert MTB em cada mês, repartidas pelo tipo de amostra, a nível nacional.",
        "Number of samples tested with Xpert MTB each month, broken down by specimen type, nationwide.",
      )}
      legend={[
        { label: t("Expectoração", "Sputum"), color: "#f54a00", description: t("Amostras de expectoração.", "Sputum samples.") },
        { label: t("Fezes", "Stool"), color: "#009689", description: t("Amostras de fezes.", "Stool samples.") },
        { label: t("Urina", "Urine"), color: "#104e64", description: t("Amostras de urina.", "Urine samples.") },
        { label: t("Sangue", "Blood"), color: "#ffba00", description: t("Amostras de sangue.", "Blood samples.") },
        { label: t("Líquido Pleural", "Pleural fluid"), color: "#7B2D8E", description: t("Amostras de líquido pleural.", "Pleural fluid samples.") },
        { label: t("Outro", "Other"), color: "#7f7f7f", description: t("Outros tipos de amostra.", "Other specimen types.") },
      ]}
      reading={[
        t(
          "O eixo horizontal tem os meses do período; o ano aparece junto ao mês quando o período passa de 13 meses ou abrange mais de um ano.",
          "The horizontal axis shows the months of the period; the year appears next to the month when the period exceeds 13 months or spans more than one year.",
        ),
        t(
          "O eixo vertical é o número de casos. As barras são empilhadas: cada cor é um tipo de amostra e o valor é a soma de todas as faixas etárias.",
          "The vertical axis is the number of cases. The bars are stacked: each colour is a specimen type and the value is the sum of all age groups.",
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
      endpoint="/tb/gx/summary/sample_types_by_month/"
      notes={[t("Por defeito, mostra os últimos 12 meses.", "By default, it shows the last 12 months.")]}
    />
  );
}
