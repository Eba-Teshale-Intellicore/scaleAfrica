import DashBoarLayout from "@/layouts/(admin)/dashboard/dashboard-layout";
import type { ReactNode } from "react";

export default function AdminLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <>
    <DashBoarLayout>
      {children}
    </DashBoarLayout>
  </>;
}
