import { notFound } from "next/navigation";
import { UNRELEASED_PAGES } from "@/lib/monitoring/nav";
import { ComingSoon } from "./coming-soon";

export default function HistoricoPage() {
  if (process.env.NODE_ENV === "production" && UNRELEASED_PAGES.includes("/historico")) notFound();
  return <ComingSoon />;
}
