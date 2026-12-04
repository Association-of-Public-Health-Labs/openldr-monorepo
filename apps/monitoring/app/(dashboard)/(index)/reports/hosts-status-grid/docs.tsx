"use client";

import { CardDocs } from "@repo/design_system/app/molecules/docs/CardDocs";
import { useT } from "@repo/design_system/i18n/store";
import { OFFLINE_COLOR, ONLINE_COLOR } from "@/lib/monitoring/colors";

export default function Docs() {
  const t = useT();
  return (
    <CardDocs
      overview={t(
        "O último estado registado de cada site monitorizado (online ou offline), por categoria.",
        "The last recorded status of each monitored site (online or offline), by category.",
      )}
      legend={[
        { label: "Online", color: ONLINE_COLOR, description: t("O TeamViewer vê o computador do site ligado.", "TeamViewer sees the site's computer connected.") },
        {
          label: "Offline",
          color: OFFLINE_COLOR,
          description: t(
            "O computador do site não está ligado à internet (ou está desligado).",
            "The site's computer is not connected to the internet (or is switched off).",
          ),
        },
      ]}
      reading={[
        t("A barra no topo mostra que parte da categoria está offline agora.", "The bar at the top shows what share of the category is offline now."),
        t(
          "Os sites estão em dois grupos, Offline agora e Online, cada um por ordem alfabética.",
          "Sites are in two groups, Offline now and Online, each in alphabetical order.",
        ),
        t(
          "Cada cartão mostra o nome, o código, a província e o distrito; no rodapé, o estado e há quanto tempo foi verificado.",
          "Each card shows the name, code, province and district; at the bottom, the status and how long ago it was checked.",
        ),
        t(
          "O estado é o da última verificação do DisaStatus, lido sem cache; a tabela actualiza-se sozinha a cada minuto enquanto a página está aberta.",
          "The status is that of DisaStatus's last check, read without cache; the table refreshes itself every minute while the page is open.",
        ),
        t("Muitos sites desligam os computadores fora do horário laboral.", "Many sites switch their computers off outside working hours."),
      ]}
      options={[
        t(
          "Disalab / DisaPoC / DisaLink / Todos: escolhe a categoria (por omissão, Disalab).",
          "Disalab / DisaPoC / DisaLink / All: choose the category (Disalab by default).",
        ),
        t(
          "Mostram-se 20 sites; Ver todos mostra a lista completa da categoria.",
          "20 sites are shown; Show all shows the category's full list.",
        ),
        t("Clique num site para abrir a página Estado desse site.", "Click a site to open that site's Status page."),
        t(
          "Exportar para Excel exporta todos os sites da categoria seleccionada.",
          "Export to Excel exports all sites of the selected category.",
        ),
      ]}
      endpoint="/teamviewer/sites (DisaStatus), via /api/sites"
    />
  );
}
