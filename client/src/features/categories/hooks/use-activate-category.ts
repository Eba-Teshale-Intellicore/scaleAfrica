import { useMutation, useQueryClient } from "@tanstack/react-query";

import { categoryService } from "../services/category.service";
import { queryKeys } from "@/lib/query/query-keys";

export function useActivateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      categoryService.activateCategory(id),

    onSuccess: (category) => {
      queryClient.setQueryData(
        queryKeys.categories.detail(category.id),
        category
      );

      queryClient.invalidateQueries({
        queryKey: queryKeys.categories.all,
      });

      queryClient.invalidateQueries({
        queryKey: queryKeys.categories.publicLists(),
      });

      queryClient.invalidateQueries({
        queryKey: queryKeys.categories.publicDetail(category.id),
      });
    },
  });
}
