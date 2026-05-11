import type {Metadata} from "next";
import dynamic from "next/dynamic";
import {notFound} from "next/navigation";

import {ToolRouteSkeleton} from "@/features/tools/components/tool-route-skeleton";
import {aiTools, getToolBySlug, getToolExperienceBySlug} from "@/mock";

const ChatGeneratePage = dynamic(
  () => import("@/features/tools/components/chat-generate-page").then((mod) => mod.ChatGeneratePage),
  {loading: () => <ToolRouteSkeleton />}
);
const ToolGenerationPage = dynamic(
  () => import("@/features/tools/components/tool-generation-page").then((mod) => mod.ToolGenerationPage),
  {loading: () => <ToolRouteSkeleton />}
);

interface ToolGeneratePageProps {
  params: Promise<{slug: string}>;
}

export async function generateStaticParams() {
  return aiTools.map((tool) => ({slug: tool.slug}));
}

export async function generateMetadata({params}: ToolGeneratePageProps): Promise<Metadata> {
  const {slug} = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {};
  }

  return {
    title: `تولید ${tool.shortTitle}`,
    description: `نمایش وضعیت تولید و نتیجه ابزار ${tool.shortTitle} در یادینو.`,
  };
}

export default async function ToolGeneratePage({params}: ToolGeneratePageProps) {
  const {slug} = await params;
  const tool = getToolBySlug(slug);
  const experience = getToolExperienceBySlug(slug);

  if (!tool || !experience) {
    notFound();
  }

  if (tool.slug === "ai-chat") {
    return <ChatGeneratePage tool={tool} experience={experience} />;
  }

  return <ToolGenerationPage tool={tool} experience={experience} />;
}
