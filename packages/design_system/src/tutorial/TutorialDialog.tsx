"use client";

import * as React from "react";
import { Clock } from "lucide-react";
import { Button } from "../components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "../components/ui/dialog";
import { dashboardName, getDashboard } from "../dashboards";
import { LOCALES, LOCALE_NAMES, type Locale } from "../i18n/locale";
import { useLocale, useT } from "../i18n/store";
import { tutorialPoster, tutorialSrc, type Tutorial } from "./tutorial";

const MUTED = "text-[#637381] dark:text-[#919EAB]";

/** The dashboard's tutorial video in a dialog, in the user's language (the other one a click away). */
export function TutorialDialog({
  tutorial,
  open,
  onOpenChange,
}: {
  tutorial: Tutorial;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const t = useT();
  const locale = useLocale();
  const [language, setLanguage] = React.useState<Locale>(locale);
  // Each time it opens, start in the dashboard's current language.
  React.useEffect(() => {
    if (open) setLanguage(locale);
  }, [open, locale]);

  const name = dashboardName(getDashboard(tutorial.dashboard), locale); // the title follows the interface, not the video

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto p-0 sm:max-w-5xl">
        <div className="px-6 pt-6 pb-5 pr-16">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#1C252E] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white uppercase dark:bg-white dark:text-[#1C252E]">
              {t("Vídeo tutorial", "Video tutorial")}
            </span>
            <span className={`inline-flex items-center gap-1 text-xs ${MUTED}`}>
              <Clock className="size-3.5" />
              {tutorial.duration}
            </span>
          </div>
          <DialogTitle className="mt-3 text-xl leading-snug font-bold sm:text-2xl">
            {t(`Como usar o portal de ${name}`, `How to use the ${name} portal`)}
          </DialogTitle>
          <DialogDescription className="mt-1.5 max-w-3xl leading-6">
            {t(
              "Da entrada às páginas, configurações, relatórios e filtros. Pode voltar a ver este vídeo a qualquer momento nas Configurações.",
              "From signing in to the pages, settings, reports and filters. You can watch this video again at any time in Settings.",
            )}
          </DialogDescription>
        </div>
        <div className="bg-black">
          <video
            key={language}
            className="aspect-video max-h-[calc(100dvh-17rem)] w-full object-contain"
            controls
            playsInline
            preload="metadata"
            poster={tutorialPoster(tutorial, language)}
            src={tutorialSrc(tutorial, language)}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
          <div className="flex items-center gap-2" role="radiogroup" aria-label={t("Idioma do vídeo", "Video language")}>
            <span className={`text-xs ${MUTED}`}>{t("Idioma do vídeo", "Video language")}</span>
            {LOCALES.map((value) => (
              <Button
                key={value}
                size="sm"
                variant={value === language ? "secondary" : "ghost"}
                role="radio"
                aria-checked={value === language}
                lang={value}
                onClick={() => setLanguage(value)}
              >
                {LOCALE_NAMES[value]}
              </Button>
            ))}
          </div>
          <DialogClose asChild>
            <Button size="sm">{t("Fechar", "Close")}</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
