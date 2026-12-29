import type { CategoryLevel } from "./common.types";

export interface Category {
  id: string;
  name: string;
  slug: string;
  level: CategoryLevel;
  parent: string | null;
  image_url: string | null;
  is_feature: boolean;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface CategoryCreateInput {
  name: string;
  parent?: string | null;
  image_file?: File | null;
  is_feature?: boolean;
  is_active?: boolean;
  display_order?: number;
}

export interface CategoryUpdateInput {
  name?: string;
  parent?: string | null;
  image_file?: File | null;
  remove_image?: boolean;
  is_feature?: boolean;
  is_active?: boolean;
  display_order?: number;
}

export interface CategoryFilters {
  name?: string;
  parent?: string;
  is_active?: boolean;
  is_feature?: boolean;
  display_order_min?: number;
  display_order_max?: number;
  created_after?: string;
  created_before?: string;
  updated_after?: string;
  updated_before?: string;
  search?: string;
  ordering?: string;
}
