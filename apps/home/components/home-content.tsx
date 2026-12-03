"use client";

import { useMemo } from "react";
import Image from "next/image";
import { ArrowDown, BarChart3, Database, KeyRound, PlayCircle, Workflow, type LucideIcon } from "lucide-react";
import type { Localized } from "@repo/design_system/i18n/locale";
import { Button } from "@repo/design_system/components/ui/button";
import type { DashboardInfo } from "@repo/design_system/dashboards";
import { useI18n } from "@repo/design_system/i18n/store";
import { EMBLEM_URL } from "@repo/design_system/layout/shell-utils";
import { buildCatalog, buildTools } from "../lib/catalog";
import { DashboardCard } from "./dashboard-card";
import { DemoDialog } from "./demo-dialog";
import { LanguageToggle } from "./language-toggle";
import { ModeToggle } from "./mode-toggle";
import { ToolCard } from "./tool-card";

const STEPS: { icon: LucideIcon; title: Localized; text: Localized }[] = [
  {
    icon: Database,
    title: { pt: "Recolha", en: "Collection" },
    text: {
      pt: "Os sistemas de informação laboratorial (LIMS) enviam os resultados das amostras para o repositório central.",
      en: "Laboratory information systems (LIMS) send sample results to the central repository.",
    },
  },
  {
    icon: Workflow,
    title: { pt: "Integração", en: "Integration" },
    text: {
      pt: "O OpenLDR normaliza os dados e liga-os ao dicionário nacional de laboratórios e unidades sanitárias.",
      en: "OpenLDR standardises the data and links it to the national dictionary of laboratories and health facilities.",
    },
  },
  {
    icon: BarChart3,
    title: { pt: "Análise", en: "Analysis" },
    text: {
      pt: "Os portais apresentam os indicadores por província, distrito, laboratório e unidade sanitária.",
      en: "The portals present the indicators by province, district, laboratory and health facility.",
    },
  },
];

const MUTED = "text-[#637381] dark:text-[#919EAB]";

/** The home page's content, in the visitor's language. */
export function HomeContent({ dashboards, demoVideoUrl }: { dashboards: DashboardInfo[]; demoVideoUrl?: string }) {
  const { locale, t } = useI18n();
  const catalog = useMemo(() => buildCatalog(dashboards, locale), [dashboards, locale]);
  const tools = useMemo(() => buildTools(dashboards, locale), [dashboards, locale]);
  const live = catalog.filter((e) => e.available);

  return (
    <div className="min-h-screen bg-[#f4f4f4] text-[#1C252E] dark:bg-[#141a21] dark:text-white">
      <header className="sticky top-0 z-20 border-b border-[rgba(145,158,171,0.16)] bg-white/80 backdrop-blur-md dark:bg-[#141a21]/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
          <img src={EMBLEM_URL} alt="" className="size-9 object-contain" />
          <div className="leading-tight">
            <p className="text-sm font-bold">OpenLDR</p>
            <p className={`text-xs ${MUTED}`}>{t("Ministério da Saúde", "Ministry of Health")}</p>
          </div>
          <nav className="ml-auto flex items-center gap-1">
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <a href="#portais">{t("Portais", "Portals")}</a>
            </Button>
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <a href="#como-funciona">{t("Como funciona", "How it works")}</a>
            </Button>
            <LanguageToggle />
            <ModeToggle />
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#919EAB] uppercase">
              {t("República de Moçambique · Ministério da Saúde", "Republic of Mozambique · Ministry of Health")}
            </p>
            <h1 className="mt-4 text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl xl:text-[2.75rem]">
              {t(
                "Portais de Análise de Dados do Sistema Nacional de Informação Laboratorial",
                "Data Analysis Portals of the National Laboratory Information System",
              )}
            </h1>
            <p className={`mt-5 max-w-xl text-base leading-7 ${MUTED}`}>
              {t(
                "O OpenLDR, Repositório de Dados Laboratoriais, reúne os resultados dos laboratórios do país num só lugar e apresenta-os em portais de análise por programa de saúde.",
                "OpenLDR, the Open Laboratory Data Repository, brings the results of the country's laboratories together in one place and presents them in analysis portals by health programme.",
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#portais">
                  {t("Explorar os portais", "Explore the portals")}
                  <ArrowDown />
                </a>
              </Button>
              {demoVideoUrl ? (
                <DemoDialog pageUrl={demoVideoUrl} />
              ) : (
                <Button size="lg" variant="outline" disabled>
                  <PlayCircle />
                  {t("Vídeo de demonstração (em breve)", "Demo video (coming soon)")}
                </Button>
              )}
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              <div>
                <dt className={`text-xs ${MUTED}`}>{t("Portais disponíveis", "Available portals")}</dt>
                <dd className="text-2xl font-bold">{live.length}</dd>
              </div>
              <div>
                <dt className={`text-xs ${MUTED}`}>{t("Programas", "Programmes")}</dt>
                <dd className="text-2xl font-bold">{t("HIV · Tuberculose", "HIV · Tuberculosis")}</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image src="/hero.jpg" alt="" fill priority sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 left-4 flex max-w-[280px] items-start gap-3 rounded-2xl bg-white p-4 shadow-[0_12px_24px_-4px_rgba(145,158,171,0.24)] sm:-left-6 dark:bg-[#1d232a] dark:shadow-none dark:ring-1 dark:ring-[rgba(145,158,171,0.16)]">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#1C252E] text-white dark:bg-white dark:text-[#1C252E]">
                <KeyRound className="size-5" />
              </span>
              <div>
                <p className="text-sm font-bold">{t("Um só acesso", "Single sign-on")}</p>
                <p className={`text-xs leading-5 ${MUTED}`}>{t("Entre uma vez e navegue entre todos os portais.", "Sign in once and move between all the portals.")}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="portais" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold">{t("Portais", "Portals")}</h2>
          <p className={`mt-2 max-w-2xl text-sm leading-6 ${MUTED}`}>
            {t(
              "Escolha um portal para analisar os dados do seu programa. O acesso aos portais requer uma conta OpenLDR.",
              "Choose a portal to analyse your programme's data. Access to the portals requires an OpenLDR account.",
            )}
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {catalog.map((entry) => (
              <DashboardCard key={entry.id} entry={entry} />
            ))}
          </div>

          <h3 className="mt-12 text-xs font-bold tracking-wide text-[#919EAB] uppercase">{t("Monitoria e administração", "Monitoring and administration")}</h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {tools.map((tool) => (
              <li key={tool.id}>
                <ToolCard tool={tool} />
              </li>
            ))}
          </ul>
        </section>

        <section id="como-funciona" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold">{t("Como funciona", "How it works")}</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title.pt} className="rounded-2xl border border-dashed border-[rgba(145,158,171,0.32)] p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[rgba(145,158,171,0.12)]">
                    <step.icon className="size-5" />
                  </span>
                  <span className={`text-xs font-bold ${MUTED}`}>0{i + 1}</span>
                </div>
                <h3 className="mt-4 font-bold">{t(step.title)}</h3>
                <p className={`mt-1 text-sm leading-6 ${MUTED}`}>{t(step.text)}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="border-t border-[rgba(145,158,171,0.16)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
          <div className="flex items-start gap-3">
            <img src={EMBLEM_URL} alt="" className="size-10 object-contain" />
            <div className="text-sm leading-6">
              <p className="font-bold">{t("OpenLDR · Repositório de Dados Laboratoriais", "OpenLDR · Laboratory Data Repository")}</p>
              <p className={MUTED}>{t("Ministério da Saúde · República de Moçambique", "Ministry of Health · Republic of Mozambique")}</p>
            </div>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {live.map((e) => (
              <li key={e.id}>
                <a href={e.href} className={`hover:underline ${MUTED}`}>
                  {e.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className={`pb-8 text-center text-xs ${MUTED}`}>© {new Date().getFullYear()} OpenLDR</p>
      </footer>
    </div>
  );
}
