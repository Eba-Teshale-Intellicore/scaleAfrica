import { Suspense } from "react";

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export default function CategoryPage({
  params,
}: CategoryPageProps) {
  return (
    <Suspense fallback={<CategoryLoading />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({
  params,
}: CategoryPageProps) {
  const { category } = await params;

  return (
    <main className="container mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold capitalize">
        {category.replaceAll("-", " ")}
      </h1>

      <p className="mt-3 text-muted-foreground">
        Explore products in this category.
      </p>
    </main>
  );
}

function CategoryLoading() {
  return (
    <main className="container mx-auto px-6 py-10">
      <div className="h-8 w-64 animate-pulse rounded bg-muted" />
      <div className="mt-4 h-4 w-96 max-w-full animate-pulse rounded bg-muted" />
    </main>
  );
}
