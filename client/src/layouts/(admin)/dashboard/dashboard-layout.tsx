"use client";

import { useState } from "react";

import DashHeader from "./dashboard-header";
import DashBoarSidebar from "./dashboardsidebar/index";

export default function DashBoarLayout({ children }: { children: React.ReactNode }) {

  const [isCollapsed, setIsCollapsed] = useState(false);
  return (
    <>
      <div className={`min-h-screen bg-card lg:grid transition-[grid-template-columns] duration-300
          ${
          isCollapsed
          ? "lg:grid-cols-[80px_minmax(0,1fr)]"
          : "lg:grid-cols-[255px_minmax(0,1fr)]"
          }
          `}>
        <DashBoarSidebar
          isCollapsed={isCollapsed}
          onToggle={() => setIsCollapsed((prev) => !prev)}
        />
      <div className="min-w-0 flex-1">
        <DashHeader />
          <main className="p-4 sm:p-6 lg:p-8">
            {children}
          </main>
      </div>
    </div>
  </>
  )
}
