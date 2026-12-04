"use client";

import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";
import { CONNECTIVITY_COLOR, NO_DATA_COLOR } from "@/lib/monitoring/colors";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Conectividade (% do tempo com internet) dos sites monitorizados de cada província nos últimos 12 meses; ao clicar numa província, a dos seus distritos.",
        "Connectivity (% of time with internet) of the monitored sites in each province over the last 12 months; clicking a province shows its districts.",
      )}
      legend={[
        {
          label: t("Conectividade", "Connectivity"),
          color: CONNECTIVITY_COLOR,
          description: t(
            "Quanto mais escura a cor, maior a conectividade (escala absoluta, de 0% a 100%).",
            "The darker the colour, the higher the connectivity (absolute scale, from 0% to 100%).",
          ),
        },
        {
          label: t("Sem sites", "No sites"),
          color: NO_DATA_COLOR,
          description: t("Nenhum site monitorizado na província ou no distrito.", "No monitored site in the province or district."),
        },
      ]}
      reading={[
        t(
          "Conectividade = 100% − minutos offline ÷ minutos possíveis dos sites da região: 24 h por dia para cada Disalab, horário laboral (08:00–16:00 UTC, segunda a sexta, sem feriados) para cada DisaPoC e DisaLink, como o DisaStatus conta o tempo offline.",
          "Connectivity = 100% − offline minutes ÷ possible minutes of the region's sites: 24 h a day for each Disalab, working hours (08:00–16:00 UTC, Monday to Friday, excluding holidays) for each DisaPoC and DisaLink, as DisaStatus counts offline time.",
        ),
        t("O cursor mostra a conectividade e o número de sites da região.", "The cursor shows the region's connectivity and number of sites."),
        t(
          "Grafias diferentes do DisaStatus são juntadas na mesma região (por exemplo \"Maputo-Cidade\" em Maputo Cidade, \"Kampfumo\" em KaMpfumu). Sites sem província não aparecem no mapa, mas contam nos totais nacionais.",
          "Different DisaStatus spellings are merged into the same region (for example \"Maputo-Cidade\" into Maputo Cidade, \"Kampfumo\" into KaMpfumu). Sites without a province do not appear on the map, but count in the national totals.",
        ),
      ]}
      options={[
        t(
          "Clique numa província para ver os seus distritos; o caminho no topo (Moçambique • Província) volta ao mapa nacional.",
          "Click a province to see its districts; the path at the top (Mozambique • Province) goes back to the national map.",
        ),
        t(
          "Reiniciar o relatório volta ao mapa nacional. A exportação Excel exporta o nível visível.",
          "Resetting the report goes back to the national map. The Excel export exports the visible level.",
        ),
      ]}
      endpoint={t(
        "/teamviewer/offline-grouped-statistics/interval-dates-province e interval-dates-district (DisaStatus), via /api/provinces e /api/districts",
        "/teamviewer/offline-grouped-statistics/interval-dates-province and interval-dates-district (DisaStatus), via /api/provinces and /api/districts",
      )}
    />
  );
}
