import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { categoryService } from "../services/category.service";
import { queryKeys } from "@/lib/query/query-keys";
import type {
  CategoryUpdateInput,
} from "../types/category.types";

interface UpdateCategoryVariables {
  id: string;
  data: CategoryUpdateInput;
}

export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: UpdateCategoryVariables) =>
      categoryService.updateCategory(id, data),

    onSuccess: (category) => {
      queryClient.setQueryData(
        queryKeys.categories.detail(category.id),
        category
      );

      queryClient.invalidateQueries({
        queryKey: queryKeys.categories.lists(),
      });
    },
  });
}
