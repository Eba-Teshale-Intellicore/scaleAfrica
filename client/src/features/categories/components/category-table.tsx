import { Button } from "@/components/ui/button";
import type { Category } from "../types/admin.types";
import { Loader2, Pencil, Power, PowerOff, RefreshCcw, Search } from "lucide-react";
import Loading from "@/components/feedback/loading";
import ErrorState from "@/components/feedback/error-state";
import EmptyState from "@/components/feedback/empty-state";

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
          <p className="text-sm text-muted-foreground">Categories browsing...</p>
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
          <table className="w-full text-left text-sm m-2 rounded-lg border border-border table-auto md:table-fixed">
            <thead className="bg-background text-xs uppercase text-foreground">
              <tr>
                <th className="px-5 py-4 font-semibold">Cate_name</th>
                <th className="px-5 py-4 font-semibold">Cate_slug</th>
                <th className="px-5 py-4 font-semibold">Order</th>
                <th className="px-5 py-4 font-semibold">is_feature</th>
                <th className="px-5 py-4 font-bold">Level</th>
                <th className="px-5 py-4 font-semibold">is_Active</th>
                <th className="px-5 py-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    <Loading text="Loading categories..."/>
                  </td>
                </tr>
              ) : error ? (
                <tr>
                    <td colSpan={6} className="px-5 py-12 text-center">
                      <ErrorState
                        title="Categories data is currently unavailable!"
                      />
                  </td>
                </tr>
              ) : category.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    <EmptyState
                      title="No Categories found."
                      message="Be the first to discover what is coming next."
                    />
                  </td>
                </tr>
              ) : (
                category.map((cat) => (
                  <tr key={cat.id} className="transition hover:bg-accent">
                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="flex items-center gap-3">
                        {cat.image_url ? (
                          <img
                            src={cat.image_url}
                            alt={cat.name}
                            className="h-10 w-10 rounded-lg object-cover "
                          />
                        )  : (
                          <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                            <span className="text-xs text-muted-foreground">
                              N/A
                            </span>
                          </div>
                        )}
                        <span className="font-medium">
                          {cat.name}
                        </span>
                      </div>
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
                      <div className="flex flex-col gap-1">
                        <span className="font-medium capitalize">
                          {cat.level}
                        </span>

                        <span className="text-xs text-muted-foreground">
                          {cat.parent
                            ? category.find((item) => item.id === cat.parent)?.name ?? "Unknown parent"
                            : "No parent"}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      {cat.is_active ? "Active" : "Inactive"}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => onEdit(cat)}
                          aria-label={`Edit ${cat.name}`}
                          title="Edit category"
                        >
                          <Pencil size={16} />
                        </Button>
                        {cat.is_active ? (
                          <Button
                            size="icon"
                            variant="destructive"
                            disabled={deactivatingCategoryId === cat.id}
                            onClick={() => onDeactivate(cat.id)}
                            aria-label={`Deactivate ${cat.name}`}
                            title="Deactivate category"
                          >
                            {deactivatingCategoryId === cat.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <PowerOff className="h-4 w-4" />
                            )}
                          </Button>
                        ) : (
                          <Button
                            size="icon"
                            variant="default"
                            disabled={activatingCategoryId === cat.id}
                            onClick={() => onActivate(cat.id)}
                            aria-label={`Activate ${cat.name}`}
                            title="Activate category"
                          >
                            {activatingCategoryId === cat.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Power className="h-4 w-4" />
                            )}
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
    </>
  );
}
