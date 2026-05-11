"use client";

import {Paperclip, SendHorizonal, Sparkles} from "lucide-react";
import {useRouter} from "next/navigation";

import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Textarea} from "@/components/ui/textarea";
import {createInitialToolDraft} from "@/mock";
import {useChatStore} from "@/stores/chat-store";
import {useSubscriptionStore} from "@/stores/subscription-store";
import {useToolsStore} from "@/stores/tools-store";
import type {AiTool, ToolExperience} from "@/types";
import {ChatEmptyState, ChatMessageBubble, ConversationSidebar} from "./chat-elements";
import {ToolPageTransition} from "./tool-page-transition";

interface ChatWorkspaceProps {
  tool: AiTool;
  experience: ToolExperience;
}

export function ChatWorkspace({tool, experience}: ChatWorkspaceProps) {
  const router = useRouter();
  const conversations = useChatStore((state) => state.conversations);
  const activeConversationId = useChatStore((state) => state.activeConversationId);
  const setActiveConversation = useChatStore((state) => state.setActiveConversation);
  const activeModelId = useChatStore((state) => state.activeModelId);
  const setActiveModelId = useChatStore((state) => state.setActiveModelId);
  const models = useChatStore((state) => state.models);
  const createConversationFromPrompt = useChatStore((state) => state.createConversationFromPrompt);
  const consumeUsage = useSubscriptionStore((state) => state.consumeUsage);
  const storedDraft = useToolsStore((state) => state.drafts[tool.slug]);
  const draft = storedDraft ?? createInitialToolDraft(tool.slug);
  const setPrompt = useToolsStore((state) => state.setPrompt);
  const setSetting = useToolsStore((state) => state.setSetting);
  const setUploadedFileName = useToolsStore((state) => state.setUploadedFileName);
  const markRecent = useToolsStore((state) => state.markRecent);

  const activeConversation = conversations.find((conversation) => conversation.id === activeConversationId) ?? null;

  function handleStartConversation() {
    const prompt = draft.prompt.trim() || experience.suggestions[0]?.prompt || "";
    if (!prompt) {
      return;
    }

    setPrompt(tool.slug, prompt);
    setSetting(tool.slug, "model", activeModelId);
    createConversationFromPrompt(prompt, draft.uploadedFileName);
    consumeUsage(tool.slug, tool.usageCost);
    markRecent(tool.slug);
    router.push(`/tools/${tool.slug}/generate`);
  }

  return (
    <ToolPageTransition>
      <div className="space-y-3">
        <Badge>{tool.shortTitle}</Badge>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{experience.introTitle}</h1>
        <p className="max-w-3xl text-base leading-8 text-muted-foreground">{experience.introDescription}</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[18rem_minmax(0,1fr)]">
        <ConversationSidebar
          conversations={conversations}
          activeConversationId={activeConversationId}
          onSelect={setActiveConversation}
        />

        <div className="space-y-6">
          <Card className="overflow-hidden bg-white/95">
            <CardHeader className="flex flex-col gap-4 border-b border-border/70 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2">
                <CardTitle className="text-xl">اتاق گفت‌وگو</CardTitle>
                <CardDescription>مدل، پیام آغازین و فایل مرجع را تنظیم کنید و سپس گفت‌وگو را شروع کنید.</CardDescription>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <select
                  className="h-11 rounded-2xl border border-border bg-white px-4 text-sm outline-none focus:border-accent"
                  value={activeModelId}
                  onChange={(event) => {
                    setActiveModelId(event.target.value);
                    setSetting(tool.slug, "model", event.target.value);
                  }}
                >
                  {models.map((model) => (
                    <option key={model.id} value={model.id}>
                      {model.label}
                    </option>
                  ))}
                </select>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() =>
                    setUploadedFileName(
                      tool.slug,
                      draft.uploadedFileName ? null : "lesson-notes.pdf"
                    )
                  }
                >
                  <Paperclip className="size-4" />
                  {draft.uploadedFileName ? draft.uploadedFileName : "پیوست نمایشی"}
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 p-6">
              <div className="min-h-[24rem] space-y-4 rounded-[2rem] bg-surface/60 p-4 md:p-6">
                {activeConversation?.messages.length ? (
                  activeConversation.messages.map((message) => <ChatMessageBubble key={message.id} message={message} />)
                ) : (
                  <ChatEmptyState title={experience.emptyTitle} description={experience.emptyDescription} />
                )}
              </div>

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

              <div className="rounded-[2rem] border border-border bg-white p-4 shadow-sm">
                <Textarea
                  className="min-h-28 border-0 p-0 shadow-none focus-visible:ring-0"
                  value={draft.prompt}
                  placeholder={experience.promptPlaceholder}
                  onChange={(event) => setPrompt(tool.slug, event.target.value)}
                />
                <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Sparkles className="size-4 text-accent" />
                    پاسخ‌ها با داده‌ی آزمایشی ساخته می‌شوند و برای بک‌اند آماده‌اند.
                  </div>
                  <Button variant="primary" size="lg" onClick={handleStartConversation}>
                    <SendHorizonal className="size-4" />
                    {experience.generateLabel}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ToolPageTransition>
  );
}
