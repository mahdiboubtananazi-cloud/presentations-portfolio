import { z } from "zod";
import {
  requestContentReadyValues,
  requestWorkTypes,
} from "../constants";

type Translate = (key: string) => string;

export function createRequestSchema(t: Translate) {
  const workTypes: readonly string[] = requestWorkTypes;
  const contentReadyValues: readonly string[] = requestContentReadyValues;

  return z.object({
    workType: z
      .string()
      .refine(
        (value) => workTypes.includes(value),
        t("validation.workTypeRequired")
      ),
    fieldOfStudy: z
      .string()
      .trim()
      .min(1, t("validation.fieldOfStudyRequired")),
    slides: z
      .string()
      .trim()
      .min(1, t("validation.slidesRequired"))
      .refine(
        (value) => /^\d+$/.test(value) && Number(value) > 0,
        t("validation.slidesInvalid")
      ),
    deadline: z
      .string()
      .min(1, t("validation.deadlineRequired"))
      .refine(
        (value) => /^\d{4}-\d{2}-\d{2}$/.test(value),
        t("validation.deadlineInvalid")
      ),
    contentReady: z
      .string()
      .refine(
        (value) => contentReadyValues.includes(value),
        t("validation.contentReadyRequired")
      ),
    description: z.string().trim(),
    budget: z
      .string()
      .trim()
      .refine(
        (value) =>
          value === "" || (/^\d+$/.test(value) && Number(value) > 0),
        t("validation.budgetInvalid")
      ),
  });
}
