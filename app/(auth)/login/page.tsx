import type {Metadata} from "next";

import {AuthForm} from "@/features/auth/components/auth-form";

export const metadata: Metadata = {
  title: "ورود",
  description: "ورود به حساب کاربری یادینو و دسترسی به ابزارهای هوش مصنوعی آموزشی.",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#eef2ff,transparent_32%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
        <div className="space-y-6 text-right">
          <span className="inline-flex rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm text-accent">
            ورود سریع و امن
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            فضای کاری آموزشی خود را دوباره از همین‌جا ادامه دهید.
          </h1>
          <p className="max-w-xl text-lg leading-9 text-muted-foreground">
            پنل یادینو برای مدرس‌ها و تیم‌های محتوا طراحی شده تا تولید خروجی‌های هوش مصنوعی را در یک تجربه فارسی و سریع مدیریت کنند.
          </p>
        </div>
        <div className="flex justify-center lg:justify-end">
          <AuthForm mode="login" />
        </div>
      </div>
    </main>
  );
}
