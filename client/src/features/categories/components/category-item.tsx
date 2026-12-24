import type { Category } from "../types/category.types";

interface CategoryItemProps {
  category: Category;
  onEdit: (category: Category) => void;
  onActivate: (id: string) => void;
  onDeactivate: (id: string) => void;
  isActivating: boolean;
  isDeactivating: boolean;
}

export default function CategoryItem({
  category,
  onEdit,
  onActivate,
  onDeactivate,
  isActivating,
  isDeactivating,
}: CategoryItemProps) {
  return (
    <article className="rounded-xl border p-4 space-y-3">

      <div className="flex items-center gap-4">

        {category.image_url && (
          <img
            src={category.image_url}
            alt={category.name}
            className="h-16 w-16 rounded-lg object-cover"
          />
        )}

        <div className="flex-1">
          <h3 className="font-semibold">
            {category.name}
          </h3>

          <p className="text-sm text-gray-500">
            Slug: {category.slug}
          </p>

          <p className="text-sm text-gray-500">
            Order: {category.display_order}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs ${
            category.is_active
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {category.is_active ? "Active" : "Inactive"}
        </span>

      </div>

      <div className="flex flex-wrap gap-2 text-sm">

        {category.is_feature && (
          <span className="rounded bg-yellow-100 px-2 py-1 text-yellow-800">
            Featured
          </span>
        )}

        <button
          type="button"
          onClick={() => onEdit(category)}
          className="rounded border px-3 py-2"
        >
          Edit
        </button>

        {category.is_active ? (
          <button
            type="button"
            disabled={isDeactivating}
            onClick={() => onDeactivate(category.id)}
            className="rounded bg-red-600 px-3 py-2 text-white disabled:opacity-50"
          >
            {isDeactivating ? "Deactivating..." : "Deactivate"}
          </button>
        ) : (
          <button
            type="button"
            disabled={isActivating}
            onClick={() => onActivate(category.id)}
            className="rounded bg-green-600 px-3 py-2 text-white disabled:opacity-50"
          >
            {isActivating ? "Activating..." : "Activate"}
          </button>
        )}

      </div>

    </article>
  );
}
