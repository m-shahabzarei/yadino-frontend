import {create} from "zustand";

import {createInitialToolDraft} from "@/mock";
import type {ToolDraft, ToolSlug} from "@/types";

interface ToolsStore {
  drafts: Partial<Record<ToolSlug, ToolDraft>>;
  recentToolSlugs: ToolSlug[];
  getDraft: (toolSlug: ToolSlug) => ToolDraft;
  updateDraft: (toolSlug: ToolSlug, payload: Partial<ToolDraft>) => void;
  setPrompt: (toolSlug: ToolSlug, prompt: string) => void;
  setSetting: (toolSlug: ToolSlug, key: string, value: string) => void;
  setUploadedFileName: (toolSlug: ToolSlug, fileName: string | null) => void;
  markRecent: (toolSlug: ToolSlug) => void;
  resetDraft: (toolSlug: ToolSlug) => void;
}

export const useToolsStore = create<ToolsStore>((set, get) => ({
  drafts: {},
  recentToolSlugs: [],
  getDraft: (toolSlug) => get().drafts[toolSlug] ?? createInitialToolDraft(toolSlug),
  updateDraft: (toolSlug, payload) =>
    set((state) => {
      const current = state.drafts[toolSlug] ?? createInitialToolDraft(toolSlug);
      return {
        drafts: {
          ...state.drafts,
          [toolSlug]: {
            ...current,
            ...payload,
            updatedAt: new Date().toISOString(),
          },
        },
      };
    }),
  setPrompt: (toolSlug, prompt) =>
    get().updateDraft(toolSlug, {
      prompt,
      title: prompt.trim().slice(0, 36) || get().getDraft(toolSlug).title,
    }),
  setSetting: (toolSlug, key, value) =>
    set((state) => {
      const current = state.drafts[toolSlug] ?? createInitialToolDraft(toolSlug);
      return {
        drafts: {
          ...state.drafts,
          [toolSlug]: {
            ...current,
            settings: {
              ...current.settings,
              [key]: value,
            },
            updatedAt: new Date().toISOString(),
          },
        },
      };
    }),
  setUploadedFileName: (toolSlug, fileName) => get().updateDraft(toolSlug, {uploadedFileName: fileName}),
  markRecent: (toolSlug) =>
    set((state) => ({
      recentToolSlugs: [toolSlug, ...state.recentToolSlugs.filter((item) => item !== toolSlug)].slice(0, 5),
    })),
  resetDraft: (toolSlug) =>
    set((state) => ({
      drafts: {
        ...state.drafts,
        [toolSlug]: createInitialToolDraft(toolSlug),
      },
    })),
}));
