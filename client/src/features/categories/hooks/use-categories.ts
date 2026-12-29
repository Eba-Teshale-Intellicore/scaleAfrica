import { useQuery } from "@tanstack/react-query";
import { categoryService } from "../services/category.service";
import { catPublicService } from "../services/public.service";
import { queryKeys } from "@/lib/query/query-keys";
import type { CategoryFilters } from "../types";

export function useCategories(filters?: CategoryFilters) {
  return useQuery({
    queryKey: queryKeys.categories.list(filters),
    queryFn: () => categoryService.getCategories(filters),
    staleTime: 1000 * 60 * 5,
  });
}

export function usePublicCategories() {
  return useQuery({
    queryKey: queryKeys.categories.publicLists(),
    queryFn: () => catPublicService.getCategories(),
    staleTime: 1000 * 60 * 5,
  });
}
