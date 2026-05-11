"use client";

import {zodResolver} from "@hookform/resolvers/zod";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {useTranslations} from "next-intl";
import {useForm} from "react-hook-form";
import {z} from "zod";

import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Input} from "@/components/ui/input";
import {siteConfig} from "@/lib/site";
import {useAuthStore} from "@/stores/auth-store";
import {Logo} from "@/shared/branding/logo";

const authSchema = z.object({
  username: z.string().min(3, "نام کاربری باید حداقل ۳ کاراکتر باشد."),
  mobile: z.string().regex(/^09\d{9}$/, "شماره موبایل معتبر وارد کنید."),
  password: z.string().min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد."),
});

type AuthFormValues = z.infer<typeof authSchema>;

interface AuthFormProps {
  mode: "login" | "register";
}

export function AuthForm({mode}: AuthFormProps) {
  const t = useTranslations("auth");
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  const {
    register,
    handleSubmit,
    formState: {errors, isSubmitting},
  } = useForm<AuthFormValues>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      username: "sara.teacher",
      mobile: "09123456789",
      password: "12345678",
    },
  });

  const title = mode === "login" ? t("loginTitle") : t("registerTitle");
  const description = mode === "login" ? t("loginDescription") : t("registerDescription");
  const submitLabel = mode === "login" ? t("submitLogin") : t("submitRegister");
  const alternateHref = mode === "login" ? "/register" : "/login";
  const alternateLabel = mode === "login" ? t("register") : t("login");

  async function onSubmit(values: AuthFormValues) {
    setUser({username: values.username, mobile: values.mobile});
    router.push(siteConfig.cta.panel);
  }

  return (
    <Card className="w-full max-w-xl overflow-hidden border-accent/10 bg-white/90 backdrop-blur">
      <CardHeader className="space-y-6">
        <Logo href="/" />
        <div className="space-y-2">
          <CardTitle className="text-2xl">{title}</CardTitle>
          <CardDescription className="text-base leading-7">{description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="username" className="text-sm font-medium text-foreground">
              {t("username")}
            </label>
            <Input id="username" {...register("username")} />
            {errors.username ? <p className="text-sm text-rose-500">{errors.username.message}</p> : null}
          </div>

          <div className="space-y-2">
            <label htmlFor="mobile" className="text-sm font-medium text-foreground">
              {t("mobile")}
            </label>
            <Input id="mobile" dir="ltr" className="text-right" {...register("mobile")} />
            {errors.mobile ? <p className="text-sm text-rose-500">{errors.mobile.message}</p> : null}
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-foreground">
              {t("password")}
            </label>
            <Input id="password" type="password" dir="ltr" className="text-right" {...register("password")} />
            {errors.password ? <p className="text-sm text-rose-500">{errors.password.message}</p> : null}
          </div>

          <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
            {submitLabel}
          </Button>

          <div className="rounded-2xl border border-dashed border-border bg-surface/70 p-4 text-sm leading-7 text-muted-foreground">
            {t("hint")}
          </div>

          <p className="text-center text-sm text-muted-foreground">
            <Link href={alternateHref} className="font-medium text-accent transition hover:text-accent-strong">
              {alternateLabel}
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
