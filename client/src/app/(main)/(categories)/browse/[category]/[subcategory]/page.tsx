import { Suspense } from "react";

interface SubCategoryPageProps {
  params: Promise<{
    category: string;
    subcategory: string;
  }>;
}

export default function SubCategoryPage({
  params,
}: SubCategoryPageProps) {
  return (
    <Suspense fallback={<SubCategoryLoading />}>
      <SubCategoryContent params={params} />
    </Suspense>
  );
}

async function SubCategoryContent({
  params,
}: SubCategoryPageProps) {
  const { category, subcategory } = await params;

  return (
    <main className="container mx-auto px-6 py-10">
      <div className="mb-6 text-sm text-muted-foreground">
        Home / Categories /{category} / {subcategory}
      </div>

      <h1 className="text-3xl font-bold capitalize">
        {subcategory.replaceAll("-", " ")}
      </h1>

      <p className="mt-3 text-muted-foreground">
        Discover products and tools in this subcategory.
      </p>
    </main>
  );
}

function SubCategoryLoading() {
  return (
    <main className="container mx-auto px-6 py-10">
      <div className="h-8 w-64 animate-pulse rounded bg-muted" />
      <div className="mt-4 h-4 w-96 max-w-full animate-pulse rounded bg-muted" />
    </main>
  );
}
