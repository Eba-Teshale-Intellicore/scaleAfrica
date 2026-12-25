import DashHeader from "./dashboard-header";
import DashBoarSidebar from "./dashboardsidebar/index";

export default function DashBoarLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
    <div className="min-h-screen bg-card md:grid md:grid-cols-[240px_1fr]">
      <DashBoarSidebar />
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
