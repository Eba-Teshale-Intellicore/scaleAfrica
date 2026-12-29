"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CategoryTree } from "@/features/categories/types";

interface SubCategoriesCardProps {
  category: CategoryTree;
}
export default function SubCategoriesCard({category,}: SubCategoriesCardProps) {
  return (
    <>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {category.subcategories.map((sub) => (
          <Link
            key={sub.id}
            href={`/browse/${category.slug}/${sub.slug}`}
            className="group rounded-xl border border-border bg-background/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-accent/40 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                {sub.name}
              </h3>

              <span className="text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary">
                <ArrowUpRight />
              </span>
            </div>

            {/*<p className="mt-3 text-sm leading-6 text-muted-foreground">
              {sub.description}
            </p>*/}
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Explore AI tools that generate text, images, audio, and video.
            </p>
          </Link>
        ))}
      </div>
      <>
      </>
    </>
  )
}
