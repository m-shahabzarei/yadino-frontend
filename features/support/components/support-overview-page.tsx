import Link from "next/link";
import {Clock3, Mail, PhoneCall, Ticket} from "lucide-react";

import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {supportContact} from "@/mock";

const supportChannels = [
  {
    title: "ایمیل پشتیبانی",
    value: supportContact.email,
    href: `mailto:${supportContact.email}`,
    icon: Mail,
  },
  {
    title: "شماره تماس",
    value: supportContact.phone,
    href: `tel:${supportContact.phone}`,
    icon: PhoneCall,
  },
  {
    title: "زمان پاسخ‌گویی",
    value: supportContact.availability,
    icon: Clock3,
  },
];

export function SupportOverviewPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">پشتیبانی</h1>
        <p className="max-w-3xl text-base leading-8 text-muted-foreground">
          اگر در استفاده از ابزارها، اشتراک یا پنل کاربری به مشکل خوردید، از همین بخش با تیم پشتیبانی در تماس باشید.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <Card>
          <CardHeader>
            <CardTitle>راه‌های ارتباطی</CardTitle>
            <CardDescription>جیمیل و شماره تماس پشتیبانی برای پیگیری سریع‌تر در اختیار شماست.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            {supportChannels.map((channel) => {
              const Icon = channel.icon;

              return (
                <div key={channel.title} className="rounded-[1.75rem] bg-surface p-5">
                  <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                    <Icon className="size-5" />
                  </div>
                  <p className="text-sm text-muted-foreground">{channel.title}</p>
                  {channel.href ? (
                    <a href={channel.href} className="mt-2 block text-base font-semibold text-foreground hover:text-accent" dir="ltr">
                      {channel.value}
                    </a>
                  ) : (
                    <p className="mt-2 text-base font-semibold text-foreground">{channel.value}</p>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="border-accent/20 bg-gradient-to-br from-accent/8 via-white to-white">
          <CardHeader>
            <Badge>تیکت پشتیبانی</Badge>
            <CardTitle className="mt-2">ثبت و پیگیری تیکت</CardTitle>
            <CardDescription className="leading-7">
              در صفحه تیکت‌ها سابقه درخواست‌ها، پاسخ‌های ادمین و وضعیت هر تیکت فقط با دو حالت باز و بسته نمایش داده می‌شود.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="rounded-[1.75rem] bg-white/80 p-5 shadow-sm">
              <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-foreground/5 text-foreground">
                <Ticket className="size-5" />
              </div>
              <p className="text-sm leading-7 text-muted-foreground">
                برای ایجاد تیکت جدید فقط کافی است متن خود را بنویسید. ارسال فایل، دسته‌بندی یا اقدام اضافه در این نسخه فعال نیست.
              </p>
            </div>
            <Button asChild variant="primary" className="w-full sm:w-auto">
              <Link href="/support/tickets">ورود به صفحه تیکت پشتیبانی</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
