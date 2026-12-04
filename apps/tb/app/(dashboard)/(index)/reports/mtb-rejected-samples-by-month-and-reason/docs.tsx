import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function MTBRejectedSamplesByMonthAndReasonDocs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Amostras rejeitadas em cada mês, a nível nacional, repartidas pelo motivo de rejeição. A linha tracejada marca o limiar de referência.",
        "Rejected samples each month, nationwide, broken down by rejection reason. The dashed line marks the reference threshold.",
      )}
      legend={[
        { label: t("Amostra Insuficiente", "Insufficient specimen"), color: "#f54a00", description: t("Quantidade de amostra insuficiente para o teste.", "Not enough specimen for the test.") },
        { label: t("Amostra Não Recebida", "Specimen not received"), color: "#009689", description: t("Amostra não recebida no laboratório.", "Specimen not received at the laboratory.") },
        { label: t("Amostra Inadequada para Teste", "Specimen unsuitable for testing"), color: "#104e64", description: t("Amostra imprópria para o teste.", "Specimen not suitable for the test.") },
        { label: t("Falha de Equipamento", "Equipment failure"), color: "#ffba00", description: t("Rejeição por falha do equipamento.", "Rejected because of an equipment failure.") },
        { label: t("Amostra Não Etiquetada", "Specimen not labelled"), color: "#fd9a00", description: t("Amostra sem etiqueta de identificação.", "Specimen without an identification label.") },
        { label: t("Acidente no Laboratório", "Laboratory accident"), color: "#00E396", description: t("Rejeição por acidente no laboratório.", "Rejected because of a laboratory accident.") },
        { label: t("Reagente Ausente", "Missing reagent"), color: "#FEB019", description: t("Rejeição por falta de reagente.", "Rejected because of a missing reagent.") },
        { label: t("Duplicação de Registo", "Duplicate registration"), color: "#FF4560", description: t("Amostra registada em duplicado.", "Specimen registered twice.") },
        { label: t("Erro Técnico", "Technical error"), color: "#775DD0", description: t("Rejeição por erro técnico.", "Rejected because of a technical error.") },
        { label: t("Amostra Repetida", "Repeat specimen collection"), color: "#008FFB", description: t("Repetição da colheita da amostra.", "Specimen collection repeated.") },
        { label: t("Outro", "Other"), color: "#2E294E", description: t("Qualquer outro motivo.", "Any other reason.") },
      ]}
      reading={[
        t(
          "O eixo horizontal tem os meses do período; o ano aparece junto ao mês quando o período passa de 13 meses ou abrange mais de um ano.",
          "The horizontal axis shows the months of the period; the year appears next to the month when the period exceeds 13 months or spans more than one year.",
        ),
        t(
          "A barra é empilhada: cada cor é um motivo de rejeição e o total da barra é o número de amostras rejeitadas nesse mês.",
          "The bar is stacked: each colour is a rejection reason and the bar total is the number of samples rejected that month.",
        ),
        t(
          "A linha tracejada vermelha, \"Limiar (5%)\", está fixa no valor 5 do eixo vertical.",
          "The red dashed line, \"Threshold (5%)\", is fixed at the value 5 on the vertical axis.",
        ),
      ]}
      options={[
        t(
          "Separadores Ultra e XDR: alternam entre os testes Xpert MTB Ultra (6 Cores) e Xpert MTB XDR (10 Cores).",
          "Ultra and XDR tabs: switch between Xpert MTB Ultra (6 Cores) and Xpert MTB XDR (10 Cores) tests.",
        ),
        t("Menu, Editar período: escolhe as datas inicial e final.", "Menu, Edit period: choose the start and end dates."),
        t("Menu: Exportar para Excel, Exportar como Imagem e Reiniciar.", "Menu: Export to Excel, Export as image and Reset."),
      ]}
      endpoint="/tb/gx/laboratories/rejected_samples_by_reason_by_month/"
      notes={[t("Por defeito, mostra os últimos 12 meses.", "By default, it shows the last 12 months.")]}
    />
  );
}
