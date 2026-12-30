import type { CategoryLevel } from "./common.types";
// export interface CategoryPublic {
//   id: string;
//   name: string;
//   slug: string;
//   level: CategoryLevel;
//   parent: string | null;
//   image: string | null;
//   is_feature: boolean;
//   display_order: number;
// }
export interface CategoryPublic {
  id: string;
  name: string;
  slug: string;
  parent: string | null;
  image: string | null;
  is_feature: boolean;
  display_order: number;
}
export interface CategoryTree extends CategoryPublic {
  subcategories: CategoryPublic[];
}

export type CategoriesPublic = CategoryPublic[];
