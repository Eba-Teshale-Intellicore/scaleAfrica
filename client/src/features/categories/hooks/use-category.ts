import { useQuery } from "@tanstack/react-query";
import { categoryService } from "../services/category.service";
import { queryKeys } from "@/lib/query/query-keys";

import { catPublicService } from "../services/public.service";

export function useCategory(id: string) {
  return useQuery({
    queryKey: queryKeys.categories.detail(id),
    queryFn: () => categoryService.getCategory(id),
    enabled: Boolean(id),
  });
}

export function usePublicCategory(id: string) {
  return useQuery({
    queryKey: queryKeys.categories.publicDetail(id),
    queryFn: () => catPublicService.getCategory(id),
    enabled: Boolean(id),
  });
}
