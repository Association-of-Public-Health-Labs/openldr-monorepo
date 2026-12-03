import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Sensibilidade a um medicamento anti-tuberculose escolhido, por província, distrito ou unidade sanitária, nas amostras testadas.",
        "Susceptibility to a chosen anti-TB drug, by province, district or health facility, in the tested samples.",
      )}
      legend={[
        { label: t("Resistente", "Resistant"), color: "#f54a00", description: t("Resistência ao medicamento detectada.", "Drug resistance detected.") },
        { label: t("Sensível", "Susceptible"), color: "#009689", description: t("Resistência ao medicamento não detectada.", "Drug resistance not detected.") },
        { label: t("Indeterminado", "Indeterminate"), color: "#104e64", description: t("Resistência ao medicamento indeterminada.", "Drug resistance indeterminate.") },
      ]}
      reading={[
        t(
          "Cada barra é uma província, um distrito ou uma unidade sanitária, conforme o nível em que o relatório está.",
          "Each bar is a province, a district or a health facility, depending on the level the report is at.",
        ),
        t("A barra é empilhada: cada cor é um resultado para o medicamento escolhido.", "The bar is stacked: each colour is a result for the chosen drug."),
        t("O subtítulo mostra o período e o caminho seguido na navegação.", "The subtitle shows the period and the drill-down path followed."),
      ]}
      options={[
        t(
          "Seletor de medicamento, por baixo do gráfico: Rifampicina (por omissão), Isoniazida, Fluoroquinolona, Kanamicina, Amicacina, Capreomicina ou Etionamida.",
          "Drug selector, below the chart: Rifampicin (default), Isoniazid, Fluoroquinolone, Kanamycin, Amikacin, Capreomycin or Ethionamide.",
        ),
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
      endpoint="/tb/gx/facilities/tested_samples_disaggregated_by_drug_type/"
      notes={[t("Por omissão mostra os últimos 12 meses, ao nível de província.", "By default it shows the last 12 months, at province level.")]}
    />
  );
}
