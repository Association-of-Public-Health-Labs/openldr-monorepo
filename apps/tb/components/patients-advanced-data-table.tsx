"use client";

import { formatNumber } from "@repo/design_system/lib/format-number";
import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@repo/design_system/components/ui/table";
import { Input } from "@repo/design_system/components/ui/input";
import { Button } from "@repo/design_system/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@repo/design_system/components/ui/dropdown-menu";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@repo/design_system/components/ui/select";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Eye,
  EyeOff,
  Settings2,
} from "lucide-react";
import { maskName } from "@repo/design_system/lib/mask-name";
import { useI18n, type TFunction } from "@repo/design_system/i18n/store";
import type { Locale } from "@repo/design_system/i18n/locale";
import {
  formatDay,
  resultLabel,
  sexLabel,
  type ResultTone,
} from "../app/(dashboard)/patients/reports/patients-results-data/patient-format";

// Define the shape of our data (TB patient records)
type Patient = {
  request_id: string;
  first_name: string;
  last_name: string;
  age_in_years: number;
  sex_code: string;
  province: string;
  district: string;
  health_facility: string;
  final_result: string;
  specimen_source_desc: string;
  specimen_datetime: string;
  analysis_datetime: string;
};

const TONE_CLASS: Record<ResultTone, string> = {
  detected: "bg-green-500/10 text-green-400",
  not_detected: "bg-blue-500/10 text-blue-400",
  indeterminate: "bg-yellow-500/10 text-yellow-400",
  error: "bg-red-500/10 text-red-400",
  invalid: "bg-red-500/10 text-red-400",
  other: "",
};

function ResultBadge({ result, locale }: { result: string; locale: Locale }) {
  const { label, tone } = resultLabel(result, locale);
  if (tone === "other") return <span>{label}</span>;
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${TONE_CLASS[tone]}`}>
      {label}
    </span>
  );
}

const fullName = (p: Patient) => `${p.first_name || ""} ${p.last_name || ""}`.trim();

// Column definitions for the data table; names are masked while `hideNames` is on.
const buildColumns = (hideNames: boolean, t: TFunction, locale: Locale): ColumnDef<Patient>[] => [
  {
    accessorKey: "first_name",
    header: t("Nome", "Name"),
    cell: ({ row }) => (hideNames ? maskName(fullName(row.original)) : fullName(row.original)),
  },
  {
    accessorKey: "age_in_years",
    header: t("Idade", "Age"),
  },
  {
    accessorKey: "sex_code",
    header: t("Sexo", "Sex"),
    cell: ({ row }) => sexLabel(row.original.sex_code, locale),
  },
  {
    accessorKey: "province",
    header: t("Província", "Province"),
  },
  {
    accessorKey: "district",
    header: t("Distrito", "District"),
  },
  {
    accessorKey: "health_facility",
    header: t("US", "Health facility"),
  },
  {
    accessorKey: "final_result",
    header: t("Resultado de Xpert", "Xpert result"),
    cell: ({ row }) => <ResultBadge result={row.original.final_result} locale={locale} />,
  },
  {
    accessorKey: "specimen_source_desc",
    header: t("Tipo de Amostra", "Sample type"),
  },
  {
    accessorKey: "specimen_datetime",
    header: t("Data de Colheita", "Collection date"),
    cell: ({ row }) => formatDay(row.original.specimen_datetime, locale),
  },
  {
    accessorKey: "analysis_datetime",
    header: t("Data de Análise", "Analysis date"),
    cell: ({ row }) => formatDay(row.original.analysis_datetime, locale),
  },
];

interface PatientsAdvancedDataTableProps {
  data: Patient[];
  rowsPerPage?: number;
  // Server-side pagination props (optional — when provided, overrides client-side)
  totalCount?: number;
  totalPages?: number;
  currentPage?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  /** Shows names as "R******N F******O" (demos); the toggle sits next to "Colunas". */
  hideNames?: boolean;
  onHideNamesChange?: (hide: boolean) => void;
}

export function PatientsAdvancedDataTable({
  data,
  rowsPerPage = 10,
  totalCount,
  totalPages,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
  hideNames = false,
  onHideNamesChange,
}: PatientsAdvancedDataTableProps) {
  const { locale, t } = useI18n();
  const columns = React.useMemo(() => buildColumns(hideNames, t, locale), [hideNames, t, locale]);
  const isServerSide = onPageChange !== undefined && totalPages !== undefined;

  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] =
    React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});

  const table = useReactTable<Patient>({
    data: data || [],
    columns,
    initialState: {
      pagination: {
        pageSize: isServerSide ? (pageSize || 50) : rowsPerPage,
      },
    },
    state: {
      sorting,
      columnFilters,
      columnVisibility,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    // Only use client-side pagination when NOT server-side
    ...(isServerSide ? {} : { getPaginationRowModel: getPaginationRowModel() }),
    manualPagination: isServerSide,
    pageCount: isServerSide ? totalPages : undefined,
  });

  React.useEffect(() => {
    if (!isServerSide) {
      table.setPageSize(rowsPerPage);
    }
  }, [rowsPerPage, table, isServerSide]);

  // Server-side pagination state
  const ssPage = currentPage || 1;
  const ssPageSize = pageSize || 50;
  const ssTotalPages = totalPages || 0;
  const ssTotalCount = totalCount || 0;

  return (
    <div className="w-full">
      {/* Toolbar */}
      <div className="flex items-center py-2">
        <Input
          placeholder={t("Buscar paciente...", "Search patient...")}
          value={
            (table.getColumn("first_name")?.getFilterValue() as string) ?? ""
          }
          onChange={(event) =>
            table.getColumn("first_name")?.setFilterValue(event.target.value)
          }
          className="max-w-xs mr-2"
        />
        {isServerSide && ssTotalCount > 0 && (
          <span className="text-sm text-muted-foreground mr-auto">
            Total:{" "}
            <span className="text-green-400 font-medium">
              {formatNumber(ssTotalCount)}
            </span>{" "}
            {t("pacientes encontrados", "patients found")}
          </span>
        )}
        {onHideNamesChange && (
          <Button
            variant="outline"
            size="sm"
            className="ml-auto mr-2 flex items-center gap-2"
            aria-pressed={hideNames}
            onClick={() => onHideNamesChange(!hideNames)}
          >
            {hideNames ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            {hideNames ? t("Mostrar nomes", "Show names") : t("Ocultar nomes", "Hide names")}
          </Button>
        )}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className={`${onHideNamesChange ? "" : "ml-auto "}flex items-center gap-2`}
            >
              <Settings2 className="w-4 h-4" /> {t("Colunas", "Columns")}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>{t("Colunas", "Columns")}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => (
                <DropdownMenuCheckboxItem
                  key={column.id}
                  checked={column.getIsVisible()}
                  onCheckedChange={(value) =>
                    column.toggleVisibility(!!value)
                  }
                >
                  {typeof column.columnDef.header === "string" ? column.columnDef.header : column.id}
                </DropdownMenuCheckboxItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Data table */}
      <div className="overflow-x-auto rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="whitespace-nowrap">
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="whitespace-nowrap">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  {t("Nenhum resultado.", "No results.")}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination controls */}
      <div className="flex items-center justify-between py-2 text-sm">
        <div className="flex items-center space-x-2">
          <span>{t("Linhas por página:", "Rows per page:")}</span>
          <Select
            value={`${isServerSide ? ssPageSize : table.getState().pagination.pageSize}`}
            onValueChange={(value) => {
              const newSize = Number(value);
              if (isServerSide && onPageSizeChange) {
                onPageSizeChange(newSize);
              } else {
                table.setPageSize(newSize);
              }
            }}
          >
            <SelectTrigger className="h-8 w-16">
              <SelectValue />
            </SelectTrigger>
            <SelectContent side="top">
              {[10, 25, 50].map((size) => (
                <SelectItem key={size} value={`${size}`}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center space-x-1">
          {isServerSide ? (
            <>
              <span>
                {t("Página", "Page")} {ssPage} {t("de", "of")} {ssTotalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange!(1)}
                disabled={ssPage <= 1}
              >
                <span className="sr-only">{t("Primeira página", "First page")}</span>
                <ChevronsLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange!(ssPage - 1)}
                disabled={ssPage <= 1}
              >
                <span className="sr-only">{t("Página anterior", "Previous page")}</span>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange!(ssPage + 1)}
                disabled={ssPage >= ssTotalPages}
              >
                <span className="sr-only">{t("Próxima página", "Next page")}</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange!(ssTotalPages)}
                disabled={ssPage >= ssTotalPages}
              >
                <span className="sr-only">{t("Última página", "Last page")}</span>
                <ChevronsRight className="w-4 h-4" />
              </Button>
            </>
          ) : (
            <>
              <span>
                {t("Página", "Page")} {table.getState().pagination.pageIndex + 1} {t("de", "of")}{" "}
                {table.getPageCount()}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.setPageIndex(0)}
                disabled={!table.getCanPreviousPage()}
              >
                <span className="sr-only">{t("Primeira página", "First page")}</span>
                <ChevronsLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                <span className="sr-only">{t("Página anterior", "Previous page")}</span>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                <span className="sr-only">{t("Próxima página", "Next page")}</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                disabled={!table.getCanNextPage()}
              >
                <span className="sr-only">{t("Última página", "Last page")}</span>
                <ChevronsRight className="w-4 h-4" />
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
