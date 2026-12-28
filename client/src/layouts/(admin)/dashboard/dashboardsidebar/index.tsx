"use client";

import { useState } from "react";
import { Menu } from "lucide-react";

import SidebarHeader from "./sidebarheader";
import SideBarNav from "./sidebarnav";
import SideBarFoot from "./sidebarfoot";


interface DashBoarSidebarProps{
  isCollapsed: boolean;
  onToggle: () => void;
}
export default function DashBoarSidebar({isCollapsed, onToggle}: DashBoarSidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="fixed left-4 top-4 z-50 rounded-lg border p-2 lg:hidden"
        aria-label="Open sidebar"
        aria-expanded={isMobileOpen}
      >
        <Menu size={22} />
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex flex-col
          border-r border-border bg-surface lg:bg-card
          transition-all duration-300
          w-64
          ${isCollapsed ? "lg:w-20" : "lg:w-[255px]"}

          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}

          lg:sticky lg:top-0 lg:h-screen lg:translate-x-0
        `}
      >
        {/* Header */}
        <SidebarHeader
          isCollapsed={isCollapsed}
          onClose={() => setIsMobileOpen(false)}
          onToggle={onToggle}
        />

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto">
          <SideBarNav
            isCollapsed={isCollapsed}
            onClose={() => setIsMobileOpen(false)}
          />
        </div>

        {/* Footer */}
        <div className="shrink-0 border-t border-border p-3">
          <SideBarFoot isCollapsed={isCollapsed} />
        </div>

      </aside>

    </>
  );
}
