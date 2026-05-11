import {create} from "zustand";

import {currentUser, supportContact} from "@/mock";
import {
  closeSupportTicket as requestCloseSupportTicket,
  createSupportTicket as requestCreateSupportTicket,
  listSupportTickets,
  replySupportTicket as requestReplySupportTicket,
} from "@/services/api";
import type {SupportContact, SupportTicket, SupportTicketMessage} from "@/types";

interface SupportTicketsStore {
  contact: SupportContact;
  tickets: SupportTicket[];
  loading: boolean;
  loaded: boolean;
  error: string | null;
  initialize: () => Promise<void>;
  createTicket: (content: string) => Promise<SupportTicket>;
  addUserMessage: (ticketId: string, content: string) => Promise<SupportTicket>;
  addAdminMessage: (ticketId: string, content: string) => Promise<SupportTicket>;
  closeTicket: (ticketId: string) => Promise<SupportTicket>;
}

function sortTickets(left: SupportTicket, right: SupportTicket) {
  return new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime();
}

function upsertTicket(tickets: SupportTicket[], updatedTicket: SupportTicket) {
  return [...tickets.filter((ticket) => ticket.id !== updatedTicket.id), updatedTicket].sort(sortTickets);
}

function createTicketTitle(content: string) {
  const normalized = content.replace(/\s+/g, " ").trim();
  return normalized.length > 44 ? `${normalized.slice(0, 44).trimEnd()}...` : normalized;
}

function createMessage(role: SupportTicketMessage["role"], content: string, createdAt: string): SupportTicketMessage {
  return {
    id: `msg_${Math.random().toString(36).slice(2, 10)}`,
    role,
    content,
    createdAt,
  };
}

function createTicketNumber(tickets: SupportTicket[]) {
  const nextNumber = tickets.reduce((max, ticket) => {
    const numericPart = Number(ticket.ticketNumber.replace(/\D/g, ""));
    return Number.isFinite(numericPart) ? Math.max(max, numericPart) : max;
  }, 1000);

  return `TCK-${nextNumber + 1}`;
}

export const useSupportTicketsStore = create<SupportTicketsStore>((set, get) => ({
  contact: supportContact,
  tickets: [],
  loading: false,
  loaded: false,
  error: null,
  initialize: async () => {
    if (get().loading || get().loaded) {
      return;
    }

    set({loading: true, error: null});

    try {
      const payload = await listSupportTickets();
      set({
        contact: payload.contact,
        tickets: [...payload.tickets].sort(sortTickets),
        loading: false,
        loaded: true,
        error: null,
      });
    } catch (reason) {
      set({
        loading: false,
        error: reason instanceof Error ? reason.message : "خطا در دریافت تیکت‌های پشتیبانی",
      });
    }
  },
  createTicket: async (content) => {
    const messageContent = content.trim();

    if (!messageContent) {
      throw new Error("متن تیکت نباید خالی باشد.");
    }

    const now = new Date().toISOString();
    const ticket: SupportTicket = {
      id: `ticket_${Math.random().toString(36).slice(2, 10)}`,
      ticketNumber: createTicketNumber(get().tickets),
      title: createTicketTitle(messageContent),
      status: "open",
      createdAt: now,
      updatedAt: now,
      requester: {
        id: currentUser.id,
        fullName: currentUser.fullName,
        mobile: currentUser.mobile,
      },
      messages: [createMessage("user", messageContent, now)],
    };

    const createdTicket = await requestCreateSupportTicket(ticket);

    set((state) => ({
      tickets: upsertTicket(state.tickets, createdTicket),
      loaded: true,
      error: null,
    }));

    return createdTicket;
  },
  addUserMessage: async (ticketId, content) => {
    const messageContent = content.trim();

    if (!messageContent) {
      throw new Error("متن پیام نباید خالی باشد.");
    }

    const ticket = get().tickets.find((item) => item.id === ticketId);

    if (!ticket) {
      throw new Error("تیکت موردنظر پیدا نشد.");
    }

    if (ticket.status === "closed") {
      throw new Error("برای تیکت بسته امکان ارسال پیام وجود ندارد.");
    }

    const now = new Date().toISOString();
    const updatedTicket: SupportTicket = {
      ...ticket,
      updatedAt: now,
      messages: [...ticket.messages, createMessage("user", messageContent, now)],
    };

    const savedTicket = await requestReplySupportTicket(updatedTicket);

    set((state) => ({
      tickets: upsertTicket(state.tickets, savedTicket),
      error: null,
    }));

    return savedTicket;
  },
  addAdminMessage: async (ticketId, content) => {
    const messageContent = content.trim();

    if (!messageContent) {
      throw new Error("متن پاسخ نباید خالی باشد.");
    }

    const ticket = get().tickets.find((item) => item.id === ticketId);

    if (!ticket) {
      throw new Error("تیکت موردنظر پیدا نشد.");
    }

    if (ticket.status === "closed") {
      throw new Error("برای تیکت بسته امکان ثبت پاسخ وجود ندارد.");
    }

    const now = new Date().toISOString();
    const updatedTicket: SupportTicket = {
      ...ticket,
      updatedAt: now,
      messages: [...ticket.messages, createMessage("admin", messageContent, now)],
    };

    const savedTicket = await requestReplySupportTicket(updatedTicket);

    set((state) => ({
      tickets: upsertTicket(state.tickets, savedTicket),
      error: null,
    }));

    return savedTicket;
  },
  closeTicket: async (ticketId) => {
    const ticket = get().tickets.find((item) => item.id === ticketId);

    if (!ticket) {
      throw new Error("تیکت موردنظر پیدا نشد.");
    }

    if (ticket.status === "closed") {
      return ticket;
    }

    const updatedTicket: SupportTicket = {
      ...ticket,
      status: "closed",
      updatedAt: new Date().toISOString(),
    };

    const savedTicket = await requestCloseSupportTicket(updatedTicket);

    set((state) => ({
      tickets: upsertTicket(state.tickets, savedTicket),
      error: null,
    }));

    return savedTicket;
  },
}));
