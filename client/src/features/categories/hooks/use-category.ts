import { useQuery } from "@tanstack/react-query";
import { categoryService } from "../services/category.service";
import { queryKeys } from "@/lib/query/query-keys";

export function useCategory(id: string) {
  return useQuery({
    queryKey: queryKeys.categories.detail(id),

    queryFn: () => categoryService.getCategory(id),

    enabled: Boolean(id),
  });
}
