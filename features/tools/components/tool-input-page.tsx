"use client";

import {motion} from "framer-motion";
import {ArrowLeft, FileUp, Sparkles, WandSparkles} from "lucide-react";
import Link from "next/link";
import {useRouter} from "next/navigation";

import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Textarea} from "@/components/ui/textarea";
import {Progress} from "@/components/ui/progress";
import {createInitialToolDraft} from "@/mock";
import {useGenerationStore} from "@/stores/generation-store";
import {useSubscriptionStore} from "@/stores/subscription-store";
import {useToolsStore} from "@/stores/tools-store";
import type {AiTool, ToolExperience} from "@/types";
import {ToolPageTransition} from "./tool-page-transition";

interface ToolInputPageProps {
  tool: AiTool;
  experience: ToolExperience;
}

export function ToolInputPage({tool, experience}: ToolInputPageProps) {
  const router = useRouter();
  const storedDraft = useToolsStore((state) => state.drafts[tool.slug]);
  const draft = storedDraft ?? createInitialToolDraft(tool.slug);
  const setPrompt = useToolsStore((state) => state.setPrompt);
  const setSetting = useToolsStore((state) => state.setSetting);
  const setUploadedFileName = useToolsStore((state) => state.setUploadedFileName);
  const markRecent = useToolsStore((state) => state.markRecent);
  const startSession = useGenerationStore((state) => state.startSession);
  const consumeUsage = useSubscriptionStore((state) => state.consumeUsage);
  const metrics = useSubscriptionStore((state) => state.metrics);
  const creditMetric = metrics.find((metric) => metric.id === "usage-credits");

  function handleGenerate() {
    const prompt = draft.prompt.trim() || experience.suggestions[0]?.prompt || "";
    const nextDraft = {
      ...draft,
      prompt,
      title: prompt.slice(0, 36) || tool.shortTitle,
      updatedAt: new Date().toISOString(),
    };

    setPrompt(tool.slug, prompt);
    startSession(tool.slug, nextDraft);
    consumeUsage(tool.slug, tool.usageCost);
    markRecent(tool.slug);
    router.push(`/tools/${tool.slug}/generate`);
  }

  return (
    <ToolPageTransition>
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <Link href="/tools" className="transition hover:text-foreground">
          ابزارها
        </Link>
        <span>/</span>
        <span className="text-foreground">{tool.shortTitle}</span>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-6">
          <motion.div initial={{opacity: 0, y: 14}} animate={{opacity: 1, y: 0}} className="space-y-4">
            <Badge>{tool.shortTitle}</Badge>
            <div className="space-y-3">
              <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{experience.introTitle}</h1>
              <p className="max-w-3xl text-base leading-8 text-muted-foreground">{experience.introDescription}</p>
            </div>
          </motion.div>

          <Card>
            <CardHeader>
              <CardTitle>{experience.promptLabel}</CardTitle>
              <CardDescription>{experience.resultDescription}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <Textarea
                value={draft.prompt}
                placeholder={experience.promptPlaceholder}
                onChange={(event) => setPrompt(tool.slug, event.target.value)}
              />
              <div className="flex flex-wrap gap-3">
                {experience.suggestions.map((suggestion) => (
                  <Button
                    key={suggestion.id}
                    type="button"
                    variant="secondary"
                    className="h-auto rounded-full px-4 py-2"
                    onClick={() => setPrompt(tool.slug, suggestion.prompt)}
                  >
                    {suggestion.title}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <Card>
              <CardHeader>
                <CardTitle>تنظیمات ابزار</CardTitle>
                <CardDescription>تنظیمات خروجی را متناسب با نوع محتوا و مخاطب خود انتخاب کنید.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-5 md:grid-cols-2">
                {experience.settings.map((setting) => (
                  <div key={setting.key} className="space-y-3 rounded-3xl bg-surface/80 p-4 md:p-5">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-foreground">{setting.label}</p>
                      <p className="text-xs leading-6 text-muted-foreground">{setting.description}</p>
                    </div>
                    {setting.type === "select" ? (
                      <select
                        className="h-11 w-full rounded-2xl border border-border bg-white px-4 text-sm outline-none focus:border-accent"
                        value={draft.settings[setting.key] ?? setting.defaultValue}
                        onChange={(event) => setSetting(tool.slug, setting.key, event.target.value)}
                      >
                        {setting.options?.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    ) : null}
                    {setting.type === "textarea" ? (
                      <Textarea
                        className="min-h-24"
                        value={draft.settings[setting.key] ?? setting.defaultValue}
                        placeholder={setting.placeholder}
                        onChange={(event) => setSetting(tool.slug, setting.key, event.target.value)}
                      />
                    ) : null}
                    {setting.type === "range" ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{setting.min}</span>
                          <span className="rounded-full bg-white px-3 py-1 text-foreground">
                            {draft.settings[setting.key] ?? setting.defaultValue}
                          </span>
                          <span>{setting.max}</span>
                        </div>
                        <input
                          type="range"
                          min={setting.min}
                          max={setting.max}
                          value={draft.settings[setting.key] ?? setting.defaultValue}
                          onChange={(event) => setSetting(tool.slug, setting.key, event.target.value)}
                          className="w-full accent-indigo-500"
                        />
                      </div>
                    ) : null}
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{experience.filePlaceholderTitle}</CardTitle>
                <CardDescription>{experience.filePlaceholderDescription}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-[1.75rem] border border-dashed border-border bg-surface/70 p-5 text-center">
                  <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl bg-white text-accent shadow-sm">
                    <FileUp className="size-5" />
                  </div>
                  <p className="text-sm leading-7 text-muted-foreground">
                    {draft.uploadedFileName ? `فایل انتخاب‌شده: ${draft.uploadedFileName}` : "هنوز فایلی انتخاب نشده است."}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full"
                  onClick={() =>
                    setUploadedFileName(
                      tool.slug,
                      draft.uploadedFileName ? null : `${tool.slug}-reference.pdf`
                    )
                  }
                >
                  {draft.uploadedFileName ? "حذف فایل نمایشی" : "افزودن فایل نمایشی"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-6 xl:sticky xl:top-6 xl:self-start">
          <Card className="overflow-hidden border-accent/15 bg-gradient-to-b from-white to-surface/80">
            <CardHeader>
              <div className="mb-3 flex size-14 items-center justify-center rounded-3xl bg-accent/10 text-accent">
                <WandSparkles className="size-6" />
              </div>
              <CardTitle>آماده تولید</CardTitle>
              <CardDescription>با یک کلیک به صفحه تولید می‌روید و پیشرفت خروجی را به‌صورت زنده می‌بینید.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-3 rounded-3xl bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">هزینه این تولید</span>
                  <span className="font-semibold text-foreground">{tool.usageCost} اعتبار</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>وضعیت اعتبار فعلی</span>
                    <span>
                      {creditMetric?.used ?? 0} / {creditMetric?.limit ?? 0}
                    </span>
                  </div>
                  <Progress value={creditMetric ? (creditMetric.used / creditMetric.limit) * 100 : 0} />
                </div>
              </div>
              <div className="space-y-3">
                {experience.progressSteps.map((step) => (
                  <div key={step.label} className="rounded-3xl bg-white/80 p-4">
                    <p className="text-sm font-semibold text-foreground">{step.label}</p>
                    <p className="mt-2 text-xs leading-6 text-muted-foreground">{step.description}</p>
                  </div>
                ))}
              </div>
              <Button type="button" variant="primary" size="lg" className="w-full" onClick={handleGenerate}>
                {experience.generateLabel}
                <ArrowLeft className="size-4" />
              </Button>
              <div className="flex items-start gap-3 rounded-3xl bg-accent/8 p-4 text-sm leading-7 text-muted-foreground">
                <Sparkles className="mt-1 size-4 shrink-0 text-accent" />
                ساختار این بخش به‌صورت کامل برای اتصال به API و مدیریت Jobهای واقعی آماده شده است.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ToolPageTransition>
  );
}
