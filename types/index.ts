export type SubscriptionTier = "plus" | "pro" | "expert";
export type ToolCategory = "chat" | "content" | "media" | "automation";
export type ToolOutputKind = "chat" | "flashcards" | "lesson-plan" | "presentation" | "image" | "video" | "chatbot";
export type ToolSlug =
  | "ai-chat"
  | "flashcard-generator"
  | "lesson-plan-generator"
  | "powerpoint-generator"
  | "image-generator"
  | "video-generator"
  | "custom-chatbot";

export interface User {
  id: string;
  fullName: string;
  username: string;
  mobile: string;
  role: string;
  subscription: SubscriptionTier;
  avatarFallback: string;
  monthlyCredits: number;
  creditsUsed: number;
  nextResetAt: string;
}

export interface SubscriptionPlan {
  id: SubscriptionTier;
  name: string;
  priceMonthly: number;
  description: string;
  features: string[];
  usageLimits: {
    credits: number;
    images: number;
    videos: number;
    chatbots: number;
  };
  highlight?: boolean;
  ctaLabel: string;
}

export interface AiTool {
  id: string;
  slug: ToolSlug;
  title: string;
  shortTitle: string;
  description: string;
  category: ToolCategory;
  icon: string;
  ctaLabel: string;
  badge?: string;
  outputKind: ToolOutputKind;
  usageCost: number;
}

export interface ToolSuggestion {
  id: string;
  title: string;
  prompt: string;
}

export interface ToolSettingOption {
  label: string;
  value: string;
  description?: string;
}

export interface ToolSetting {
  key: string;
  label: string;
  type: "select" | "textarea" | "range";
  description: string;
  placeholder?: string;
  defaultValue: string;
  options?: ToolSettingOption[];
  min?: number;
  max?: number;
}

export interface GenerationStep {
  label: string;
  description: string;
  percent: number;
}

export interface ToolExperience {
  slug: ToolSlug;
  introTitle: string;
  introDescription: string;
  promptLabel: string;
  promptPlaceholder: string;
  generateLabel: string;
  resultTitle: string;
  resultDescription: string;
  emptyTitle: string;
  emptyDescription: string;
  filePlaceholderTitle: string;
  filePlaceholderDescription: string;
  suggestions: ToolSuggestion[];
  settings: ToolSetting[];
  progressSteps: GenerationStep[];
}

export interface ToolDraft {
  toolSlug: ToolSlug;
  title: string;
  prompt: string;
  uploadedFileName: string | null;
  settings: Record<string, string>;
  updatedAt: string;
}

export interface ResultSection {
  title: string;
  content: string;
  bullets?: string[];
}

export interface FlashcardItem {
  question: string;
  answer: string;
  hint?: string;
}

export interface SlideItem {
  title: string;
  bullets: string[];
  note?: string;
}

export interface MediaPreview {
  title: string;
  caption: string;
  accent: string;
}

export interface ChatbotCapability {
  title: string;
  description: string;
}

export interface ToolResult {
  summary: string;
  downloadableLabel: string;
  editHint?: string;
  sections?: ResultSection[];
  flashcards?: FlashcardItem[];
  slides?: SlideItem[];
  imagePreview?: MediaPreview;
  videoPreview?: MediaPreview;
  chatbotCapabilities?: ChatbotCapability[];
}

export interface GenerationSession {
  id: string;
  toolSlug: ToolSlug;
  status: "idle" | "loading" | "success";
  progress: number;
  currentStep: number;
  startedAt: string;
  completedAt?: string;
  draft: ToolDraft;
  result?: ToolResult;
}

export interface ChatModel {
  id: string;
  label: string;
  description: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  attachments?: string[];
  createdAt: string;
  status?: "sent" | "typing";
}

export interface ChatConversation {
  id: string;
  title: string;
  model: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface UsageMetric {
  id: string;
  label: string;
  used: number;
  limit: number;
  unit: string;
  description: string;
  accent: string;
}

export interface ApiErrorShape {
  code: string;
  message: string;
  status: number;
  details?: unknown;
}

export interface ApiMeta {
  requestId: string;
  servedAt: string;
}

export interface ApiResponse<T> {
  data: T;
  meta: ApiMeta;
  error: null;
}

export interface ApiFailure {
  data: null;
  meta: ApiMeta;
  error: ApiErrorShape;
}

export type ApiResult<T> = ApiResponse<T> | ApiFailure;

export interface PaginatedData<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export type PaginatedResponse<T> = ApiResponse<PaginatedData<T>>;

export type AdminUserStatus = "active" | "pending" | "suspended";

export interface AdminUser {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  role: string;
  status: AdminUserStatus;
  subscription: SubscriptionTier;
  creditsUsed: number;
  creditsLimit: number;
  lastActiveAt: string;
  createdAt: string;
}

export interface AdminUsersQuery {
  search: string;
  status: AdminUserStatus | "all";
  subscription: SubscriptionTier | "all";
  page: number;
  pageSize: number;
}

export interface AdminUsersFilters {
  statuses: Array<{label: string; value: AdminUserStatus | "all"}>;
  subscriptions: Array<{label: string; value: SubscriptionTier | "all"}>;
}

export interface AdminUsersPayload {
  users: AdminUser[];
  filters: AdminUsersFilters;
}

export interface SubscriptionAnalytics {
  label: string;
  value: string;
  description: string;
}

export type SupportTicketStatus = "open" | "closed";
export type SupportTicketParticipant = "user" | "admin";

export interface SupportContact {
  email: string;
  phone: string;
  availability: string;
}

export interface SupportTicketRequester {
  id: string;
  fullName: string;
  email?: string;
  mobile?: string;
}

export interface SupportTicketMessage {
  id: string;
  role: SupportTicketParticipant;
  content: string;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  title: string;
  status: SupportTicketStatus;
  createdAt: string;
  updatedAt: string;
  requester: SupportTicketRequester;
  messages: SupportTicketMessage[];
}

export interface SupportTicketsPayload {
  contact: SupportContact;
  tickets: SupportTicket[];
}

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: "success" | "error" | "info";
}
