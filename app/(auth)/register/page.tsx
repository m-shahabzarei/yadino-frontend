import type {Metadata} from "next";

import {AuthForm} from "@/features/auth/components/auth-form";

export const metadata: Metadata = {
  title: "ثبت‌نام",
  description: "ساخت حساب کاربری در یادینو و شروع استفاده از ابزارهای هوش مصنوعی آموزشی.",
};

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#ede9fe,transparent_32%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
        <div className="space-y-6 text-right">
          <span className="inline-flex rounded-full border border-accent-strong/20 bg-accent-strong/10 px-4 py-2 text-sm text-accent-strong">
            شروع رایگان
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            در چند دقیقه یادینو را برای تیم آموزشی خود فعال کنید.
          </h1>
          <p className="max-w-xl text-lg leading-9 text-muted-foreground">
            ساختار محصول از ابتدا برای رشد، مقیاس‌پذیری و اتصال آسان به سرویس‌های بک‌اند طراحی شده است.
          </p>
        </div>
        <div className="flex justify-center lg:justify-end">
          <AuthForm mode="register" />
        </div>
      </div>
    </main>
  );
}
