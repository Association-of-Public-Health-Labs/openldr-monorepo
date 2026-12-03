"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import { TransportView } from "@repo/design_system/app/organisms/report/transport/transport-view";
import { UNRELEASED_PAGES } from "@/lib/vl/nav";
import { ReportsButton, ReportsDrawer } from "@repo/design_system/app/organisms/report/transport/reports-drawer";
import { useLocale } from "@repo/design_system/i18n/store";
import { ENDPOINTS, IDS, reportsLabels, TREND_COLOR, transportLabels } from "./constants";
import Docs from "./docs";

export default function TransportPage() {
  // Still being built: not in production builds (the sidebar hides it there too).
  if (process.env.NODE_ENV === "production" && UNRELEASED_PAGES.includes("/transport")) notFound();

  const [reportsOpen, setReportsOpen] = useState(false);
  const locale = useLocale();
  const reports = reportsLabels(locale);

  return (
    <TransportView
      labels={transportLabels(locale)}
      ids={IDS}
      docs={<Docs />}
      endpoints={ENDPOINTS}
      trendColor={TREND_COLOR}
      headerExtra={
        <>
          <ReportsButton onClick={() => setReportsOpen(true)} labels={reports} />
          {/* A portal: nothing of it sits in the header row. */}
          <ReportsDrawer open={reportsOpen} onOpenChange={setReportsOpen} endpoint="/api/reports/cv" labels={reports} />
        </>
      }
    />
  );
}
