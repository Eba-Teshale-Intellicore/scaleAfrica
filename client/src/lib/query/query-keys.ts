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

//
//
// // Example query keys:
// // ["categories"]
//
// ["categories", "list", {}]
//
// ["categories", "detail", "550e8400-e29b-41d4-a716-446655440000"]
//
