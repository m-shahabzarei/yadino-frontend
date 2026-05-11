import {create} from "zustand";

import {buildConversationWithReply, chatModels, initialChatConversations} from "@/mock";
import type {ChatConversation, ChatMessage} from "@/types";

interface ChatStore {
  models: typeof chatModels;
  conversations: ChatConversation[];
  activeConversationId: string | null;
  activeModelId: string;
  setActiveConversation: (conversationId: string) => void;
  setActiveModelId: (modelId: string) => void;
  createConversationFromPrompt: (prompt: string, attachment?: string | null) => string;
  finalizeAssistantMessage: (conversationId: string, content: string) => void;
  appendMessage: (conversationId: string, message: ChatMessage) => void;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  models: chatModels,
  conversations: initialChatConversations,
  activeConversationId: initialChatConversations[0]?.id ?? null,
  activeModelId: chatModels[1]?.id ?? chatModels[0]?.id ?? "reasoning-fa",
  setActiveConversation: (conversationId) => set({activeConversationId: conversationId}),
  setActiveModelId: (modelId) => set({activeModelId: modelId}),
  createConversationFromPrompt: (prompt, attachment) => {
    const model = get().models.find((item) => item.id === get().activeModelId) ?? get().models[0];
    const conversation = buildConversationWithReply(prompt, model.label, attachment);

    set((state) => ({
      conversations: [conversation, ...state.conversations],
      activeConversationId: conversation.id,
    }));

    return conversation.id;
  },
  finalizeAssistantMessage: (conversationId, content) =>
    set((state) => ({
      conversations: state.conversations.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              updatedAt: new Date().toISOString(),
              messages: conversation.messages.map((message, index) =>
                index === conversation.messages.length - 1 && message.role === "assistant"
                  ? {
                      ...message,
                      content,
                      status: "sent",
                    }
                  : message
              ),
            }
          : conversation
      ),
    })),
  appendMessage: (conversationId, message) =>
    set((state) => ({
      conversations: state.conversations.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              updatedAt: new Date().toISOString(),
              messages: [...conversation.messages, message],
            }
          : conversation
      ),
    })),
}));
