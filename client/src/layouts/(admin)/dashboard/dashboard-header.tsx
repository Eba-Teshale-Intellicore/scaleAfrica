export default function DashHeader() {
  return (
    <>
      <header className="sticky top-0 z-30 flex shrink-0 h-16 items-center justify-between border-b border-border bg-surface px-4 backdrop-blur-xl sm:px-8">
        <h1 className="truncate text-base font-semibold">WorkSpace</h1>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">Eba Tes</span>
          <div className="grid size-8 place-items-center rounded-full bg-accent-200 text-xs font-bold text-neutral-900">ET</div>
        </div>
      </header>
    </>
  )
}
