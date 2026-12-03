"use client";

import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function MTBRejectedSamplesByLabAndReasonDocs() {
  const t = useT();
  return (
    <CardDocs
      overview={t("Amostras rejeitadas nos laboratórios com testes Xpert MTB, por província, distrito e laboratório, repartidas pelo motivo de rejeição.", "Samples rejected at laboratories with Xpert MTB tests, by province, district and laboratory, broken down by rejection reason.")}
      legend={[
        { label: t("Amostra Insuficiente", "Insufficient Sample"), color: "#f54a00", description: t("Quantidade de amostra insuficiente para o teste.", "Insufficient sample quantity for the test.") },
        { label: t("Amostra Não Recebida", "Sample Not Received"), color: "#009689", description: t("Amostra não recebida no laboratório.", "Sample not received at the laboratory.") },
        { label: t("Amostra Inadequada para Teste", "Sample Unsuitable for Testing"), color: "#104e64", description: t("Amostra imprópria para o teste.", "Sample unsuitable for the test.") },
        { label: t("Falha de Equipamento", "Equipment Failure"), color: "#ffba00", description: t("Rejeição por falha do equipamento.", "Rejected due to equipment failure.") },
        { label: t("Amostra Não Etiquetada", "Sample Not Labelled"), color: "#fd9a00", description: t("Amostra sem etiqueta de identificação.", "Sample without an identification label.") },
        { label: t("Acidente no Laboratório", "Laboratory Accident"), color: "#00E396", description: t("Rejeição por acidente no laboratório.", "Rejected due to a laboratory accident.") },
        { label: t("Reagente Ausente", "Missing Reagent"), color: "#FEB019", description: t("Rejeição por falta de reagente.", "Rejected due to missing reagent.") },
        { label: t("Duplicação de Registo", "Double Registration"), color: "#FF4560", description: t("Amostra registada em duplicado.", "Sample registered twice.") },
        { label: t("Erro Técnico", "Technical Error"), color: "#775DD0", description: t("Rejeição por erro técnico.", "Rejected due to a technical error.") },
        { label: t("Amostra Repetida", "Repeat Sample Collection"), color: "#008FFB", description: t("Repetição da colheita da amostra.", "Sample collection repeated.") },
        { label: t("Outro", "Other"), color: "#2E294E", description: t("Qualquer outro motivo.", "Any other reason.") },
      ]}
      reading={[
        t("Cada barra é uma província, um distrito ou um laboratório, conforme o nível em que se está.", "Each bar is a province, a district or a laboratory, depending on the current level."),
        t("A barra é empilhada: cada cor é um motivo de rejeição e o total da barra é o número de amostras rejeitadas nesse local.", "The bar is stacked: each colour is a rejection reason and the bar total is the number of samples rejected at that location."),
      ]}
      options={[
        t("Separadores Ultra e XDR: alternam entre os testes Xpert MTB Ultra (6 Cores) e Xpert MTB XDR (10 Cores).", "Ultra and XDR tabs: switch between the Xpert MTB Ultra (6-colour) and Xpert MTB XDR (10-colour) tests."),
        t("Clique numa barra para descer um nível: Província, Distrito, Laboratório e, no último, a lista de dados dos pacientes desse laboratório.", "Click a bar to drill down one level: Province, District, Laboratory and, at the last level, the patient data list for that laboratory."),
        t("Menu, Editar filtros: escolhe a província e o distrito do laboratório e o período.", "Menu, Edit filters: choose the laboratory's province and district and the period."),
        t("Menu: Exportar para Excel e Reiniciar o relatório.", "Menu: Export to Excel and Reset the report."),
      ]}
      endpoint="/tb/gx/laboratories/rejected_samples_by_reason/"
      notes={[t("Por defeito, mostra os últimos 12 meses, por província.", "By default, shows the last 12 months, by province.")]}
    />
  );
}
