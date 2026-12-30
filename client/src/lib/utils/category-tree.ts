import type {
  CategoryPublic,
  CategoryTree,
} from "@/features/categories/types";

function compareCategories(
  a: CategoryPublic,
  b: CategoryPublic
) {
  return (
    a.display_order - b.display_order ||
    a.name.localeCompare(b.name)
  );
}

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
        .filter(
          (category) => category.parent === parent.id
        )
        .sort(compareCategories),
    }))
    .sort(compareCategories);
}
