import axios from "axios";

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;

    if (typeof data?.detail === "string") {
      return data.detail;
    }

    if (typeof data === "string") {
      return data;
    }

    if (data && typeof data === "object") {
      return Object.entries(data)
        .map(([field, messages]) => {
          const message = Array.isArray(messages)
            ? messages.join(", ")
            : String(messages);

          return `${field}: ${message}`;
        })
        .join("\n");
    }

    if (error.code === "ECONNABORTED") {
      return "Request timed out. Please try again.";
    }

    return error.message || "API request failed.";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred.";
}
