import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function MTBMapDocs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Mapa de Moçambique com a positividade dos testes Xpert MTB por província e, dentro de cada província, por distrito. Num distrito, a lista das suas unidades sanitárias.",
        "Map of Mozambique with Xpert MTB test positivity by province and, within each province, by district. In a district, the list of its health facilities.",
      )}
      legend={[
        { label: "Ultra", color: "#e10d09", description: t("Cor das províncias no separador Ultra.", "Colour of the provinces on the Ultra tab.") },
        { label: "XDR", color: "#fd9a00", description: t("Cor das províncias no separador XDR.", "Colour of the provinces on the XDR tab.") },
      ]}
      reading={[
        t(
          "A positividade de uma província é o número de amostras com MTB detectado a dividir pelo número de amostras testadas.",
          "A province's positivity is the number of samples with MTB detected divided by the number of samples tested.",
        ),
        t(
          "Quanto mais forte a cor, maior a positividade. A legenda vai de 0% (cor clara) a 100% (cor forte).",
          "The stronger the colour, the higher the positivity. The legend goes from 0% (light colour) to 100% (strong colour).",
        ),
        t(
          "Na tabela de um distrito, cada linha é uma unidade sanitária requisitante: amostras testadas, positivas, negativas, inválidas, erros e a positividade (com a mesma fórmula do mapa). A última linha soma o distrito.",
          "In a district's table, each row is a requesting health facility: tested, positive, negative, invalid and error samples, and the positivity (with the same formula as the map). The last row is the district total.",
        ),
      ]}
      options={[
        t(
          "Separadores Ultra e XDR: alternam entre os testes Xpert MTB Ultra (6 Cores) e Xpert MTB XDR (10 Cores).",
          "Ultra and XDR tabs: switch between Xpert MTB Ultra (6 Cores) and Xpert MTB XDR (10 Cores) tests.",
        ),
        t(
          "Clique numa província para ver os seus distritos, coloridos da mesma forma.",
          "Click a province to see its districts, coloured the same way.",
        ),
        t(
          "Clique num distrito para ver a tabela das suas unidades sanitárias. Ordene clicando no título de uma coluna (por defeito, maior positividade primeiro) e procure uma unidade pelo nome.",
          "Click a district to see the table of its health facilities. Sort by clicking a column title (by default, highest positivity first) and search for a facility by name.",
        ),
        t(
          "No topo, o botão de voltar e os nomes do caminho (Moçambique • Província • Distrito) levam ao nível anterior.",
          "At the top, the back button and the path names (Mozambique • Province • District) take you to the previous level.",
        ),
        t("Menu, Editar período: escolhe as datas inicial e final.", "Menu, Edit period: choose the start and end dates."),
        t(
          "Menu: Exportar para Excel (o nível que está a ver, incluindo a tabela de unidades sanitárias), Exportar imagem e Reiniciar o relatório.",
          "Menu: Export to Excel (the level you are viewing, including the health facility table), Export image and Reset report.",
        ),
      ]}
      endpoint="/tb/gx/facilities/tested_samples/"
      notes={[
        t("Por defeito, mostra os últimos 12 meses.", "By default, it shows the last 12 months."),
        t(
          "A tabela de unidades sanitárias usa o mesmo endpoint, com o distrito e a sua província como filtros.",
          "The health facility table uses the same endpoint, with the district and its province as filters.",
        ),
      ]}
    />
  );
}
