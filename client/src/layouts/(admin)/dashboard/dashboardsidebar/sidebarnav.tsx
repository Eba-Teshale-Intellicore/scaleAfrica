"use client";

import { Compass, LayoutDashboard, Tags } from "lucide-react"
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SideBarNavProps {
  isCollapsed: boolean;
  onClose: () => void;
}

const nav = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Category", href: "/dashboard/categories", icon: Tags },
  { label: "Settings", href: "/dashboard/settings", icon:  Compass}
]

export default function SideBarNav({ isCollapsed,onClose, }: SideBarNavProps) {
  const pathname = usePathname();

  return (
    <>
      <nav className="mt-10 flex-1 space-y-2 p-3"
        aria-label="Sidebar navigation"
      >
        {nav.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`));
          return (
            <>
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                title={isCollapsed ? item.label : undefined}
                aria-current={isActive ? "page" : undefined}
                className={`
                  group flex items-center gap-3 rounded-xl px-3 py-2.5
                  transition-colors

                  ${isActive
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "text-secondary-foreground hover:bg-muted"
                  }
                  ${isCollapsed ? "lg:justify-center lg:px-1" : ""}
                  `}
              >
                <Icon size={21} className="shrink-0" />
                <span className={isCollapsed ? "lg:hidden" : ""}>
                  {item.label}
                </span>
              </Link>
            </>
          )
        })}
      </nav>
    </>
  )
}
