import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { categoryService } from "../services/category.service";
import { queryKeys } from "@/lib/query/query-keys";

export function useDeactivateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      categoryService.deactivateCategory(id),

    onSuccess: (_, id) => {
      queryClient.removeQueries({
        queryKey: queryKeys.categories.detail(id),
      });

      queryClient.invalidateQueries({
        queryKey: queryKeys.categories.lists(),
      });
    },
  });
}
