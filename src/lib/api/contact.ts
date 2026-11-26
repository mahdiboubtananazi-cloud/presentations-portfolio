import type { ApiResponse, ContactPayload } from "@/types";
import { apiRequest, isApiConfigured } from "./client";

export const contactApi = {
  async send(payload: ContactPayload): Promise<ApiResponse> {
    if (!isApiConfigured) {
      // No back-end is configured, so the message has nowhere to go. Report the
      // failure: a false success would silently lose every request.
      return {
        success: false,
        error:
          "NEXT_PUBLIC_API_BASE_URL is not set, so the message was not sent.",
      };
    }

    return apiRequest("/contact", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
};
