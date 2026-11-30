"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { Button, Input, Select, Textarea } from "@/components/ui";
import {
  requestContentReadyValues,
  requestWorkTypes,
} from "../constants";
import { useCopyMessage, useRequestForm } from "../hooks";

export function RequestForm() {
  const t = useTranslations("contact.form");
  const {
    register,
    errors,
    onSubmit,
    message,
    edit,
    deck,
    deckTitle,
    deckPrice,
  } = useRequestForm();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { status, copy } = useCopyMessage(message ?? "", textareaRef);

  if (message !== null) {
    return (
      <div className="space-y-4">
        <Textarea
          ref={textareaRef}
          id="requestMessage"
          label={t("result.label")}
          value={message}
          readOnly
          rows={14}
          className="text-sm leading-relaxed"
        />

        <Button type="button" onClick={copy} className="w-full">
          {t("result.copy")}
        </Button>

        <p
          role="status"
          aria-live="polite"
          className={`text-xs leading-relaxed ${
            status === "manual" ? "text-amber-300" : "text-white/50"
          }`}
        >
          {status === "copied"
            ? t("result.copied")
            : status === "manual"
              ? t("result.manual")
              : t("result.instructions")}
        </p>

        <Button
          type="button"
          variant="secondary"
          onClick={edit}
          className="w-full"
        >
          {t("result.edit")}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {deck ? (
        <div className="border-2 border-white/20 bg-white/5 p-6">
          <div className="text-xs uppercase tracking-widest text-white/60 mb-2">
            {t("deck.label")}
          </div>
          <div className="text-xl font-bold tracking-tighter text-white">
            {deckTitle}
          </div>
          <div className="mt-2 text-white/70">
            {t("deck.priceLabel")}: {deckPrice}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-white/50">
            {t("deck.note")}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Select
              id="workType"
              label={t("workType.label")}
              required
              error={errors.workType?.message}
              {...register("workType")}
            >
              <option value="">{t("workType.placeholder")}</option>
              {requestWorkTypes.map((type) => (
                <option key={type} value={type}>
                  {t(`options.workType.${type}`)}
                </option>
              ))}
            </Select>

            <Input
              id="fieldOfStudy"
              label={t("fieldOfStudy.label")}
              placeholder={t("fieldOfStudy.placeholder")}
              required
              error={errors.fieldOfStudy?.message}
              {...register("fieldOfStudy")}
            />

            <Input
              id="slides"
              type="number"
              inputMode="numeric"
              min={1}
              label={t("slides.label")}
              placeholder={t("slides.placeholder")}
              required
              error={errors.slides?.message}
              {...register("slides")}
            />

            <Input
              id="deadline"
              type="date"
              label={t("deadline.label")}
              required
              error={errors.deadline?.message}
              {...register("deadline")}
            />

            <Select
              id="contentReady"
              label={t("contentReady.label")}
              required
              error={errors.contentReady?.message}
              {...register("contentReady")}
            >
              <option value="">{t("contentReady.placeholder")}</option>
              {requestContentReadyValues.map((value) => (
                <option key={value} value={value}>
                  {t(`options.contentReady.${value}`)}
                </option>
              ))}
            </Select>

            <Input
              id="budget"
              type="number"
              inputMode="numeric"
              min={1}
              label={t("budget.label")}
              placeholder={t("budget.placeholder")}
              error={errors.budget?.message}
              {...register("budget")}
            />
          </div>

          <Textarea
            id="description"
            rows={4}
            label={t("description.label")}
            placeholder={t("description.placeholder")}
            error={errors.description?.message}
            {...register("description")}
          />
        </>
      )}

      <Button
        type="submit"
        variant="primary"
        className="w-full relative group overflow-hidden"
      >
        <span className="relative z-10">
          {deck ? t("deck.submit") : t("submit")}
        </span>
        <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
      </Button>

      <p className="text-xs leading-relaxed text-white/50">{t("note")}</p>
    </form>
  );
}
