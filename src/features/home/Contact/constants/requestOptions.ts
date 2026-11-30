/** Work types offered in the custom presentation request. */
export const requestWorkTypes = [
  "graduation",
  "research",
  "internship",
  "other",
] as const;

/** How much of the presentation content the visitor already has. */
export const requestContentReadyValues = ["yes", "partly", "no"] as const;
