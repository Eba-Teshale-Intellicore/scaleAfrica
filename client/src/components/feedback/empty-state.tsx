import { Inbox, Plus, Search } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  message?: string;
  icon?: "inbox" | "search";
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export default function EmptyState({
  title = "No data available",
  message = "There is nothing to dispaly here yet.",
  icon = "inbox",
  actionLabel,
  onAction,
  className = "",
} : EmptyStateProps) {
  const Icon = icon === "search" ? Search : Inbox;
  return (
    <>
      <div
        className={`flex flex-col items-center justify-center gap-3 px-4 py-12 text-center ${className}`}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
          <Icon
            size={26}
            className="text-muted-foreground"
          />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-semibold">
            {title}
          </h3>

          <p className="max-w-md text-sm text-muted-foreground">
            {message}
          </p>
        </div>
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Plus size={16} />
            {actionLabel}
          </button>
        )}
      </div>
    </>
  )
}
