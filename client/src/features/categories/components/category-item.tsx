import { Button } from "@/components/ui/button";
import type { Category } from "../types/category.types";
import { RefreshCcw, Search } from "lucide-react";

interface CategoryTableProps {
  category: Category[];
  isLoading: boolean;
  error: string | null;
  isRefreshing: boolean;

  onRefresh: () => void;
  onSearch: (value: string) => void;

  onEdit: (category: Category) => void;
  onActivate: (id: string) => void;
  onDeactivate: (id: string) => void;

  activatingCategoryId: string | null;
  deactivatingCategoryId: string | null;
}

export default function CategoryTable({
  category,
  isLoading,
  error,
  isRefreshing,
  onRefresh,
  onSearch,
  onEdit,
  onActivate,
  onDeactivate,
  activatingCategoryId,
  deactivatingCategoryId,
}: CategoryTableProps) {

  return (
    <>
      <div className="flex flex-col justify-between gap-4 border-b border-border p-4 sm:flex-row sm:items-center sm:p-5">
        <div className="min-w-0">
          <h2 className="font-semibold text-surface-foreground">Categories Directory</h2>
          <p className="text-sm text-muted-foreground">Categories broswsing...</p>
        </div>
        <Button
          size="sm"
          onClick={onRefresh}
          disabled={isLoading || isRefreshing}
        >
          <RefreshCcw
            size={20}
            className={isRefreshing ? "animate-spin" : ""}
          />
          {isRefreshing ? "Refreshing..." : "Refresh"}
        </Button>

      </div>
      <div className="space-y-4 border-b border-border p-4 sm:p-5">
        <div className="flex flex-col gap-3">
          <div className="relative flex-1">
            <Search
              size={20}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-surface-foreground"
            />
            <input
              type="search"
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search by name..."
              className="w-full rounded-lg border border-border bg-surface px-4 py-3 pl-10 text-surface-foreground outline-none transition focus:border-ring focus:ring-2"
            />
          </div>
        </div>
      </div>
      <div>
        <div className="hidden overflow-x-auto sm:block">
          <table className="w-full text-left text-sm mx-2">
            <thead className="bg-background text-xs uppercase text-foreground">
              <tr>
                <th className="px-5 py-4 font-semibold">Cate name</th>
                <th className="px-5 py-4 font-semibold">Cate slug</th>
                <th className="px-5 py-4 font-semibold">Order</th>
                <th className="px-5 py-4 font-semibold">is_feature</th>
                <th className="px-5 py-4 font-semibold">is_Active</th>
                <th className="px-5 py-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    Loading categories...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    Categories data is currently unavailable!
                  </td>
                </tr>
              ) : category.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    No categories found.
                  </td>
                </tr>
              ) : (
                category.map((cat) => (
                  <tr key={cat.id} className="transition hover:bg-accent">
                    <td className="whitespace-nowrap px-5 py-4">
                      {cat.name}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      {cat.slug}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      {cat.display_order}
                    </td>
                    <td className="px-5 py-4">
                      {cat.is_feature ? "Featured" : "Not featured"}
                    </td>
                    <td className="px-5 py-4">
                      {cat.is_active ? "Active" : "Inactive"}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onEdit(cat)}
                        >
                          Edit
                        </Button>

                        {cat.is_active ? (
                          <Button
                            size="sm"
                            variant="destructive"
                            // disabled={isDeactivating}
                            disabled={deactivatingCategoryId === cat.id}
                            onClick={() => onDeactivate(cat.id)}
                          >
                            Deactivate
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="default"
                            // disabled={isActivating}
                            disabled={activatingCategoryId === cat.id}
                            onClick={() => onActivate(cat.id)}
                          >
                            Activate
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
{/*
    <article className="rounded-xl border p-4 space-y-3 bg-surface">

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

    </article>*/}
    </>
  );
}
