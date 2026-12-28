export const queryKeys = {
  categories: {
    all: ["categories"] as const,

    lists: () =>
      [...queryKeys.categories.all, "list"] as const,

    list: (params?: Record<string, unknown>) =>
      [...queryKeys.categories.lists(), params ?? {}] as const,

    details: () =>
      [...queryKeys.categories.all, "detail"] as const,

    detail: (id: string) =>
      [...queryKeys.categories.details(), id] as const,
  },
};
