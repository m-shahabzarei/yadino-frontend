import type {Metadata} from "next";
import dynamic from "next/dynamic";
import {notFound} from "next/navigation";

import {ToolRouteSkeleton} from "@/features/tools/components/tool-route-skeleton";
import {aiTools, getToolBySlug, getToolExperienceBySlug} from "@/mock";

const ChatWorkspace = dynamic(
  () => import("@/features/tools/components/chat-workspace").then((mod) => mod.ChatWorkspace),
  {loading: () => <ToolRouteSkeleton />}
);
const ToolInputPage = dynamic(
  () => import("@/features/tools/components/tool-input-page").then((mod) => mod.ToolInputPage),
  {loading: () => <ToolRouteSkeleton />}
);

interface ToolPageProps {
  params: Promise<{slug: string}>;
}

export async function generateStaticParams() {
  return aiTools.map((tool) => ({slug: tool.slug}));
}

export async function generateMetadata({params}: ToolPageProps): Promise<Metadata> {
  const {slug} = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {};
  }

  return {
    title: tool.shortTitle,
    description: tool.description,
  };
}

export default async function ToolPage({params}: ToolPageProps) {
  const {slug} = await params;
  const tool = getToolBySlug(slug);
  const experience = getToolExperienceBySlug(slug);

  if (!tool || !experience) {
    notFound();
  }

  if (tool.slug === "ai-chat") {
    return <ChatWorkspace tool={tool} experience={experience} />;
  }

  return <ToolInputPage tool={tool} experience={experience} />;
}
