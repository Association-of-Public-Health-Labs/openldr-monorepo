import type { Metadata } from "next";
import { DemoContent } from "../../components/demo-content";

export const metadata: Metadata = {
  title: "Vídeo de demonstração · OpenLDR",
  description: "Como encontrar os portais do OpenLDR, entrar e explorar os relatórios de Carga Viral, DPI e Tuberculose.",
};

export default function DemoPage() {
  return <DemoContent />;
}
