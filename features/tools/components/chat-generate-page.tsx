"use client";

import {Download, PencilLine, RotateCcw, Sparkles} from "lucide-react";
import {useRouter} from "next/navigation";
import {useEffect, useMemo, useState} from "react";

import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {EmptyState} from "@/components/ui/empty-state";
import {Progress} from "@/components/ui/progress";
import {buildMockChatReply, createInitialToolDraft} from "@/mock";
import {useChatStore} from "@/stores/chat-store";
import {useSubscriptionStore} from "@/stores/subscription-store";
import {useToolsStore} from "@/stores/tools-store";
import type {AiTool, ToolExperience} from "@/types";
import {ChatMessageBubble, ConversationSidebar} from "./chat-elements";
import {ToolPageTransition} from "./tool-page-transition";

interface ChatGeneratePageProps {
  tool: AiTool;
  experience: ToolExperience;
}

export function ChatGeneratePage({tool, experience}: ChatGeneratePageProps) {
  const router = useRouter();
  const conversations = useChatStore((state) => state.conversations);
  const activeConversationId = useChatStore((state) => state.activeConversationId);
  const setActiveConversation = useChatStore((state) => state.setActiveConversation);
  const createConversationFromPrompt = useChatStore((state) => state.createConversationFromPrompt);
  const finalizeAssistantMessage = useChatStore((state) => state.finalizeAssistantMessage);
  const consumeUsage = useSubscriptionStore((state) => state.consumeUsage);
  const storedDraft = useToolsStore((state) => state.drafts[tool.slug]);
  const draft = storedDraft ?? createInitialToolDraft(tool.slug);
  const [typedLength, setTypedLength] = useState(0);

  const activeConversation = conversations.find((conversation) => conversation.id === activeConversationId) ?? null;
  const assistantMessage = activeConversation?.messages.at(-1)?.role === "assistant" ? activeConversation.messages.at(-1) : null;
  const fullAssistantContent = assistantMessage?.content ?? "";

  useEffect(() => {
    if (!assistantMessage || assistantMessage.status !== "typing") {
      return;
    }

    let current = 0;
    const resetTimer = window.setTimeout(() => setTypedLength(0), 0);
    const interval = window.setInterval(() => {
      current += 8;
      if (current >= fullAssistantContent.length) {
        window.clearInterval(interval);
        finalizeAssistantMessage(activeConversation!.id, fullAssistantContent);
        setTypedLength(fullAssistantContent.length);
        return;
      }

      setTypedLength(current);
    }, 40);

    return () => {
      window.clearTimeout(resetTimer);
      window.clearInterval(interval);
    };
  }, [activeConversation, assistantMessage, finalizeAssistantMessage, fullAssistantContent]);

  const progress = useMemo(() => {
    if (!assistantMessage) {
      return 0;
    }

    if (assistantMessage.status !== "typing") {
      return 100;
    }

    return fullAssistantContent.length ? (typedLength / fullAssistantContent.length) * 100 : 0;
  }, [assistantMessage, fullAssistantContent.length, typedLength]);

  if (!activeConversation || !draft?.prompt.trim()) {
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

  const userPrompt = activeConversation.messages.find((message) => message.role === "user")?.content ?? draft.prompt;

  function handleRetry() {
    createConversationFromPrompt(userPrompt, draft.uploadedFileName);
    consumeUsage(tool.slug, tool.usageCost);
  }

  const streamedContent = assistantMessage?.status === "typing" ? fullAssistantContent.slice(0, typedLength) : fullAssistantContent;
  const summaryContent = buildMockChatReply(userPrompt, activeConversation.model);

  return (
    <ToolPageTransition>
      <div className="space-y-3">
        <Badge>{tool.shortTitle}</Badge>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{experience.resultTitle}</h1>
        <p className="max-w-3xl text-base leading-8 text-muted-foreground">{experience.resultDescription}</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[18rem_minmax(0,1fr)]">
        <ConversationSidebar
          conversations={conversations}
          activeConversationId={activeConversationId}
          onSelect={setActiveConversation}
        />

        <div className="space-y-6">
          <Card className="overflow-hidden bg-white/95">
            <CardHeader className="flex flex-col gap-4 border-b border-border/70 md:flex-row md:items-start md:justify-between">
              <div className="space-y-2">
                <CardTitle className="text-xl">{activeConversation.title}</CardTitle>
                <CardDescription>مدل فعال: {activeConversation.model}</CardDescription>
              </div>
              <div className="w-full max-w-xs space-y-2">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>پیشرفت پاسخ</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} />
              </div>
            </CardHeader>
            <CardContent className="space-y-6 p-6">
              <div className="min-h-[26rem] space-y-4 rounded-[2rem] bg-surface/60 p-4 md:p-6">
                {activeConversation.messages.map((message, index) => (
                  <ChatMessageBubble
                    key={message.id}
                    message={message}
                    streamedContent={index === activeConversation.messages.length - 1 ? streamedContent : undefined}
                  />
                ))}
              </div>

              <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
                <Card className="bg-white/95">
                  <CardHeader>
                    <CardTitle className="text-lg">خلاصه قابل دانلود</CardTitle>
                    <CardDescription>جمع‌بندی کوتاه از پاسخ فعلی برای استفاده در یادداشت یا خروجی بعدی.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="rounded-[1.75rem] bg-surface/70 p-5 text-sm leading-8 text-muted-foreground">
                      {summaryContent}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/95">
                  <CardHeader>
                    <CardTitle className="text-lg">اقدام‌های بعدی</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="primary" className="w-full">
                      <Download className="size-4" />
                      دانلود خلاصه گفتگو
                    </Button>
                    <Button variant="secondary" className="w-full" onClick={handleRetry}>
                      <RotateCcw className="size-4" />
                      پاسخ دوباره
                    </Button>
                    <Button variant="ghost" className="w-full" onClick={() => router.push(`/tools/${tool.slug}`)}>
                      <PencilLine className="size-4" />
                      ویرایش پیام اولیه
                    </Button>
                    <div className="flex items-start gap-3 rounded-3xl bg-accent/8 p-4 text-sm leading-7 text-muted-foreground">
                      <Sparkles className="mt-1 size-4 shrink-0 text-accent" />
                      این تجربه برای استریم پاسخ، فایل، ذخیره‌سازی گفت‌وگو و اتصال به مدل واقعی آماده توسعه است.
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ToolPageTransition>
  );
}
