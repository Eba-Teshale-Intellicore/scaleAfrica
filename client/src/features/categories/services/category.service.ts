import api from "@/lib/api/client";

import type {
  Category,
  CategoryCreateInput,
  CategoryUpdateInput,
} from "../types/category.types";

// Convert category data into FormData.
function createCategoryFormData(
  data: CategoryCreateInput | CategoryUpdateInput
): FormData {
  const formData = new FormData();

  Object.entries(data).forEach(([key, value]) => {
    if (value === undefined) return;

    if (value === null) {
      formData.append(key, "");
      return;
    }

    if (value instanceof File) {
      formData.append(key, value);
      return;
    }

    formData.append(key, String(value));
  });

  return formData;
}

export const categoryService = {

  // ==========================================
  // GET ALL CATEGORIES
  // ==========================================

  async getCategories(): Promise<Category[]> {
    const response = await api.get<Category[]>(
      "/categories/"
    );

    return response.data;
  },

  // ==========================================
  // GET SINGLE CATEGORY
  // ==========================================

  async getCategory(id: string): Promise<Category> {
    const response = await api.get<Category>(
      `/categories/${id}/`
    );

    return response.data;
  },

  // ==========================================
  // CREATE CATEGORY
  // ==========================================

  async createCategory(
    data: CategoryCreateInput
  ): Promise<Category> {
    const formData = createCategoryFormData(data);

    const response = await api.post<Category>(
      "/categories/",
      formData
    );

    return response.data;
  },

  // ==========================================
  // UPDATE CATEGORY
  // ==========================================

  async updateCategory(
    id: string,
    data: CategoryUpdateInput
  ): Promise<Category> {
    const formData = createCategoryFormData(data);

    const response = await api.patch<Category>(
      `/categories/${id}/`,
      formData
    );

    return response.data;
  },

  // ==========================================
  // DEACTIVATE CATEGORY
  // ==========================================

  async deactivateCategory(id: string): Promise<void> {
    await api.delete(`/categories/${id}/`);
  },

  // ==========================================
  // ACTIVATE CATEGORY
  // ==========================================

  async activateCategory(id: string): Promise<Category> {
    const response = await api.post<Category>(
      `/categories/${id}/activate/`
    );

    return response.data;
  },

};
