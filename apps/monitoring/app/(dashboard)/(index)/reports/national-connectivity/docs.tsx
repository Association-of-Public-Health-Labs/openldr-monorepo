"use client";

import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";
import { OFFLINE_COLOR, ONLINE_COLOR } from "@/lib/monitoring/colors";
import { ENDPOINT } from "./constants";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "Parte do tempo em que os sites monitorizados do SIS-LAB (Disalab, DisaPoC e DisaLink) estiveram com e sem internet nos últimos 12 meses.",
        "Share of the time the monitored SIS-LAB sites (Disalab, DisaPoC and DisaLink) were with and without internet over the last 12 months.",
      )}
      legend={[
        { label: "Online", color: ONLINE_COLOR, description: t("Tempo com ligação.", "Time connected.") },
        { label: "Offline", color: OFFLINE_COLOR, description: t("Tempo sem ligação, segundo o TeamViewer.", "Time without a connection, according to TeamViewer.") },
      ]}
      reading={[
        t(
          "Contam-se como o DisaStatus conta: os laboratórios (Disalab) a qualquer hora, todos os dias; os sites DisaPoC e DisaLink só em horário laboral (08:00–16:00 UTC, de segunda a sexta, sem feriados nacionais).",
          "Counted as DisaStatus counts them: laboratories (Disalab) at any hour, every day; DisaPoC and DisaLink sites only during working hours (08:00–16:00 UTC, Monday to Friday, excluding national holidays).",
        ),
        t(
          "Percentagem offline = minutos offline de todos os sites ÷ minutos possíveis (24 h por dia para cada Disalab, o horário laboral para cada DisaPoC e DisaLink).",
          "Offline percentage = offline minutes of all sites ÷ possible minutes (24 h a day for each Disalab, working hours for each DisaPoC and DisaLink).",
        ),
        t(
          "A mesma regra dá a percentagem dos cartões do topo, por categoria. \"Offline agora\" nesses cartões é o último estado registado de cada site, não o período.",
          "The same rule gives the percentage in the cards at the top, by category. \"Offline now\" in those cards is each site's last recorded status, not the period.",
        ),
        t("Os valores são arredondados à unidade e limitados a 0–100%.", "Values are rounded to whole numbers and limited to 0–100%."),
      ]}
      options={[t("Exportar para Excel e Exportar imagem no menu do cartão.", "Export to Excel and Export image in the card menu.")]}
      endpoint={t(ENDPOINT)}
    />
  );
}
