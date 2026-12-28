"use client";

import Link from "next/link";
import { X,PanelLeftClose, PanelLeftOpen, ChevronLeft, ChevronRight} from "lucide-react";

interface SidebarHeaderProps {
  isCollapsed: boolean;
  onClose: () => void;
  onToggle: () => void;
}

export default function SidebarHeader({ isCollapsed,onClose,onToggle, }: SidebarHeaderProps) {

  return (
    <div className="flex h-16 shrink-0 items-center justify-between gap-1 border-b border-border px-2">
      <Link
        href="/dashboard"
        className={`
          group relative flex min-w-0 items-center gap-3
          ${isCollapsed ? "lg:flex-1 lg:justify-center" : ""}`}
      >
        <span className="relative flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
          <span className="transition-opacity group-hover:lg:opacity-0">
            S
          </span>
          {/* Hover Chevron */}
          {isCollapsed && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggle();
              }}
              className="
                absolute inset-0 z-10
                flex items-center justify-center
                rounded-full opacity-0 bg-accent
                transition-opacity
                group-hover:opacity-100
                focus-visible:opacity-100
              "
              aria-label="Expand sidebar"
              title="Expand sidebar"
            >
              <ChevronRight size={20} />
            </button>
          )}
        </span>
        <span className={`${isCollapsed ? "lg:hidden" : ""} font-semibold`}>
          Scale Africa
        </span>

      </Link>
      {/* Desktop Collapse */}
      {!isCollapsed && (
        <button
          onClick={onToggle}
          className="hidden shrink-0 rounded-full p-2 hover:bg-accent lg:flex"
          aria-label="Collapse sidebar"
          title="Collapse sidebar"
        >
          <ChevronLeft size={20} />
        </button>
      )}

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
