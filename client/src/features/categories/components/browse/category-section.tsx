"use client";

import { useMemo } from "react";

import SubCategoriesCard from "./subcategory-card";
import { usePublicCategories } from "../../hooks/use-categories";
import { buildCategoryTree } from "@/lib/utils/category-tree";
import EmptyState from "@/components/feedback/empty-state";

export default function CategorySection() {
  const {
    data,
    isLoading,
    isError,
    error,
  } = usePublicCategories();

  const categories = data?.results ?? [];

  const categoryTree = useMemo(
    () => buildCategoryTree(categories),
    [categories]
  );

  if (isError) {
    return (
      <p className="text-destructive">
        {error instanceof Error
          ? error.message
          : "Failed to load categories."}
      </p>
    );
  }
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-10">
      <div className="mb-12">
        <h2 className="text-3xl font-bold">
          Browse all categories
        </h2>

        <p className="mt-2 text-muted-foreground">
          Find products and tools based on your interests.
        </p>
      </div>

      <div className="space-y-14">
        {isLoading && (
          <div className="grid gap-10">
            {Array.from({ length: 2 }).map((_, index) => (
              <section
                key={index}
                className="animate-pulse"
              >
                <div className="border-b border-border pb-5">
                  <div className="h-4 w-8 rounded bg-muted" />
                  <div className="mt-3 h-8 w-56 rounded bg-muted" />
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {Array.from({ length: 5 }).map((_, cardIndex) => (
                    <div
                      key={cardIndex}
                      className="h-30 rounded-xl border border-border bg-muted/50 p-6"
                    >
                      <div className="flex items-center justify-between">
                        <div className="h-8 w-20 rounded bg-muted" />
                        <div className="h-10 w-10 rounded-full bg-muted" />
                      </div>

                      <div className="mt-3 h-4 w-47 bg-muted" />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
        {!isLoading && categoryTree.length === 0 && (
          <p className="text-muted-foreground">
            <EmptyState title="No Categories found." message="No categories are currently available."/>
          </p>
        )}
        {!isLoading &&
          categoryTree.map((category, index) => (
            <section key={category.id}>
              <div className="border-b border-border pb-5">
                <span className="text-sm text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h2 className="mt-2 text-2xl font-bold">
                  {category.name}
                </h2>
              </div>

              <SubCategoriesCard category={category} />
            </section>
          ))}
      </div>
    </section>
  );
}
