export type CategoryLevel = "primary" | "secondary";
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
  search?: string;
  parent?: string;
  is_active?: boolean;
  is_feature?: boolean;
}
