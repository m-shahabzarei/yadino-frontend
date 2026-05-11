import {Search} from "lucide-react";

import {Input} from "@/components/ui/input";
import {PanelSidebar} from "@/shared/layout/panel-sidebar";

export function PanelHeader() {
  return (
    <header className="mb-8 flex flex-col gap-4 lg:hidden">
      <div className="flex items-center justify-between gap-3">
        <PanelSidebar />
      </div>
      <div className="relative">
        <Search className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="جست‌وجو در ابزارها و صفحات" className="pr-11" />
      </div>
    </header>
  );
}
