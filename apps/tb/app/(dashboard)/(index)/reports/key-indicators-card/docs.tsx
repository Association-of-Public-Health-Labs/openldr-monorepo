import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function KeyIndicatorsDocs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Tabela mensal com os principais indicadores das amostras testadas com Xpert MTB, a nível nacional.",
        "Monthly table with the key indicators of samples tested with Xpert MTB, nationwide.",
      )}
      reading={[
        t(
          "Cada linha é um indicador: Amostras Analisadas, Resultados Positivos, Resultados Negativos, Inválidos e Erros.",
          "Each row is an indicator: Analysed samples, Positive results, Negative results, Invalid and Errors.",
        ),
        t(
          "Cada coluna é um mês do período, com o ano. Quando há mais de 12 meses, os nomes dos meses aparecem abreviados.",
          "Each column is a month of the period, with the year. When there are more than 12 months, the month names are abbreviated.",
        ),
        t("Cada célula é o número de amostras desse indicador nesse mês.", "Each cell is the number of samples for that indicator in that month."),
      ]}
      options={[
        t(
          "Separadores Todos, Ultra e XDR: Todos junta os dois testes; Ultra mostra só o Xpert MTB Ultra (6 Cores) e XDR só o Xpert MTB XDR (10 Cores).",
          "All, Ultra and XDR tabs: All combines both tests; Ultra shows only Xpert MTB Ultra (6 Cores) and XDR only Xpert MTB XDR (10 Cores).",
        ),
        t("Menu, Editar período: escolhe as datas inicial e final.", "Menu, Edit period: choose the start and end dates."),
        t(
          "Menu: Exportar para Excel e Reiniciar o relatório (últimos 12 meses, separador Todos).",
          "Menu: Export to Excel and Reset report (last 12 months, All tab).",
        ),
      ]}
      endpoint="/tb/gx/summary/positivity_by_month/"
      notes={[t("Por defeito, mostra os últimos 12 meses.", "By default, it shows the last 12 months.")]}
    />
  );
}
