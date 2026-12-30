
"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

import { useCategories } from "../hooks/use-categories";
import { useActivateCategory } from "../hooks/use-activate-category";
import { useDeactivateCategory } from "../hooks/use-deactivate-category";

import CategoryTable from "./category-table";
import CategoryForm from "./category-form";

import type { Category } from "../types";

const PAGE_SIZE = 10;

export default function CategoryList() {
  // Local state
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState<Category | null>(null);

  const [showForm, setShowForm] = useState(false);
  const [actionError, setActionError] = useState("");

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch categories
  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
    refetch,
  } = useCategories({
    page,
    page_size: PAGE_SIZE,
    search: debouncedSearch || undefined,
  });

  const { data: primaryData } = useCategories({
    level: "primary",
    page: 1,
    page_size: 100,
  });

  const primaryCategories = primaryData?.results ?? [];

  // Mutations
  const activateMutation = useActivateCategory();
  const deactivateMutation = useDeactivateCategory();

  const categories = data?.results ?? [];

  const totalPages = Math.max(
    1,
    Math.ceil((data?.count ?? 0) / PAGE_SIZE)
  );

  // Handle an emptied last page after a mutation
  useEffect(() => {
    if (
      !isFetching &&
      data &&
      categories.length === 0 &&
      page > 1
    ) {
      setPage((current) => current - 1);
    }
  }, [data, categories.length, isFetching, page]);

  async function handleActivate(id: string) {
    setActionError("");

    try {
      await activateMutation.mutateAsync(id);
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "Failed to activate category."
      );
    }
  }

  async function handleDeactivate(id: string) {
    setActionError("");

    try {
      await deactivateMutation.mutateAsync(id);
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "Failed to deactivate category."
      );
    }
  }

  return (
    <div className="space-y-6">

      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold">
            Categories
          </h1>

          <p className="text-sm text-muted-foreground">
            Manage Scale Africa categories.
          </p>
        </div>

        <Button
          onClick={() => {
            setSelectedCategory(null);
            setShowForm(true);
          }}
        >
          <Plus className="size-4" />
          Create Category
        </Button>
      </section>

      {actionError && (
        <p role="alert" className="text-sm text-destructive">
          {actionError}
        </p>
      )}

      {showForm && (
        <CategoryForm
          category={selectedCategory}
          categories={primaryCategories}
          onSuccess={() => {
            setShowForm(false);
            setSelectedCategory(null);
            setPage(1);
          }}
          onCancel={() => {
            setShowForm(false);
            setSelectedCategory(null);
          }}
        />
      )}

      <section className="overflow-hidden rounded-xl border border-border bg-surface/40">

        <CategoryTable
          category={categories}
          isLoading={isLoading}
          error={
            isError
              ? error instanceof Error
                ? error.message
                : "Unable to load categories."
              : null
          }
          isRefreshing={isFetching && !isLoading}
          onRefresh={() => refetch()}
          onSearch={setSearch}
          onEdit={(category) => {
            setSelectedCategory(category);
            setShowForm(true);
          }}
          onActivate={handleActivate}
          onDeactivate={handleDeactivate}
          activatingCategoryId={
            activateMutation.isPending
              ? activateMutation.variables ?? null
              : null
          }
          deactivatingCategoryId={
            deactivateMutation.isPending
              ? deactivateMutation.variables ?? null
              : null
          }
        />

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-border p-4">

          <p className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </p>

          <div className="flex gap-2">
            <Button
              variant="outline"
              disabled={!data?.previous || isFetching}
              onClick={() => setPage((current) => current - 1)}
            >
              Previous
            </Button>

            <Button
              variant="outline"
              disabled={!data?.next || isFetching}
              onClick={() => setPage((current) => current + 1)}
            >
              Next
            </Button>
          </div>

        </div>
      </section>
    </div>
  );
}
