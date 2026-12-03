import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Amostras rejeitadas nas unidades sanitárias, por província, distrito ou unidade sanitária, separadas pelo motivo da rejeição.",
        "Samples rejected at health facilities, by province, district or health facility, split by rejection reason.",
      )}
      legend={[
        { label: t("Registo Duplo", "Double Registration"), color: "#f54a00", description: t("Amostras rejeitadas por registo duplicado.", "Samples rejected because of a duplicate registration.") },
        { label: t("Falha do Equipamento", "Equipment Failure"), color: "#009689", description: t("Amostras rejeitadas por falha do equipamento.", "Samples rejected because of equipment failure.") },
        { label: t("Amostra Insuficiente", "Insufficient Specimen"), color: "#104e64", description: t("Amostras rejeitadas por quantidade insuficiente de amostra.", "Samples rejected because of an insufficient specimen volume.") },
        { label: t("Acidente Laboratorial", "Laboratory Accident"), color: "#ffba00", description: t("Amostras rejeitadas por acidente no laboratório.", "Samples rejected because of an accident in the laboratory.") },
        { label: t("Reagente em Falta", "Missing Reagent"), color: "#fd9a00", description: t("Amostras rejeitadas por falta de reagente.", "Samples rejected because of a missing reagent.") },
        { label: t("Outros", "Other"), color: "#00E396", description: t("Amostras rejeitadas por outros motivos.", "Samples rejected for other reasons.") },
        { label: t("Repetir Colheita", "Repeat Specimen Collection"), color: "#FEB019", description: t("Amostras rejeitadas porque é preciso repetir a colheita.", "Samples rejected because the collection must be repeated.") },
        { label: t("Amostra Não Rotulada", "Specimen Not Labelled"), color: "#FF4560", description: t("Amostras rejeitadas por falta de rótulo.", "Samples rejected because they were not labelled.") },
        { label: t("Amostra Não Recebida", "Specimen Not Received"), color: "#775DD0", description: t("Amostras rejeitadas por não terem sido recebidas.", "Samples rejected because they were not received.") },
        { label: t("Amostra Inadequada", "Specimen Unsuitable for Testing"), color: "#008FFB", description: t("Amostras rejeitadas por serem inadequadas para o teste.", "Samples rejected because they were unsuitable for testing.") },
        { label: t("Erro Técnico", "Technical Error"), color: "#2E294E", description: t("Amostras rejeitadas por erro técnico.", "Samples rejected because of a technical error.") },
      ]}
      reading={[
        t(
          "Cada barra é uma província, um distrito ou uma unidade sanitária, conforme o nível em que o relatório está.",
          "Each bar is a province, a district or a health facility, depending on the level the report is at.",
        ),
        t(
          "A barra é empilhada: cada cor é um motivo de rejeição e o total é o número de amostras rejeitadas nesse local.",
          "The bar is stacked: each colour is a rejection reason and the total is the number of samples rejected at that location.",
        ),
        t("O subtítulo mostra o período e o caminho seguido na navegação.", "The subtitle shows the period and the drill-down path followed."),
      ]}
      options={[
        t(
          "Separadores Ultra e XDR: mudam o tipo de teste GeneXpert (Ultra 6 Cores ou XDR 10 Cores).",
          "Ultra and XDR tabs: switch the GeneXpert test type (Ultra 6 Cores or XDR 10 Cores).",
        ),
        t(
          "Clicar numa barra desce um nível: Província → Distrito → Unidade Sanitária. Na unidade sanitária abre a lista de pacientes.",
          "Clicking a bar drills down one level: Province → District → Health facility. At the health facility it opens the patient list.",
        ),
        t(
          "Editar filtros: escolher o nível (Província, Distrito ou Unidade Sanitária), as unidades e o período.",
          "Edit filters: choose the level (Province, District or Health facility), the facilities and the period.",
        ),
        t(
          "O menu permite Exportar para Excel, Exportar imagem e Reiniciar o relatório.",
          "The menu offers Export to Excel, Export image and Reset report.",
        ),
      ]}
      endpoint="/tb/gx/facilities/rejected_samples_by_reason/"
      notes={[t("Por omissão mostra os últimos 12 meses, ao nível de província.", "By default it shows the last 12 months, at province level.")]}
    />
  );
}
