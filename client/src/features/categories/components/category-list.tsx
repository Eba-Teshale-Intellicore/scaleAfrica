"use client";

import { useState } from "react";

import { useCategories } from "../hooks/use-categories";

import { useActivateCategory } from "../hooks/use-activate-category";

import { useDeactivateCategory } from "../hooks/use-deactivate-category";

import CategoryItem from "./category-item";

import CategoryForm from "./category-form";

import type { Category } from "../types/category.types";

export default function CategoryList() {

  const { data, isLoading, isError, error, refetch } =
    useCategories();

  const activateMutation = useActivateCategory();

  const deactivateMutation = useDeactivateCategory();

  const [selectedCategory, setSelectedCategory] =
    useState<Category | null>(null);

  const [showForm, setShowForm] = useState(false);

  const [actionError, setActionError] = useState("");

  if (isLoading) {
    return <p>Loading categories...</p>;
  }

  if (isError) {
    return (
      <div>
        <p>{error.message}</p>

        <button onClick={() => refetch()}>
          Retry
        </button>
      </div>
    );
  }

  const categories = data ?? [];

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
    <section className="space-y-6">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-2xl font-bold">
            Categories
          </h1>

          <p className="text-sm text-gray-500">
            Manage Scale Africa categories.
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedCategory(null);
            setShowForm(true);
          }}
          className="rounded-lg bg-black px-4 py-3 text-white"
        >
          + Create Category
        </button>

      </div>

      {/* Action Error */}

      {actionError && (
        <p className="text-sm text-red-600">
          {actionError}
        </p>
      )}

      {/* Form */}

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

      {/* Category List */}

      <div className="grid gap-4">

        {categories.length === 0 ? (
          <p className="rounded-lg border p-6 text-center text-gray-500">
            No categories found.
          </p>
        ) : (
          categories.map((category) => (
            <CategoryItem
              key={category.id}
              category={category}
              onEdit={(item) => {
                setSelectedCategory(item);
                setShowForm(true);
              }}
              onActivate={handleActivate}
              onDeactivate={handleDeactivate}
              isActivating={
                activateMutation.isPending &&
                activateMutation.variables === category.id
              }
              isDeactivating={
                deactivateMutation.isPending &&
                deactivateMutation.variables === category.id
              }
            />
          ))
        )}

      </div>

    </section>
  );
}
