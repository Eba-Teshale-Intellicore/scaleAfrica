"use client";

import Link from "next/link";
import { X,PanelLeftClose, PanelLeftOpen,} from "lucide-react";

interface SidebarHeaderProps {
  isCollapsed: boolean;
  onClose: () => void;
  onToggle: () => void;
}

export default function SidebarHeader({ isCollapsed,onClose,onToggle, }: SidebarHeaderProps) {

  return (
    <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-4">
      <Link
        href="/dashboard"
        className="flex min-w-0 items-center gap-3"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
          S
        </span>
        <span className={`${isCollapsed ? "lg:hidden" : ""} font-semibold`}>
          Scale Africa
        </span>
      </Link>
      {/* Desktop Collapse */}
      <button
        onClick={onToggle}
        className="hidden rounded-lg p-2 hover:bg-accent lg:flex"
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {isCollapsed ? (
          <PanelLeftOpen size={20} />
        ) : (
          <PanelLeftClose size={20} />
        )}
      </button>
      {/* Mobile Close */}
      <button
        onClick={onClose}
        className="rounded-lg p-2 hover:bg-accent lg:hidden"
        aria-label="Close sidebar"
      >
        <X size={20} />
      </button>
    </div>
  );
}
