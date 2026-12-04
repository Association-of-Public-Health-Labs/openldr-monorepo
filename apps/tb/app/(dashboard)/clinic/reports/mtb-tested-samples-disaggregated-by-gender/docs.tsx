import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Amostras testadas por sexo e resistência à rifampicina, por província, distrito ou unidade sanitária.",
        "Tested samples by sex and rifampicin resistance, by province, district or health facility.",
      )}
      legend={[
        {
          label: t("Masculino - Resistente", "Male - Resistant"),
          color: "#00695c",
          description: t("Homens com resistência à rifampicina detectada.", "Males with rifampicin resistance detected."),
        },
        {
          label: t("Masculino - Sensível", "Male - Susceptible"),
          color: "#4db6ac",
          description: t("Homens com resistência à rifampicina não detectada.", "Males with rifampicin resistance not detected."),
        },
        {
          label: t("Feminino - Resistente", "Female - Resistant"),
          color: "#d63900",
          description: t("Mulheres com resistência à rifampicina detectada.", "Females with rifampicin resistance detected."),
        },
        {
          label: t("Feminino - Sensível", "Female - Susceptible"),
          color: "#ff7a47",
          description: t("Mulheres com resistência à rifampicina não detectada.", "Females with rifampicin resistance not detected."),
        },
      ]}
      reading={[
        t(
          "Cada local tem duas colunas empilhadas lado a lado: uma para o sexo masculino (tons de verde) e outra para o feminino (tons de laranja).",
          "Each location has two stacked columns side by side: one for males (shades of green) and one for females (shades of orange).",
        ),
        t(
          "Em cada coluna, o tom escuro é o resistente e o tom claro é o sensível.",
          "In each column, the dark shade is resistant and the light shade is susceptible.",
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
      endpoint="/tb/gx/facilities/tested_samples_disaggregated_by_gender/"
      notes={[t("Por omissão mostra os últimos 12 meses, ao nível de província.", "By default it shows the last 12 months, at province level.")]}
    />
  );
}
