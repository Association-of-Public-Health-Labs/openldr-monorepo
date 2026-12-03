"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { useRichTextEditor } from "@repo/design_system_mui";
import { SEGMENTED_ITEM, SEGMENTED_ITEM_ACTIVE, SEGMENTED_TRACK } from "../../../components/ui/segmented-tabs";
import { DIALOG_BUTTON_OUTLINE, DIALOG_BUTTON_PRIMARY } from "../../../lib/dialog-styles";
import { cn } from "../../../lib/utils";
import { RichTextEditor } from "../../molecules/editor/RichTextEditor";
import { CardSideDialog } from "./CardSideDialog";
import { useLocale, useT } from "../../../i18n/store";
import type { Localized } from "../../../i18n/locale";

type Category = "doubt" | "suggestion";

export type Props = {
  children: React.ReactNode;
  open: boolean;
  setOpen: (open: boolean) => void;
  /** Sends the message (HTML). Rejecting shows the error and keeps the text, so it can be sent again. */
  onSubmit: (content: string, category: Category) => void | Promise<void>;
  loading?: boolean;
  /** The card's title, shown under the dialog title. */
  title?: string;
};

const CATEGORIES: { value: Category; label: Localized; placeholder: Localized }[] = [
  {
    value: "doubt",
    label: { pt: "Dúvida", en: "Question" },
    placeholder: { pt: "Escreva a sua dúvida sobre este relatório…", en: "Write your question about this report…" },
  },
  {
    value: "suggestion",
    label: { pt: "Sugestão", en: "Suggestion" },
    placeholder: { pt: "Escreva a sua sugestão para este relatório…", en: "Write your suggestion for this report…" },
  },
];

type Status = "idle" | "sending" | "sent" | "error";

/** "Dúvidas e Sugestões": a message about the card, beside a preview of the card. */
export const SuggestionsPopup = React.memo(function SuggestionsPopup({ children, open, setOpen, onSubmit, loading, title }: Props) {
  const t = useT();
  const locale = useLocale();
  const [category, setCategory] = useState<Category>("doubt");
  const [status, setStatus] = useState<Status>("idle");
  const current = CATEGORIES.find((c) => c.value === category)!;
  // Read on every redraw, so the placeholder follows the chosen category.
  const placeholderRef = useRef(current.placeholder[locale]);
  placeholderRef.current = current.placeholder[locale];
  const editor = useRichTextEditor(() => placeholderRef.current);

  // Redraw the (empty) editor so the new placeholder shows.
  useEffect(() => {
    if (editor && !editor.isDestroyed) editor.view.dispatch(editor.state.tr);
  }, [editor, category, locale]);

  const empty = !editor || editor.isEmpty;
  const sending = status === "sending" || Boolean(loading);

  const send = async () => {
    if (!editor || empty) return;
    setStatus("sending");
    try {
      await onSubmit(editor.getHTML(), category);
      editor.commands.clearContent();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <CardSideDialog open={open} setOpen={setOpen} heading={t("Dúvidas e Sugestões", "Questions and suggestions")} cardTitle={title} preview={children}>
      <div className="space-y-5">
        <p className="text-sm leading-[22px] text-[#637381] dark:text-[#919EAB]">
          {t(
            "Tem uma dúvida sobre este relatório ou uma ideia para o melhorar? Escreva-nos: a mensagem é enviada à equipa do OpenLDR com o nome do relatório.",
            "Have a question about this report or an idea to improve it? Write to us: the message is sent to the OpenLDR team with the report's name.",
          )}
        </p>

        <div role="radiogroup" aria-label={t("Tipo de mensagem", "Message type")} className={SEGMENTED_TRACK}>
          {CATEGORIES.map((c) => (
            <button
              key={c.value}
              type="button"
              role="radio"
              aria-checked={category === c.value}
              onClick={() => {
                setCategory(c.value);
                if (status !== "sending") setStatus("idle");
              }}
              className={cn(SEGMENTED_ITEM, "h-8 text-sm", category === c.value && SEGMENTED_ITEM_ACTIVE)}
            >
              {t(c.label)}
            </button>
          ))}
        </div>

        <RichTextEditor editor={editor} />

        {status === "sent" && (
          <p role="status" className="flex items-center gap-2 rounded-lg bg-[rgba(34,197,94,0.12)] px-3 py-2 text-sm font-semibold text-[#118D57] dark:text-[#77ED8B]">
            <CheckCircle2 className="size-4 shrink-0" /> {t("Mensagem enviada. Obrigado!", "Message sent. Thank you!")}
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="flex items-center gap-2 rounded-lg bg-[rgba(255,86,48,0.12)] px-3 py-2 text-sm font-semibold text-[#B71D18] dark:text-[#FFAC82]">
            <AlertCircle className="size-4 shrink-0" /> {t("Não foi possível enviar a mensagem. Tente novamente.", "Could not send the message. Please try again.")}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <button type="button" className={DIALOG_BUTTON_OUTLINE} onClick={() => setOpen(false)}>
            {status === "sent" ? t("Fechar", "Close") : t("Cancelar", "Cancel")}
          </button>
          <button type="button" className={DIALOG_BUTTON_PRIMARY} disabled={empty || sending} onClick={send}>
            {sending ? t("A enviar…", "Sending…") : t("Enviar", "Send")}
          </button>
        </div>
      </div>
    </CardSideDialog>
  );
});
