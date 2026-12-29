export default function BrowseHero() {
  return (
    <>
      <section className="px-2 py-6">
        <div className="relative flex min-h-[420px] items-end overflow-hidden rounded-2xl bg-[url('/categ.webp')] bg-cover bg-center md:min-h-[520px]">
          <div className="absolute inset-0 bg-gradient-to-t from-accent/80 via-accent/50 to-accent/10" />

          <div className="relative z-10 max-w-3xl p-8 sm:p-12">
            <span className="mb-4 inline-block rounded-full border border-border px-4 py-2 text-sm">
              Explore the ecosystem
            </span>

            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Discover by Category
            </h1>

            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              Explore innovative African products, startups, and technologies
              shaping the future of African business.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
