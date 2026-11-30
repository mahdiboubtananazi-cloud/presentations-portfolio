import {
  formatPrice,
  localized,
  type Presentation,
} from "@/content/presentations";
import type { RequestFormValues } from "../types";

type Translate = (
  key: string,
  values?: Record<string, string | number>
) => string;

interface BuildRequestMessageArgs {
  /** Filled for a custom request, absent for a ready-made deck request. */
  values?: RequestFormValues | null;
  /** Present when `?deck=<slug>` named a real presentation. */
  deck?: Presentation;
  locale: string;
  /** `contact.message` labels. */
  t: Translate;
  /** `contact.form.options` labels. */
  tOptions: Translate;
}

/**
 * Builds the plain-text message the visitor copies and sends in chat. It is
 * assembled in the active language and never sent by the site itself.
 */
export function buildRequestMessage({
  values,
  deck,
  locale,
  t,
  tOptions,
}: BuildRequestMessageArgs): string {
  const lines: string[] = [t("title")];

  if (deck) {
    lines.push(
      "",
      `${t("deckTitle")}: ${localized(deck.title, locale)}`,
      `${t("deckPrice")}: ${formatPrice(deck.price, locale)}`,
      "",
      t("deckRequest")
    );
  } else if (values) {
    lines.push(
      "",
      `${t("workType")}: ${tOptions(`workType.${values.workType}`)}`,
      `${t("fieldOfStudy")}: ${values.fieldOfStudy.trim()}`,
      `${t("slides")}: ${values.slides.trim()}`,
      `${t("deadline")}: ${values.deadline.trim()}`,
      `${t("contentReady")}: ${tOptions(`contentReady.${values.contentReady}`)}`
    );

    const description = values.description.trim();
    if (description) {
      lines.push(`${t("description")}: ${description}`);
    }

    const budget = values.budget.trim();
    if (budget) {
      lines.push(
        `${t("budget")}: ${formatPrice(
          { amount: Number(budget), currency: "DZD" },
          locale
        )}`
      );
    }
  }

  lines.push("", t("closing"));

  return lines.join("\n");
}
