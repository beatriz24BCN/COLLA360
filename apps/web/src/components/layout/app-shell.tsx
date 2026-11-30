import type { ReactNode } from "react";
import { MobileBottomNavigation, MobileHeader } from "@/components/layout/mobile-navigation";
import { Sidebar } from "@/components/layout/sidebar";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="app-shell">
      <Sidebar />
      <MobileHeader />
      <main className="app-main" id="main-content">
        {children}
      </main>
      <MobileBottomNavigation />
    </div>
  );
}
