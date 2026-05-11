"use client";

import {Bot, MessageSquare, Sparkles} from "lucide-react";

import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {cn} from "@/lib/utils";
import type {ChatConversation, ChatMessage} from "@/types";

interface ConversationSidebarProps {
  conversations: ChatConversation[];
  activeConversationId: string | null;
  onSelect: (conversationId: string) => void;
}

export function ConversationSidebar({
  conversations,
  activeConversationId,
  onSelect,
}: ConversationSidebarProps) {
  return (
    <Card className="h-full bg-white/95">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="text-lg">گفت‌وگوها</CardTitle>
          <Badge variant="secondary">{conversations.length}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {conversations.map((conversation) => {
          const lastMessage = conversation.messages.at(-1);
          const isActive = conversation.id === activeConversationId;

          return (
            <Button
              key={conversation.id}
              type="button"
              variant="ghost"
              className={cn(
                "h-auto w-full justify-start rounded-3xl px-4 py-4 text-right",
                isActive && "bg-surface text-foreground"
              )}
              onClick={() => onSelect(conversation.id)}
            >
              <div className="min-w-0 space-y-2">
                <p className="truncate text-sm font-semibold">{conversation.title}</p>
                <p className="line-clamp-2 text-xs leading-6 text-muted-foreground">
                  {lastMessage?.content ?? "هنوز پیامی ثبت نشده است."}
                </p>
              </div>
            </Button>
          );
        })}
      </CardContent>
    </Card>
  );
}

interface ChatMessageBubbleProps {
  message: ChatMessage;
  streamedContent?: string;
}

export function ChatMessageBubble({message, streamedContent}: ChatMessageBubbleProps) {
  const isAssistant = message.role === "assistant";
  const content = isAssistant && message.status === "typing" ? streamedContent ?? "" : message.content;

  return (
    <div className={cn("flex gap-3", isAssistant ? "justify-start" : "justify-end")}>
      {isAssistant ? (
        <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
          <Bot className="size-5" />
        </div>
      ) : null}
      <div
        className={cn(
          "max-w-3xl rounded-[1.75rem] px-5 py-4 text-sm leading-8 shadow-sm",
          isAssistant ? "bg-white text-foreground" : "bg-foreground text-white"
        )}
      >
        {content ? content : <TypingIndicator />}
        {message.attachments?.length ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {message.attachments.map((attachment) => (
              <span key={attachment} className="rounded-full bg-white/10 px-3 py-1 text-xs text-inherit">
                {attachment}
              </span>
            ))}
          </div>
        ) : null}
      </div>
      {!isAssistant ? (
        <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-foreground/8 text-foreground">
          <MessageSquare className="size-5" />
        </div>
      ) : null}
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 text-muted-foreground">
      <span className="inline-flex size-2 animate-bounce rounded-full bg-accent [animation-delay:-0.3s]" />
      <span className="inline-flex size-2 animate-bounce rounded-full bg-accent [animation-delay:-0.15s]" />
      <span className="inline-flex size-2 animate-bounce rounded-full bg-accent" />
    </div>
  );
}

interface ChatEmptyStateProps {
  title: string;
  description: string;
}

export function ChatEmptyState({title, description}: ChatEmptyStateProps) {
  return (
    <div className="flex min-h-[24rem] flex-col items-center justify-center rounded-[2rem] border border-dashed border-border bg-white/70 px-6 text-center">
      <div className="mb-4 flex size-16 items-center justify-center rounded-3xl bg-accent/10 text-accent">
        <Sparkles className="size-7" />
      </div>
      <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}
