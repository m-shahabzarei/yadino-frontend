import {PanelHeader} from "@/shared/layout/panel-header";
import {PanelSidebar} from "@/shared/layout/panel-sidebar";

interface PanelShellProps {
  children: React.ReactNode;
}

export function PanelShell({children}: PanelShellProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#eef2ff,transparent_36%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-start">
        <PanelSidebar />
        <main className="min-w-0 flex-1">
          <PanelHeader />
          {children}
        </main>
      </div>
    </div>
  );
}
