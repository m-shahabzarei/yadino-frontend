"use client";

import {ArrowLeft, Clock3} from "lucide-react";
import Link from "next/link";
import {useTranslations} from "next-intl";

import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@/components/ui/card";
import {EmptyState} from "@/components/ui/empty-state";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger} from "@/components/ui/tooltip";
import {aiTools} from "@/mock";
import {toolIcons} from "@/lib/tool-icons";
import {useSubscriptionStore} from "@/stores/subscription-store";
import {useToolsStore} from "@/stores/tools-store";
import type {AiTool, ToolCategory} from "@/types";

const filters: Array<{labelKey: string; value: ToolCategory | "all"}> = [
  {labelKey: "filterAll", value: "all"},
  {labelKey: "filterChat", value: "chat"},
  {labelKey: "filterContent", value: "content"},
  {labelKey: "filterMedia", value: "media"},
  {labelKey: "filterAutomation", value: "automation"},
];

function ToolCard({tool}: {tool: AiTool}) {
  const Icon = toolIcons[tool.icon];
  const markRecent = useToolsStore((state) => state.markRecent);

  return (
    <Card className="group flex h-full flex-col border-border/80 bg-white/90 transition hover:-translate-y-1 hover:border-accent/20 hover:shadow-[0_28px_90px_-42px_rgba(99,102,241,0.35)]">
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex size-14 items-center justify-center rounded-3xl bg-accent/10 text-accent">
            <Icon className="size-6" />
          </div>
          <div className="flex items-center gap-2">
            {tool.badge ? <Badge>{tool.badge}</Badge> : null}
            <Badge variant="secondary">{tool.usageCost} اعتبار</Badge>
          </div>
        </div>
        <div className="space-y-2">
          <CardTitle>{tool.shortTitle}</CardTitle>
          <CardDescription className="leading-7">{tool.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <Badge variant="outline">{tool.category}</Badge>
      </CardContent>
      <CardFooter className="mt-auto pt-0">
        <Button variant="primary" className="w-full" asChild>
          <Link href={`/tools/${tool.slug}`} onClick={() => markRecent(tool.slug)}>
            {tool.ctaLabel}
            <ArrowLeft className="size-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export function ToolsExplorer() {
  const t = useTranslations("tools");
  const recentToolSlugs = useToolsStore((state) => state.recentToolSlugs);
  const metrics = useSubscriptionStore((state) => state.metrics);
  const recentTools = recentToolSlugs.map((slug) => aiTools.find((tool) => tool.slug === slug)).filter(Boolean) as AiTool[];

  return (
    <TooltipProvider>
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">{t("title")}</h1>
          <p className="max-w-2xl text-base leading-8 text-muted-foreground">{t("description")}</p>
        </div>

     

        {recentTools.length ? (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Clock3 className="size-5 text-accent" />
                <CardTitle>ابزارهای اخیر</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {recentTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </CardContent>
          </Card>
        ) : null}

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="h-auto flex-wrap justify-start">
            {filters.map((filter) => (
              <TabsTrigger key={filter.value} value={filter.value}>
                {t(filter.labelKey)}
              </TabsTrigger>
            ))}
          </TabsList>

          {filters.map((filter) => {
            const items = filter.value === "all" ? aiTools : aiTools.filter((tool) => tool.category === filter.value);

            return (
              <TabsContent key={filter.value} value={filter.value}>
                {items.length ? (
                  <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {items.map((tool) => (
                      <Tooltip key={tool.id}>
                        <TooltipTrigger asChild>
                          <div>
                            <ToolCard tool={tool} />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>{tool.description}</TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                ) : (
                  <EmptyState title="ابزاری پیدا نشد" description="برای این دسته هنوز ابزار فعالی وجود ندارد." />
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </TooltipProvider>
  );
}
