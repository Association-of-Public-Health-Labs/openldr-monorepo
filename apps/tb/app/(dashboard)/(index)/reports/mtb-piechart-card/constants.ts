import { getLastTwelveMonths } from "./actions";
import type { Localized } from "@repo/design_system/i18n/locale";
import chartTheme from "@repo/design_system/themes/charts";
import { LAST_12_MONTHS, MENU_LABELS } from "../i18n";

// API Configuration
export const API_CONFIG = {
    BASE_URL: `${process.env.NEXT_PUBLIC_OPENLDR_API}/tb/gx/summary/positivity_by_month/`,
    TIMEOUT: 60000,
} as const;

// Default Values
export const DEFAULTS = {
    TIME_INTERVAL: getLastTwelveMonths(),
    ACTIVE_TAB: "ultra" as const,
    REPORT_NAME: { pt: "Relatório de Resultados", en: "Results Report" },
} as const;

// Chart Configuration
export const CHART_CONFIG = {
    HEIGHT: 360,
    CHART_ID: "summary_positivity_pie_chart",
    COLORS: {
        ULTRA: {
            DETECTED: chartTheme.theme1[0],        // MTB detectado - Orange
            NOT_DETECTED: chartTheme.theme1[1],    // MTB não detectado - Teal
            INVALID: chartTheme.theme1[2],         // Inválidos - Dark blue
            ERRORS: chartTheme.theme1[3],          // Erros - Yellow
            NOT_ANALYSED: chartTheme.theme1[5],    // Não analisados - Orange variant
        },
        XDR: {
            DETECTED: chartTheme.theme1[0],        // MTB detectado - Orange
            NOT_DETECTED: chartTheme.theme1[1],    // MTB não detectado - Teal
            INVALID: chartTheme.theme1[2],         // Inválidos - Dark blue
            ERRORS: chartTheme.theme1[3],          // Erros - Yellow
            NOT_ANALYSED: chartTheme.theme1[5],    // Não analisados - Orange variant
        }
    },
    LABELS: {
        DETECTED: { pt: "Resultados Positivos", en: "Positive results" },
        NOT_DETECTED: { pt: "Resultados Negativos", en: "Negative results" },
        INVALID: { pt: "Inválidos", en: "Invalid" },
        ERRORS: { pt: "Erros", en: "Errors" },
        NOT_ANALYSED: { pt: "Resultados Não Analisados", en: "Results not analysed" },
    }
} as const;

// Chart Configuration Type
export type ChartConfig = {
    HEIGHT: number;
    CHART_ID: string;
    COLORS: {
        ULTRA: {
            DETECTED: string;
            NOT_DETECTED: string;
            INVALID: string;
            ERRORS: string;
            NOT_ANALYSED: string;
        };
        XDR: {
            DETECTED: string;
            NOT_DETECTED: string;
            INVALID: string;
            ERRORS: string;
            NOT_ANALYSED: string;
        };
    };
    LABELS: {
        DETECTED: Localized;
        NOT_DETECTED: Localized;
        INVALID: Localized;
        ERRORS: Localized;
        NOT_ANALYSED: Localized;
    };
};

// UI Configuration
export const UI_CONFIG = {
    TAB_OPTIONS: [
        { value: "ultra", label: "Ultra" },
        { value: "xdr", label: "XDR" },
    ] as const,
    MAIN_CARD_OPTIONS: {
        HEIGHT: "auto",
        LAB_TYPE: "poc",
        REPORT_TYPE: "national",
        SUBTITLE: LAST_12_MONTHS,
    } as const,
    EXPORT_OPTIONS: {
        EXCEL_LABEL: MENU_LABELS.EXPORT_EXCEL,
        IMAGE_LABEL: MENU_LABELS.EXPORT_IMAGE,
        RESTART_LABEL: { pt: "Reiniciar o relatorio", en: "Reset report" },
    } as const,
} as const;

// Active Tab Type
export type ActiveTab = "ultra" | "xdr";
