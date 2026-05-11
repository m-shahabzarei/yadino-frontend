import {Badge} from "@/components/ui/badge";
import type {SupportTicketStatus} from "@/types";

const statusLabels: Record<SupportTicketStatus, string> = {
  open: "باز",
  closed: "بسته",
};

const statusClasses: Record<SupportTicketStatus, string> = {
  open: "border-emerald-200 bg-emerald-50 text-emerald-700",
  closed: "border-slate-200 bg-slate-100 text-slate-600",
};

export function TicketStatusBadge({status}: {status: SupportTicketStatus}) {
  return <Badge className={statusClasses[status]}>{statusLabels[status]}</Badge>;
}
