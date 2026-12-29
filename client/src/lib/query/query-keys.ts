import type { CategoryFilters } from "@/features/categories/types";

export const queryKeys = {
  categories: {
    all: ["categories"] as const,

    lists: () => [...queryKeys.categories.all, "admin", "list"] as const,

    list: (filters?: CategoryFilters) =>
      [...queryKeys.categories.lists(), filters ?? {}] as const,

    details: () => [...queryKeys.categories.all, "admin", "detail"] as const,

    detail: (id: string) =>
      [...queryKeys.categories.details(), id] as const,

    public: () => [...queryKeys.categories.all, "public"] as const,

    publicLists: () =>
      [...queryKeys.categories.public(), "list"] as const,

    publicDetails: () =>
      [...queryKeys.categories.public(), "detail"] as const,

    publicDetail: (id: string) =>
      [...queryKeys.categories.publicDetails(), id] as const,
  },
};
