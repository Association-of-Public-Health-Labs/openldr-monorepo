"use client";

import { CardMessage } from "@repo/design_system/app/organisms/report/card-message";
import { useT } from "@repo/design_system/i18n/store";

export function ComingSoon() {
  const t = useT();
  return <CardMessage tone="empty" message={t("Histórico em breve.", "History coming soon.")} />;
}
