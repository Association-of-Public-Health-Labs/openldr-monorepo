"use client";

import { useState } from "react";
import { ChevronsUpDown } from "lucide-react";
import { Button } from "@repo/design_system/components/ui/button";
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from "@repo/design_system/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@repo/design_system/components/ui/popover";
import { useT } from "@repo/design_system/i18n/store";
import type { Host } from "@/lib/monitoring/types";

/**
 * Searchable list of sites (name or code); choosing one calls `onSelect` with its code. The button
 * shows the chosen site's name, or `label` when given (e.g. "Trocar de site" next to a header that
 * already names the site).
 */
export function HostPicker({
  hosts, value, onSelect, label, className = "w-full max-w-sm",
}: { hosts: Host[]; value: string | null; onSelect: (code: string) => void; label?: string; className?: string }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const current = hosts.find((h) => h.code === value);
  const options = hosts.filter((h) => h.code).sort((a, b) => (a.name ?? "").localeCompare(b.name ?? "", "pt"));
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" role="combobox" aria-expanded={open} className={`${className} justify-between font-normal`}>
          <span className="truncate">{(current && label) || current?.name || t("Escolher site", "Choose a site")}</span>
          <ChevronsUpDown className="size-4 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] min-w-72 p-0" align="start">
        <Command>
          <CommandInput placeholder={t("Procurar site por nome ou código", "Search site by name or code")} />
          <CommandList>
            <CommandEmpty>{t("Nenhum site encontrado.", "No site found.")}</CommandEmpty>
            {options.map((h) => (
              <CommandItem
                key={h.id}
                value={`${h.name ?? ""} ${h.code}`}
                onSelect={() => {
                  setOpen(false);
                  onSelect(h.code as string);
                }}
              >
                <span className={`size-2 shrink-0 rounded-full ${h.status === "Online" ? "bg-success" : "bg-destructive"}`} aria-hidden />
                <span className="truncate">{h.name ?? "—"}</span>
                <span className="ml-auto text-xs text-muted-foreground">{h.code}</span>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
