"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

import { useCategories } from "../hooks/use-categories";
import { useActivateCategory } from "../hooks/use-activate-category";
import { useDeactivateCategory } from "../hooks/use-deactivate-category";

import CategoryTable from "./category-table";
import CategoryForm from "./category-form";

import type { Category } from "../types/category.types";

export default function CategoryList() {
  // 1. Fetch categories
  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
    refetch,
  } = useCategories();

  // 2. Mutations
  const activateMutation = useActivateCategory();
  const deactivateMutation = useDeactivateCategory();

  // 3. Local state
  const [selectedCategory, setSelectedCategory] =
    useState<Category | null>(null);

  const [showForm, setShowForm] = useState(false);
  const [actionError, setActionError] = useState("");

  const [search, setSearch] = useState("");

  // 4. Categories data
  const categories = data ?? [];

  // 5. Search filtering
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase())
  );

  // 6. Activate category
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

  // 7. Deactivate category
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

      {/* Header */}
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
        <p className="text-sm text-destructive">
          {actionError}
        </p>
      )}

      {/* Category Form */}
      {showForm && (
        <CategoryForm
          category={selectedCategory}
          categories={categories}
          onSuccess={() => {
            setShowForm(false);
            setSelectedCategory(null);
          }}
          onCancel={() => {
            setShowForm(false);
            setSelectedCategory(null);
          }}
        />
      )}

      {/* Category Table */}
      <section className="overflow-hidden rounded-xl border border-border bg-surface/40">

        <CategoryTable
          category={filteredCategories}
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
      </section>
    </div>
  );
}
