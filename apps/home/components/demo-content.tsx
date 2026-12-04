"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@repo/design_system/components/ui/button";
import { useT } from "@repo/design_system/i18n/store";
import { EMBLEM_URL } from "@repo/design_system/layout/shell-utils";
import { DemoPlayer } from "./demo-player";
import { LanguageToggle } from "./language-toggle";
import { ModeToggle } from "./mode-toggle";

// The video is served by this app (public/demo), in HD and a light 720p version. The captions are part of the image.
const MUTED = "text-[#637381] dark:text-[#919EAB]";

/** The /demo page's content, in the visitor's language. */
export function DemoContent() {
  const t = useT();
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
            <Button asChild variant="ghost">
              <Link href="/">
                <ArrowLeft />
                {t("Página inicial", "Home page")}
              </Link>
            </Button>
            <LanguageToggle />
            <ModeToggle />
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <h1 className="text-2xl font-bold sm:text-3xl">{t("Vídeo de demonstração", "Demo video")}</h1>
        <p className={`mt-2 max-w-3xl text-sm leading-6 ${MUTED}`}>
          {t(
            "Como encontrar os portais, entrar e explorar os relatórios: navegação, configurações, filtros e as opções de cada relatório, nos portais de Carga Viral, DPI e Tuberculose. Duração: 8 minutos.",
            "How to find the portals, sign in and explore the reports: navigation, settings, filters and the options of each report, in the Viral Load, EID and Tuberculosis portals. Length: 8 minutes.",
          )}
        </p>
        <div className="mt-6">
          <DemoPlayer />
        </div>
      </main>
    </div>
  );
}
