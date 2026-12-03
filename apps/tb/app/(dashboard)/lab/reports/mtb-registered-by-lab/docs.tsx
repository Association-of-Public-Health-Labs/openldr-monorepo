"use client";

import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function MTBRegisteredByLabDocs() {
  const t = useT();
  return (
    <CardDocs
      overview={t("Número de amostras registadas nos laboratórios com testes Xpert MTB, por província, distrito e laboratório. Serve para comparar o volume de registo entre locais.", "Number of samples registered at laboratories with Xpert MTB tests, by province, district and laboratory. Use it to compare registration volume across locations.")}
      legend={[
        {
          label: t("Amostras Registadas", "Registered Samples"),
          color: "#f54a00",
          description: t("Total de amostras registadas no período.", "Total samples registered in the period."),
        },
      ]}
      reading={[
        t("Cada barra é uma província, um distrito ou um laboratório, conforme o nível em que se está.", "Each bar is a province, a district or a laboratory, depending on the current level."),
        t("A altura da barra é o número de amostras registadas nesse local, no período escolhido.", "The bar height is the number of samples registered at that location in the chosen period."),
      ]}
      options={[
        t("Separadores Ultra e XDR: alternam entre os testes Xpert MTB Ultra (6 Cores) e Xpert MTB XDR (10 Cores).", "Ultra and XDR tabs: switch between the Xpert MTB Ultra (6-colour) and Xpert MTB XDR (10-colour) tests."),
        t("Clique numa barra para descer um nível: Província, Distrito, Laboratório e, no último, a lista de dados dos pacientes desse laboratório.", "Click a bar to drill down one level: Province, District, Laboratory and, at the last level, the patient data list for that laboratory."),
        t("Menu, Editar filtros: escolhe a província e o distrito do laboratório e o período.", "Menu, Edit filters: choose the laboratory's province and district and the period."),
        t("Menu: Exportar para Excel, Exportar imagem e Reiniciar o relatório.", "Menu: Export to Excel, Export image and Reset the report."),
      ]}
      endpoint="/tb/gx/laboratories/registered_samples/"
      notes={[t("Por defeito, mostra os últimos 12 meses, por província.", "By default, shows the last 12 months, by province.")]}
    />
  );
}
