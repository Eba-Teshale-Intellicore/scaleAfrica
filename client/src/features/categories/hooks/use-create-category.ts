import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { categoryService } from "../services/category.service";
import { queryKeys } from "@/lib/query/query-keys";
import type {
  CategoryCreateInput,
} from "../types/category.types";

export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CategoryCreateInput) =>
      categoryService.createCategory(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.categories.all,
      });
    },
  });
}
