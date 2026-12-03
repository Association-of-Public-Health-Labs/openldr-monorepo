"use client";

import { useCallback, useMemo, useState } from "react";
import { InteractiveSvgMap } from "@repo/design_system/app/atoms/maps/InteractiveSvgMap";
import { PROVINCE_MAPS } from "@repo/design_system/app/atoms/maps/province-maps";
import { DrillBreadcrumb } from "@repo/design_system/app/molecules/maps/DrillBreadcrumb";
import { MapHint } from "@repo/design_system/app/molecules/maps/MapHint";
import { BarValue, SortableTable, type SortableColumn } from "@repo/design_system/app/molecules/tables/SortableTable";
import { formatNumber } from "@repo/design_system/lib/format-number";
import { ReportCard } from "@repo/design_system/app/organisms/report/report-card";
import { useReport } from "@repo/design_system/hooks/report/use-report";
import { lastYear, type DateRange } from "@repo/design_system/lib/report/dates";
import { useI18n } from "@repo/design_system/i18n/store";
import { formatPeriod, formatRange } from "@/lib/vl/i18n";
import { formatRate, suppressionBand, suppressionRate } from "@/lib/vl/suppression";
import type { SuppressionByProvince, TestedByFacility } from "@/lib/vl/types";
import { PROVINCE_LABELS } from "@repo/design_system/lib/report/districts";
import { CARD_ID, LABELS, MAP_COLOR, TITLE } from "./constants";
import { fetchData, rowFor, sumFacilities, toDistrictColors, toExcel, toFacilityExcel, toProvinceColors } from "./actions";
import { SuppressionLegend } from "./suppression-legend";
import Docs from "./docs";

// Laid out as the Minimals chart tooltip: grey title bar, then label: value rows.
function Tooltip({ name, row }: { name: string; row: SuppressionByProvince | undefined }) {
  const { t } = useI18n();
  const rate = suppressionRate(row);
  const suppression = t("Supressão viral", "Viral suppression");
  const rows: [string, string | number][] = row
    ? [
        [suppression, formatRate(rate)],
        [t("Amostras testadas", "Tested samples"), formatNumber(row.total)],
        [t("Rotina", "Routine"), formatNumber(row.routine)],
        [t("Falência terapêutica", "Treatment failure"), formatNumber(row.treatment_failure)],
      ]
    : [[suppression, t("sem dados", "no data")]];
  return (
    <div className="pb-1 text-xs leading-[18px]">
      <div className="minimals-popover-title">{name}</div>
      {rows.map(([label, value], i) => (
        <div key={label} className="flex items-center gap-2 px-3 py-1">
          {i === 0 && <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: suppressionBand(rate).color }} />}
          <span>{label}:</span>
          <span className="font-semibold">{value}</span>
        </div>
      ))}
    </div>
  );
}

// Suppression as a share (0–1) for the bar, from the samples with a result.
const shareOf = (r: { suppressed: number; not_suppressed: number }) => (suppressionRate(r) ?? 0) / 100;

export default function VlSuppressionMap() {
  const { locale, t } = useI18n();
  const [range, setRange] = useState<DateRange>(() => lastYear());
  const [province, setProvince] = useState<string | null>(null);
  const [district, setDistrict] = useState<string | null>(null);
  // The province and district are dependencies: changing the dates reloads the level being viewed.
  const r = useReport((token) => fetchData(range, province, district, token), [range, province, district]);
  // While another level loads, the previous level's rows are still in `r.data`; never draw them here.
  const rows = useMemo(() => (r.data?.province === province ? r.data.rows : []), [r.data, province]);
  const facilities = useMemo(
    () => (district && r.data?.province === province && r.data.district === district ? r.data.facilities : []),
    [r.data, province, district],
  );
  const ProvinceMap = province ? PROVINCE_MAPS[province] : undefined;

  // Stable props for the province map: it re-injects its SVG whenever one changes, which would
  // swallow clicks while hovering (see the province map components).
  const districtColors = useMemo(() => (province ? toDistrictColors(province, rows) : null), [province, rows]);
  const popover = useCallback((name: string) => <Tooltip name={name} row={rowFor(rows, name)} />, [rows]);
  const openDistrict = useCallback((name: string) => setDistrict(name), []);

  const goHome = () => {
    setProvince(null);
    setDistrict(null);
  };

  const columns = useMemo<SortableColumn<TestedByFacility>[]>(() => {
    const total = sumFacilities(facilities);
    return [
      {
        key: "facility",
        header: t("Unidade sanitária", "Health facility"),
        cell: (row) => row.requesting_facility,
        sortValue: (row) => row.requesting_facility,
        footer: t(LABELS.FACILITY_TOTAL),
        className: "min-w-[130px]",
      },
      {
        key: "total",
        header: t("Testadas", "Tested"),
        align: "right",
        cell: (row) => formatNumber(row.total || 0),
        sortValue: (row) => row.total || 0,
        footer: formatNumber(total.total),
      },
      {
        key: "suppressed",
        header: "<1000 cp/ml",
        align: "right",
        cell: (row) => formatNumber(row.suppressed || 0),
        sortValue: (row) => row.suppressed || 0,
        footer: formatNumber(total.suppressed),
      },
      {
        key: "rate",
        header: t("Supressão", "Suppression"),
        align: "right",
        cell: (row) => <BarValue value={shareOf(row)} color={MAP_COLOR} />,
        sortValue: shareOf,
        footer: <BarValue value={shareOf(total)} color={MAP_COLOR} />,
      },
    ];
  }, [facilities, t]);

  const provinceLabel = province ? PROVINCE_LABELS[province] ?? province : "";

  return (
    <ReportCard
      title={t(TITLE)}
      subtitle={formatPeriod(range, locale)}
      exportSubtitle={district ? `${formatRange(range, locale)} | ${provinceLabel} - ${district}` : formatRange(range, locale)}
      cardId={CARD_ID}
      reportType="national"
      loading={r.loading}
      error={r.error}
      // The map means something without rows (everything "Sem dados").
      empty={false}
      onRetry={r.retry}
      onSubmit={(dates: [string, string]) => setRange({ start: dates[0], end: dates[1] })}
      onRestart={() => {
        setRange(lastYear());
        goHome();
      }}
      excel={() => (district ? toFacilityExcel(facilities, locale) : toExcel(rows, locale))}
      documentation={<Docs />}
      footer={district ? undefined : <SuppressionLegend />}
    >
      <div className="flex flex-col gap-2">
        {/* Where the user is, and what a click does; both above the map, never over it. */}
        <div className="flex min-h-9 flex-col justify-center gap-1 px-1">
          {province ? (
            <DrillBreadcrumb
              items={[
                { label: t(LABELS.HOME), onSelect: goHome },
                { label: provinceLabel, onSelect: district ? () => setDistrict(null) : undefined },
                ...(district ? [{ label: district }] : []),
              ]}
            />
          ) : (
            <MapHint>{t(LABELS.PROVINCE_HINT)}</MapHint>
          )}
          {province && !district && <MapHint>{t(LABELS.DISTRICT_HINT)}</MapHint>}
        </div>

        {district ? (
          <SortableTable
            id={`${CARD_ID}-facilities`}
            className="min-h-[400px]"
            label={`${t(LABELS.FACILITY_TABLE)}: ${district}`}
            columns={columns}
            rows={facilities}
            rowKey={(row) => row.requesting_facility}
            defaultSort={{ key: "total", direction: "desc" }}
            search={{ placeholder: t(LABELS.FACILITY_SEARCH), text: (row) => row.requesting_facility }}
            loading={r.loading}
            emptyMessage={t(LABELS.FACILITY_EMPTY)}
            error={r.error ? { message: r.error, onRetry: r.retry } : null}
            maxHeight={400}
          />
        ) : (
          // Labels stay dark in dark mode: they sit on the light band colours. On the national map the
          // last one, "MC", sits beside its circle on the card, so it keeps the theme colour.
          <div
            className={`flex min-h-[420px] w-full items-center justify-center ${
              province ? "[&_text]:fill-[#1C252E]!" : "[&_text.st1:not(:last-of-type)]:fill-[#1C252E]!"
            }`}
          >
            {province && ProvinceMap && districtColors ? (
              <ProvinceMap
                key={province}
                {...districtColors}
                height="400px"
                showPopover
                legend={t("Supressão", "Suppression")}
                onDistrictClick={openDistrict}
                getPopoverContent={popover}
              />
            ) : (
              <InteractiveSvgMap
                height="400px"
                useShortName
                {...toProvinceColors(rows)}
                showPopover
                clickHint={t("Clique para ver os distritos", "Click to see the districts")}
                onClick={(value: { key: string }) => setProvince(value.key)}
                getPopoverContent={popover}
              />
            )}
          </div>
        )}
      </div>
    </ReportCard>
  );
}
