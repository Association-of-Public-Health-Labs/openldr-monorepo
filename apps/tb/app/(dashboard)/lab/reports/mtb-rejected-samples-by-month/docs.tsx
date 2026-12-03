"use client";

import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function MTBRejectedSamplesByMonthDocs() {
  const t = useT();
  return (
    <CardDocs
      overview={t("Evolução mensal do número de amostras rejeitadas nos laboratórios com testes Xpert MTB. Serve para acompanhar as rejeições ao longo do tempo.", "Monthly trend of the number of samples rejected at laboratories with Xpert MTB tests. Use it to follow rejections over time.")}
      legend={[
        {
          label: t("Amostras Rejeitadas", "Rejected Samples"),
          color: "#f54a00",
          description: t("Total de amostras rejeitadas no mês.", "Total samples rejected in the month."),
        },
      ]}
      reading={[
        t("O eixo horizontal tem os meses do período; o ano aparece junto ao mês quando o período passa de 13 meses ou abrange mais de um ano.", "The horizontal axis shows the months of the period; the year appears next to the month when the period exceeds 13 months or spans more than one year."),
        t("A altura de cada barra é o número de amostras rejeitadas nesse mês.", "The height of each bar is the number of samples rejected in that month."),
      ]}
      options={[
        t("Separadores Ultra e XDR: alternam entre os testes Xpert MTB Ultra (6 Cores) e Xpert MTB XDR (10 Cores).", "Ultra and XDR tabs: switch between the Xpert MTB Ultra (6-colour) and Xpert MTB XDR (10-colour) tests."),
        t("Menu, Editar filtros: escolhe a província e o distrito do laboratório e o período.", "Menu, Edit filters: choose the laboratory's province and district and the period."),
        t("Menu: Exportar para Excel, Exportar imagem e Reiniciar o relatório.", "Menu: Export to Excel, Export image and Reset the report."),
      ]}
      endpoint="/tb/gx/laboratories/rejected_samples_by_month/"
      notes={[t("Por defeito, mostra os últimos 12 meses.", "By default, shows the last 12 months.")]}
    />
  );
}
