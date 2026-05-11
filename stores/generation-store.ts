import {create} from "zustand";

import {buildMockGenerationResult, createInitialGenerationSession} from "@/mock";
import type {GenerationSession, ToolDraft, ToolSlug} from "@/types";

interface GenerationStore {
  sessions: Partial<Record<ToolSlug, GenerationSession>>;
  startSession: (toolSlug: ToolSlug, draft: ToolDraft) => void;
  updateProgress: (toolSlug: ToolSlug, progress: number, currentStep: number) => void;
  completeSession: (toolSlug: ToolSlug) => void;
  retrySession: (toolSlug: ToolSlug, draft: ToolDraft) => void;
  getSession: (toolSlug: ToolSlug) => GenerationSession | null;
}

export const useGenerationStore = create<GenerationStore>((set, get) => ({
  sessions: {},
  startSession: (toolSlug, draft) =>
    set((state) => ({
      sessions: {
        ...state.sessions,
        [toolSlug]: createInitialGenerationSession(toolSlug, draft),
      },
    })),
  updateProgress: (toolSlug, progress, currentStep) =>
    set((state) => {
      const session = state.sessions[toolSlug];
      if (!session) {
        return state;
      }

      return {
        sessions: {
          ...state.sessions,
          [toolSlug]: {
            ...session,
            progress,
            currentStep,
          },
        },
      };
    }),
  completeSession: (toolSlug) =>
    set((state) => {
      const session = state.sessions[toolSlug];
      if (!session) {
        return state;
      }

      return {
        sessions: {
          ...state.sessions,
          [toolSlug]: {
            ...session,
            status: "success",
            progress: 100,
            currentStep: session.currentStep,
            completedAt: new Date().toISOString(),
            result: buildMockGenerationResult(toolSlug, session.draft),
          },
        },
      };
    }),
  retrySession: (toolSlug, draft) => get().startSession(toolSlug, draft),
  getSession: (toolSlug) => get().sessions[toolSlug] ?? null,
}));
