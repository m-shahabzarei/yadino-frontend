import {supportContact, supportTickets} from "@/mock";
import {request, unwrapRequest} from "@/services/http-client";
import type {SupportTicket, SupportTicketsPayload} from "@/types";

export async function listSupportTickets() {
  return unwrapRequest(
    request<SupportTicketsPayload>({
      path: "/support/tickets",
      mockData: {
        contact: supportContact,
        tickets: supportTickets,
      },
      delayMs: 220,
    })
  );
}

export async function createSupportTicket(ticket: SupportTicket) {
  return unwrapRequest(
    request<SupportTicket>({
      path: "/support/tickets",
      method: "POST",
      body: ticket,
      mockData: ticket,
      delayMs: 240,
    })
  );
}

export async function replySupportTicket(ticket: SupportTicket) {
  return unwrapRequest(
    request<SupportTicket>({
      path: `/support/tickets/${ticket.id}/reply`,
      method: "POST",
      body: ticket,
      mockData: ticket,
      delayMs: 220,
    })
  );
}

export async function closeSupportTicket(ticket: SupportTicket) {
  return unwrapRequest(
    request<SupportTicket>({
      path: `/support/tickets/${ticket.id}/close`,
      method: "PATCH",
      body: {status: ticket.status},
      mockData: ticket,
      delayMs: 180,
    })
  );
}
