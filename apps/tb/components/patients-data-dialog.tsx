"use client"
import {SyncLoader} from "react-spinners"
import { useT } from "@repo/design_system/i18n/store"
import { PatientsDataTable } from "./patients-data-table"
import { Button } from "@repo/design_system/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@repo/design_system/components/ui/dialog"

export function PatientsDataDialog({
  data, 
  open, 
  setOpen,
  loading = false
}: {
  data: any[], 
  open: boolean, 
  setOpen: (open: boolean) => void,
  loading?: boolean
}) {
  const t = useT()
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <form>
        <DialogContent className="sm:max-w-7xl rounded-2xl">
          <DialogHeader>
            <DialogTitle>{t("Dados dos Pacientes", "Patient Data")}</DialogTitle>
            <DialogDescription>
              {t("Visualize os dados dos pacientes para esta unidade sanitária.", "View the patient data for this health facility.")}
            </DialogDescription>
          </DialogHeader>
          <div className="p-0 m-0">
            {loading ? (
              <div className="flex items-center justify-center p-8">
                <SyncLoader color="#111827" size={6} />
              </div>
            ) : (
              <PatientsDataTable data={data} />
            )}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">{t("Fechar", "Close")}</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
