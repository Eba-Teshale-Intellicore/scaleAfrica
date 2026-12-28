import api from "@/lib/api/client";

import type {
  Category,
  CategoryCreateInput,
  CategoryUpdateInput,
} from "../types/category.types";

function createCategoryFormData(
  data: CategoryCreateInput | CategoryUpdateInput
): FormData {
  const formData = new FormData();

  if (data.name !== undefined) {
    formData.append("name", data.name);
  }
  if (data.parent !== undefined) {
    formData.append("parent", data.parent ?? "");
  }
  if (data.image_file instanceof File) {
    formData.append("image_file", data.image_file);
  }
  if ("remove_image" in data && data.remove_image !== undefined) {
    formData.append("remove_image", String(data.remove_image));
  }
  if (data.is_feature !== undefined) {
    formData.append("is_feature", String(data.is_feature));
  }
  if (data.is_active !== undefined) {
    formData.append("is_active", String(data.is_active));
  }
  if (data.display_order !== undefined) {
    formData.append("display_order", String(data.display_order));
  }

  return formData;
}

export const categoryService = {

  // ==========================================
  // GET ALL CATEGORIES
  // ==========================================
  async getCategories(): Promise<Category[]> {
    const res = await api.get<Category[]>(
      "/admin/categories/"
    );

    return res.data;
  },
  // ==========================================
  // GET SINGLE CATEGORY
  // ==========================================
  async getCategory(id: string): Promise<Category> {
    const res = await api.get<Category>(
      `/admin/categories/${id}/`
    );

    return res.data;
  },
  // ==========================================
  // CREATE CATEGORY
  // ==========================================
  async createCategory(
    data: CategoryCreateInput
  ): Promise<Category> {
    const formData = createCategoryFormData(data);
    const res = await api.post<Category>(
      "/admin/categories/",
      formData
    );
    return res.data;
  },
  // ==========================================
  // UPDATE CATEGORY
  // ==========================================
  async updateCategory(
    id: string,
    data: CategoryUpdateInput
  ): Promise<Category> {
    const formData = createCategoryFormData(data);
    const res = await api.patch<Category>(
      `/admin/categories/${id}/`,
      formData
    );
    return res.data;
  },
  // ==========================================
  // DEACTIVATE CATEGORY
  // ==========================================
  async deactivateCategory(id: string): Promise<void> {
    await api.delete(`/admin/categories/${id}/`);
  },
  // ==========================================
  // ACTIVATE CATEGORY
  // ==========================================
  async activateCategory(id: string): Promise<Category> {
    const response = await api.post<Category>(
      `/admin/categories/${id}/activate/`
    );
    return response.data;
  },

};
