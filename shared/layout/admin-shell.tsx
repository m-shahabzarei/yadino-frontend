import {Badge} from "@/components/ui/badge";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {adminProfile} from "@/mock/admin-profile";
import {AdminSidebar} from "@/shared/layout/admin-sidebar";

interface AdminShellProps {
  children: React.ReactNode;
}

export function AdminShell({children}: AdminShellProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#ede9fe,transparent_34%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[20rem_minmax(0,1fr)] lg:items-start">
        <AdminSidebar />
        <main className="min-w-0 space-y-6">
          <Card className="overflow-hidden border-accent/10 bg-gradient-to-l from-accent/6 via-white to-white">
            <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2">
                <Badge>Admin</Badge>
                <CardTitle>کنترل‌سنتر مدیریت یادینو</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-7 text-muted-foreground">
                این بخش برای مدیریت کاربران، پلن‌ها و آمادگی عملیاتی محصول طراحی شده و ساختار آن برای اتصال مستقیم به API آماده است.
              </p>
              <p className="mt-3 text-xs text-muted-foreground">مسئول جاری: {adminProfile.fullName}</p>
            </CardContent>
          </Card>
          {children}
        </main>
      </div>
    </div>
  );
}
