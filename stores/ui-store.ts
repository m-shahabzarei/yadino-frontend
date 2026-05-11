import {create} from "zustand";

interface UiStore {
  mobileSidebarOpen: boolean;
  sidebarCollapsed: boolean;
  activeToolSlug: string | null;
  setMobileSidebarOpen: (open: boolean) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setActiveToolSlug: (slug: string | null) => void;
}

export const useUiStore = create<UiStore>((set) => ({
  mobileSidebarOpen: false,
  sidebarCollapsed: false,
  activeToolSlug: null,
  setMobileSidebarOpen: (open) => set({mobileSidebarOpen: open}),
  setSidebarCollapsed: (collapsed) => set({sidebarCollapsed: collapsed}),
  setActiveToolSlug: (slug) => set({activeToolSlug: slug}),
}));
