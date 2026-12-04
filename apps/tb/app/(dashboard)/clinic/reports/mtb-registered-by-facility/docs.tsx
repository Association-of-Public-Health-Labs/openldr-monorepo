import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Número de amostras registadas nas unidades sanitárias, por província, distrito ou unidade sanitária, no período escolhido.",
        "Number of samples registered at health facilities, by province, district or health facility, in the chosen period.",
      )}
      legend={[
        {
          label: t("Amostras Registadas", "Registered Samples"),
          color: "#f54a00",
          description: t(
            "Total de amostras registadas em cada província, distrito ou unidade sanitária.",
            "Total samples registered in each province, district or health facility.",
          ),
        },
      ]}
      reading={[
        t(
          "Cada barra é uma província, um distrito ou uma unidade sanitária, conforme o nível em que o relatório está.",
          "Each bar is a province, a district or a health facility, depending on the level the report is at.",
        ),
        t("A altura da barra é o total de amostras registadas nesse local.", "The bar height is the total samples registered at that location."),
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
      endpoint="/tb/gx/facilities/registered_samples/"
      notes={[t("Por omissão mostra os últimos 12 meses, ao nível de província.", "By default it shows the last 12 months, at province level.")]}
    />
  );
}
