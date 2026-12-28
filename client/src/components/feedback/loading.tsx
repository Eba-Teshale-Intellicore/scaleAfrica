import { Loader2 } from "lucide-react";

interface LoadingProps {
  text?: string;
  size?: number;
  className?: string;
}

export default function Loading({
  text = "Loading...",
  size = 20,
  className = "",
} : LoadingProps) {
  return (
    <>
      <div
        className={`flex items-center justify-center gap-2 py-6 ${className}`}
        role="status"
        aria-live="polite"
      >
        <Loader2
          size={size}
          className="animate-spin text-primary"
        />
        <span className="text-sm text-muted-foreground">
          {text}
        </span>
      </div>
    </>
  )
}
