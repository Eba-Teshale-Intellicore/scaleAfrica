import type {
  CategoryPublic,
  CategoryTree,
} from "@/features/categories/types";

export function buildCategoryTree(
  categories: CategoryPublic[]
): CategoryTree[] {
  const parents = categories.filter(
    (category) => category.parent === null
  );

  return parents
    .map((parent) => ({
      ...parent,
      subcategories: categories
        .filter((category) => category.parent === parent.id)
        .sort((a, b) => a.display_order - b.display_order),
    }))
    .sort((a, b) => a.display_order - b.display_order);
}
