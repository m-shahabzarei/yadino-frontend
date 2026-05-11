"use client";

import {motion} from "framer-motion";
import {ArrowRight, Download, PencilLine, RotateCcw, Sparkles} from "lucide-react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {useEffect} from "react";

import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {EmptyState} from "@/components/ui/empty-state";
import {Progress} from "@/components/ui/progress";
import {Skeleton} from "@/components/ui/skeleton";
import {createInitialToolDraft} from "@/mock";
import {useGenerationStore} from "@/stores/generation-store";
import {useSubscriptionStore} from "@/stores/subscription-store";
import {useToolsStore} from "@/stores/tools-store";
import type {AiTool, ToolExperience} from "@/types";
import {ToolPageTransition} from "./tool-page-transition";
import {ToolResultPreview} from "./tool-result-preview";

interface ToolGenerationPageProps {
  tool: AiTool;
  experience: ToolExperience;
}

export function ToolGenerationPage({tool, experience}: ToolGenerationPageProps) {
  const router = useRouter();
  const storedDraft = useToolsStore((state) => state.drafts[tool.slug]);
  const draft = storedDraft ?? createInitialToolDraft(tool.slug);
  const session = useGenerationStore((state) => state.sessions[tool.slug]);
  const startSession = useGenerationStore((state) => state.startSession);
  const updateProgress = useGenerationStore((state) => state.updateProgress);
  const completeSession = useGenerationStore((state) => state.completeSession);
  const retrySession = useGenerationStore((state) => state.retrySession);
  const consumeUsage = useSubscriptionStore((state) => state.consumeUsage);

  useEffect(() => {
    if (!draft.prompt.trim()) {
      return;
    }

    if (!session) {
      startSession(tool.slug, draft);
    }
  }, [draft, session, startSession, tool.slug]);

  useEffect(() => {
    if (!session || session.status !== "loading") {
      return;
    }

    const steps = experience.progressSteps;
    const lastIndex = steps.length - 1;
    const delay = session.progress === 0 ? 400 : 900;

    const timer = window.setTimeout(() => {
      if (session.progress === 0) {
        updateProgress(tool.slug, steps[0]?.percent ?? 20, 0);
        return;
      }

      if (session.currentStep < lastIndex) {
        const nextIndex = session.currentStep + 1;
        updateProgress(tool.slug, steps[nextIndex]?.percent ?? 100, nextIndex);
        return;
      }

      completeSession(tool.slug);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [completeSession, experience.progressSteps, session, tool.slug, updateProgress]);

  if (!draft.prompt.trim()) {
    return (
      <ToolPageTransition>
        <EmptyState
          title={experience.emptyTitle}
          description={experience.emptyDescription}
          className="min-h-[28rem]"
        />
      </ToolPageTransition>
    );
  }

  const currentStep = session ? experience.progressSteps[Math.min(session.currentStep, experience.progressSteps.length - 1)] : null;

  function handleRetry() {
    retrySession(tool.slug, draft);
    consumeUsage(tool.slug, tool.usageCost);
  }

  return (
    <ToolPageTransition>
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <Link href="/tools" className="transition hover:text-foreground">
          ابزارها
        </Link>
        <span>/</span>
        <Link href={`/tools/${tool.slug}`} className="transition hover:text-foreground">
          {tool.shortTitle}
        </Link>
        <span>/</span>
        <span className="text-foreground">تولید</span>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <Badge>{tool.shortTitle}</Badge>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{experience.resultTitle}</h1>
          <p className="max-w-3xl text-base leading-8 text-muted-foreground">{experience.resultDescription}</p>
        </div>

        {session?.status === "success" && session.result ? (
          <>
            <ToolResultPreview tool={tool} result={session.result} />
            <Card>
              <CardContent className="flex flex-col gap-3 p-6 sm:flex-row sm:flex-wrap">
                <Button variant="primary" size="lg" className="sm:flex-1">
                  <Download className="size-4" />
                  {session.result.downloadableLabel}
                </Button>
                <Button variant="secondary" size="lg" onClick={handleRetry}>
                  <RotateCcw className="size-4" />
                  تولید دوباره
                </Button>
                <Button variant="ghost" size="lg" onClick={() => router.push(`/tools/${tool.slug}`)}>
                  <PencilLine className="size-4" />
                  ویرایش ورودی
                </Button>
              </CardContent>
            </Card>
          </>
        ) : (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
            <Card>
              <CardHeader>
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-2">
                    <CardTitle className="text-2xl">در حال آماده‌سازی خروجی</CardTitle>
                    <CardDescription className="text-base leading-8">
                      {currentStep?.description ?? "در حال شروع فرایند تولید و آماده‌سازی پیش‌نمایش خروجی."}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm text-accent">
                    <Sparkles className="size-4" />
                    {session?.progress ?? 0}%
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <Progress value={session?.progress ?? 0} className="h-3" />
                <div className="grid gap-4 md:grid-cols-3">
                  {experience.progressSteps.map((step, index) => {
                    const active = (session?.currentStep ?? 0) >= index || (session?.progress ?? 0) >= step.percent;
                    return (
                      <motion.div
                        key={step.label}
                        initial={{opacity: 0, y: 10}}
                        animate={{opacity: 1, y: 0}}
                        className={`rounded-3xl border p-4 transition ${active ? "border-accent/30 bg-accent/6" : "border-border bg-white"}`}
                      >
                        <p className="text-sm font-semibold text-foreground">{step.label}</p>
                        <p className="mt-2 text-xs leading-6 text-muted-foreground">{step.description}</p>
                      </motion.div>
                    );
                  })}
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <Card className="bg-white/95">
                    <CardHeader>
                      <CardTitle className="text-xl">پیش‌نمایش خروجی</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Skeleton className="h-8 w-1/3" />
                      <Skeleton className="h-5 w-full" />
                      <Skeleton className="h-5 w-5/6" />
                      <Skeleton className="h-40 w-full rounded-[2rem]" />
                    </CardContent>
                  </Card>
                  <Card className="bg-white/95">
                    <CardHeader>
                      <CardTitle className="text-xl">ساختار نهایی</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Skeleton className="h-20 w-full rounded-[2rem]" />
                      <Skeleton className="h-20 w-full rounded-[2rem]" />
                      <Skeleton className="h-20 w-full rounded-[2rem]" />
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>

            <Card className="h-fit xl:sticky xl:top-6">
              <CardHeader>
                <CardTitle>ورودی فعلی</CardTitle>
                <CardDescription>خلاصه تنظیماتی که برای این خروجی استفاده شده است.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-muted-foreground">
                <div className="rounded-3xl bg-surface p-4 leading-7">{draft.prompt}</div>
                <div className="space-y-3">
                  {Object.entries(draft.settings).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm">
                      <span className="text-xs text-muted-foreground">{key}</span>
                      <span className="font-medium text-foreground">{value}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-3">
                  <Button variant="secondary" onClick={() => router.push(`/tools/${tool.slug}`)}>
                    <ArrowRight className="size-4" />
                    بازگشت به ویرایش
                  </Button>
                  <Button variant="ghost" onClick={handleRetry}>
                    <RotateCcw className="size-4" />
                    شروع دوباره
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </ToolPageTransition>
  );
}
