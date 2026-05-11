import {Check, DownloadCloud, Image as ImageIcon, Sparkles, Video} from "lucide-react";

import {Badge} from "@/components/ui/badge";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import type {AiTool, ToolResult} from "@/types";

interface ToolResultPreviewProps {
  tool: AiTool;
  result: ToolResult;
}

export function ToolResultPreview({tool, result}: ToolResultPreviewProps) {
  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border-accent/15 bg-gradient-to-l from-accent/6 via-white to-white">
        <CardHeader className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3">
            <Badge>{tool.shortTitle}</Badge>
            <CardTitle className="text-2xl">خروجی آماده بازبینی است</CardTitle>
            <CardDescription className="text-base leading-8">{result.summary}</CardDescription>
          </div>
          <div className="flex size-14 items-center justify-center rounded-3xl bg-accent/10 text-accent">
            <DownloadCloud className="size-6" />
          </div>
        </CardHeader>
      </Card>

      {result.imagePreview ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <ImageIcon className="size-5 text-accent" />
              {result.imagePreview.title}
            </CardTitle>
            <CardDescription>{result.imagePreview.caption}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className={`flex aspect-[16/9] items-end rounded-[2rem] bg-gradient-to-br ${result.imagePreview.accent} p-6 text-white shadow-[0_30px_80px_-36px_rgba(99,102,241,0.45)]`}>
              <div className="space-y-2">
                <p className="text-lg font-semibold">صحنه آموزشی با کیفیت محصولی</p>
                <p className="max-w-lg text-sm leading-7 text-white/85">این پیش‌نمایش نمایشی است و برای جای‌گذاری خروجی واقعی موتور تصویر آماده شده است.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : null}

      {result.videoPreview ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Video className="size-5 text-accent" />
              {result.videoPreview.title}
            </CardTitle>
            <CardDescription>{result.videoPreview.caption}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className={`relative flex aspect-video items-end rounded-[2rem] bg-gradient-to-br ${result.videoPreview.accent} p-6 text-white`}>
              <div className="absolute left-6 top-6 rounded-full bg-white/15 px-3 py-1 text-xs">Mock Preview</div>
              <div className="space-y-2">
                <p className="text-lg font-semibold">سناریوی ویدیویی با ساختار صحنه و CTA</p>
                <p className="max-w-lg text-sm leading-7 text-white/85">این بخش آماده اتصال به پردازش ویدیو و رندر پیش‌نمایش واقعی است.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : null}

      {result.flashcards?.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {result.flashcards.map((item) => (
            <Card key={item.question} className="h-full bg-white/95">
              <CardHeader>
                <Badge variant="secondary">فلش‌کارت</Badge>
                <CardTitle className="text-lg leading-8">{item.question}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm leading-7 text-muted-foreground">{item.answer}</p>
                {item.hint ? <p className="text-xs text-accent">راهنما: {item.hint}</p> : null}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : null}

      {result.slides?.length ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {result.slides.map((slide, index) => (
            <Card key={slide.title}>
              <CardHeader>
                <Badge variant="secondary">اسلاید {index + 1}</Badge>
                <CardTitle className="text-xl">{slide.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {slide.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 rounded-2xl bg-surface px-4 py-3 leading-7">
                      <Check className="mt-1 size-4 text-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                {slide.note ? <p className="text-xs text-muted-foreground">نکته ارائه: {slide.note}</p> : null}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : null}

      {result.chatbotCapabilities?.length ? (
        <div className="grid gap-5 md:grid-cols-3">
          {result.chatbotCapabilities.map((capability) => (
            <Card key={capability.title}>
              <CardHeader>
                <div className="mb-2 flex size-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                  <Sparkles className="size-5" />
                </div>
                <CardTitle className="text-lg">{capability.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-7 text-muted-foreground">{capability.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : null}

      {result.sections?.length ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {result.sections.map((section) => (
            <Card key={section.title}>
              <CardHeader>
                <CardTitle className="text-xl">{section.title}</CardTitle>
                <CardDescription className="leading-7">{section.content}</CardDescription>
              </CardHeader>
              {section.bullets?.length ? (
                <CardContent>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 rounded-2xl bg-surface px-4 py-3 leading-7">
                        <Check className="mt-1 size-4 text-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              ) : null}
            </Card>
          ))}
        </div>
      ) : null}
    </div>
  );
}
