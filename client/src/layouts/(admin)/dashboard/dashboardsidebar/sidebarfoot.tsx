import Link from "next/link";
import { ExternalLink } from "lucide-react";

interface SideBarFootProps {
  isCollapsed: boolean;
}

export default function SideBarFoot({
  isCollapsed,
}: SideBarFootProps) {

  return (
    <div className="rounded-2xl bg-primary p-3">
      <Link
        href="/"
        title="Visit Website"
        aria-label="Visit Website"
        className="flex items-center justify-center gap-2 rounded-xl border border-primary-foreground/20 px-3 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary-foreground/10"
      >
        <ExternalLink size={16} />
        <span className={isCollapsed ? "lg:hidden" : ""}>
          Visit Website
        </span>
      </Link>
    </div>
  );
}
