import { useQuery } from "@tanstack/react-query";
import { categoryService } from "../services/category.service";
import { queryKeys } from "@/lib/query/query-keys";

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories.lists(),

    queryFn: () => categoryService.getCategories(),
  });
}
