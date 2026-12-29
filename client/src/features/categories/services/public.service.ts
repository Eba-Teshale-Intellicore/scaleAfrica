import api from "@/lib/api/client";

import type { CategoryPublic, PaginatedResponse,} from "@/features/categories/types";

export const catPublicService = {
  async getCategories(): Promise<PaginatedResponse<CategoryPublic>> {
    const res = await api.get<PaginatedResponse<CategoryPublic>>(
      "/categories/"
    );

    return res.data;
  },

  async getCategory(id: string): Promise<CategoryPublic> {
    const res = await api.get<CategoryPublic>(
      `/categories/${id}/`
    );

    return res.data;
  },

};
