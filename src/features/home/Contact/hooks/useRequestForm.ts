"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import {
  formatPrice,
  getPresentationBySlug,
  localized,
} from "@/content/presentations";
import type { RequestFormValues } from "../types";
import { buildRequestMessage, createRequestSchema } from "../utils";

const emptyValues: RequestFormValues = {
  workType: "",
  fieldOfStudy: "",
  slides: "",
  deadline: "",
  contentReady: "",
  description: "",
  budget: "",
};

export function useRequestForm() {
  const t = useTranslations("contact.form");
  const tMessage = useTranslations("contact.message");
  const tOptions = useTranslations("contact.form.options");
  const locale = useLocale();
  const searchParams = useSearchParams();
  const schema = useMemo(() => createRequestSchema(t), [t]);

  // An unknown slug is ignored: the custom-design fields stay visible.
  const requestedSlug = searchParams.get("deck");
  const deck = requestedSlug
    ? getPresentationBySlug(requestedSlug)
    : undefined;

  const form = useForm<RequestFormValues>({
    resolver: zodResolver(schema),
    defaultValues: emptyValues,
  });

  const [message, setMessage] = useState<string | null>(null);

  const submitRequest = form.handleSubmit((values) => {
    setMessage(
      buildRequestMessage({ values, deck, locale, t: tMessage, tOptions })
    );
  });

  const submitDeck = () => {
    if (!deck) {
      return;
    }

    setMessage(
      buildRequestMessage({
        values: null,
        deck,
        locale,
        t: tMessage,
        tOptions,
      })
    );
  };

  return {
    register: form.register,
    errors: form.formState.errors,
    onSubmit: deck ? submitDeck : submitRequest,
    message,
    edit: () => setMessage(null),
    deck,
    deckTitle: deck ? localized(deck.title, locale) : null,
    deckPrice: deck ? formatPrice(deck.price, locale) : null,
  };
}
