"use client";

import {motion} from "framer-motion";
import {ArrowLeft, Check, Sparkles, Stars, WandSparkles} from "lucide-react";
import Link from "next/link";
import {useTranslations} from "next-intl";

import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger} from "@/components/ui/tooltip";
import {aiTools, subscriptions} from "@/mock";
import {siteConfig} from "@/lib/site";
import {formatPrice} from "@/lib/utils";
import {Logo} from "@/shared/branding/logo";
import {SectionHeading} from "@/shared/sections/section-heading";

const landingFeatures = [
  {
    title: "جریان کاری یکپارچه",
    description: "از ایده تا خروجی نهایی، همه ابزارها در یک فضای کاری تمیز و حرفه‌ای کنار هم قرار گرفته‌اند.",
  },
  {
    title: "معماری آماده رشد",
    description: "همه صفحه‌ها و داده‌ها به‌صورت ماژولار طراحی شده‌اند تا اتصال به بک‌اند در مراحل بعدی بدون دردسر انجام شود.",
  },
  {
    title: "تجربه فارسی و RTL واقعی",
    description: "چیدمان، تایپوگرافی، فاصله‌گذاری و رفتار رابط از ابتدا برای کاربران فارسی‌زبان طراحی شده است.",
  },
];

const faqs = [
  {
    q: "آیا یادینو همین حالا به بک‌اند متصل است؟",
    a: "خیر. این نسخه با داده‌های آزمایشی ساخته شده اما ساختار آن برای اتصال سریع به API و سرویس‌های واقعی آماده است.",
  },
  {
    q: "آیا می‌توان بعداً چند زبان به محصول اضافه کرد؟",
    a: "بله. لایه ترجمه با next-intl چیده شده تا اضافه‌کردن زبان‌های جدید در فازهای بعدی ساده باشد.",
  },
  {
    q: "این محصول برای چه کسانی طراحی شده است؟",
    a: "برای مدرس‌ها، استادان، تولیدکنندگان محتوا، تیم‌های آموزشی و سازمان‌هایی که به خروجی سریع و باکیفیت نیاز دارند.",
  },
];

export function LandingPage() {
  const t = useTranslations("landing");

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,#eef2ff,transparent_34%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)]">
        <header className="sticky top-0 z-40 border-b border-white/70 bg-white/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <Logo />
            <div className="hidden items-center gap-3 sm:flex">
              <Button variant="ghost" asChild>
                <Link href={siteConfig.cta.secondary}>{t("secondaryCta")}</Link>
              </Button>
              <Button variant="primary" asChild>
                <Link href={siteConfig.cta.primary}>{t("primaryCta")}</Link>
              </Button>
            </div>
          </div>
        </header>

        <main>
          <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
              <motion.div
                initial={{opacity: 0, y: 24}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.6}}
                className="space-y-8"
              >
                <Badge className="gap-2 rounded-full px-4 py-2 text-sm">
                  <Sparkles className="size-4" />
                  {t("eyebrow")}
                </Badge>
                <div className="space-y-5">
                  <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                    {t("title")}
                  </h1>
                  <p className="max-w-2xl text-lg leading-9 text-muted-foreground">{t("description")}</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button variant="primary" size="lg" asChild>
                    <Link href={siteConfig.cta.primary}>
                      {t("primaryCta")}
                      <ArrowLeft className="size-4" />
                    </Link>
                  </Button>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="secondary" size="lg" asChild>
                        <Link href={siteConfig.cta.panel}>{t("secondaryCta")}</Link>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>نمایش پنل ساخته‌شده با داده‌ی آزمایشی</TooltipContent>
                  </Tooltip>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {Object.values(t.raw("stats") as Record<string, string>).map((item) => (
                    <Card key={item} className="border-white/70 bg-white/80 backdrop-blur">
                      <CardContent className="p-5 text-sm font-medium text-foreground">{item}</CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{opacity: 0, x: -24}}
                animate={{opacity: 1, x: 0}}
                transition={{duration: 0.7, delay: 0.1}}
                className="relative"
              >
                <div className="absolute -inset-8 rounded-full bg-accent/10 blur-3xl" />
                <Card className="relative overflow-hidden border-accent/10 bg-white/85">
                  <CardHeader className="flex flex-row items-center justify-between gap-4 border-b border-border/60 bg-surface/60">
                    <div>
                      <CardTitle className="text-xl">فضای کاری هوش مصنوعی یادینو</CardTitle>
                      <CardDescription className="mt-2 text-sm leading-7">
                        تجربه‌ای مینیمال، سریع و آماده رشد برای ساخت محتوای آموزشی.
                      </CardDescription>
                    </div>
                    <div className="flex size-14 items-center justify-center rounded-3xl bg-gradient-to-br from-accent to-accent-strong text-white shadow-lg shadow-accent/25">
                      <WandSparkles className="size-6" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-5 p-6">
                    {aiTools.slice(0, 4).map((tool, index) => (
                      <motion.div
                        key={tool.id}
                        initial={{opacity: 0, y: 16}}
                        animate={{opacity: 1, y: 0}}
                        transition={{delay: 0.15 * index}}
                        className="flex items-start justify-between gap-4 rounded-3xl border border-border/70 bg-white p-4"
                      >
                        <div>
                          <p className="text-sm font-semibold text-foreground">{tool.title}</p>
                          <p className="mt-2 text-sm leading-7 text-muted-foreground">{tool.description}</p>
                        </div>
                        {tool.badge ? <Badge>{tool.badge}</Badge> : <Stars className="mt-1 size-5 text-accent" />}
                      </motion.div>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </section>

          <section className="px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl space-y-10">
              <SectionHeading
                title={t("featureTitle")}
                description={t("featureDescription")}
              />
              <div className="grid gap-6 lg:grid-cols-3">
                {landingFeatures.map((feature) => (
                  <Card key={feature.title} className="bg-white/90">
                    <CardHeader>
                      <div className="mb-2 flex size-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                        <Sparkles className="size-5" />
                      </div>
                      <CardTitle>{feature.title}</CardTitle>
                      <CardDescription className="leading-7">{feature.description}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <section className="px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl space-y-10">
              <SectionHeading
                eyebrow="ابزارهای اصلی"
                title="هر ابزار برای یک خروجی واقعی طراحی شده است"
                description="از گفت‌وگو و طراحی درس تا ساخت ارائه و رسانه؛ همه‌چیز در قالب کارت‌های آماده استفاده در دسترس است."
              />
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {aiTools.map((tool) => (
                  <Card key={tool.id} className="group border-border/70 bg-white/95 transition hover:-translate-y-1 hover:border-accent/20">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary">{tool.title}</Badge>
                        {tool.badge ? <Badge>{tool.badge}</Badge> : null}
                      </div>
                      <CardTitle className="text-xl">{tool.ctaLabel}</CardTitle>
                      <CardDescription className="leading-7">{tool.description}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <section className="px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl space-y-10">
              <SectionHeading
                title={t("pricingTitle")}
                description={t("pricingDescription")}
              />
              <div className="grid gap-6 lg:grid-cols-3">
                {subscriptions.map((plan) => (
                  <Card key={plan.id} className={plan.highlight ? "border-accent bg-white shadow-[0_28px_90px_-38px_rgba(99,102,241,0.42)]" : "bg-white"}>
                    <CardHeader>
                      <div className="flex items-center justify-between gap-3">
                        <CardTitle>{plan.name}</CardTitle>
                        {plan.highlight ? <Badge>پیشنهادی</Badge> : null}
                      </div>
                      <CardDescription className="leading-7">{plan.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-5">
                      <div className="text-3xl font-semibold text-foreground">
                        {plan.priceMonthly === 0 ? "رایگان" : `${formatPrice(plan.priceMonthly)} تومان`}
                        <span className="mr-2 text-sm font-normal text-muted-foreground">/ ماهانه</span>
                      </div>
                      <ul className="space-y-3 text-sm text-muted-foreground">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3 rounded-2xl bg-surface/70 px-4 py-3">
                            <Check className="mt-0.5 size-4 text-accent" />
                            <span className="leading-7">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <section className="px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl space-y-10">
              <SectionHeading title={t("faqTitle")} description={t("faqDescription")} />
              <div className="grid gap-5 lg:grid-cols-3">
                {faqs.map((faq) => (
                  <Card key={faq.q} className="bg-white/90">
                    <CardHeader>
                      <CardTitle className="text-xl leading-9">{faq.q}</CardTitle>
                      <CardDescription className="leading-8">{faq.a}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-border/70 px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="font-medium text-foreground">{t("footerText")}</p>
            </div>
            <div className="flex gap-3">
              <Button variant="ghost" asChild>
                <Link href={siteConfig.cta.secondary}>ورود</Link>
              </Button>
              <Button variant="primary" asChild>
                <Link href={siteConfig.cta.primary}>شروع رایگان</Link>
              </Button>
            </div>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  );
}
