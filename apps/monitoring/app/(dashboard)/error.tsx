"use client";

import { Button } from "@repo/design_system/components/ui/button";
import { useT } from "@repo/design_system/i18n/store";

export default function DashboardError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useT();
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="text-sm">{t("Ocorreu um erro ao mostrar esta página.", "An error occurred while showing this page.")}</p>
      <Button onClick={reset}>{t("Tentar novamente", "Try again")}</Button>
    </div>
  );
}
