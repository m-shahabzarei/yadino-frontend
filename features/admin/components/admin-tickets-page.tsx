"use client";

import {useEffect, useMemo, useState} from "react";
import {CheckCircle2, Mail, MessageSquareText, PhoneCall, SendHorizontal, Ticket, TicketSlash} from "lucide-react";

import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {EmptyState} from "@/components/ui/empty-state";
import {ErrorState} from "@/components/ui/error-state";
import {Textarea} from "@/components/ui/textarea";
import {cn} from "@/lib/utils";
import {TicketStatusBadge} from "@/features/support/components/ticket-status-badge";
import {useSupportTicketsStore} from "@/stores/support-tickets-store";
import {useToastStore} from "@/stores/toast-store";
import type {SupportTicketMessage} from "@/types";

const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Tehran",
});

function formatDate(value: string) {
  return dateFormatter.format(new Date(value));
}

function getLastMessagePreview(messages: SupportTicketMessage[]) {
  const lastMessage = messages[messages.length - 1];

  if (!lastMessage) {
    return "بدون پیام";
  }

  return lastMessage.content.length > 88 ? `${lastMessage.content.slice(0, 88).trimEnd()}...` : lastMessage.content;
}

function TicketMessageBubble({message}: {message: SupportTicketMessage}) {
  const isAdmin = message.role === "admin";

  return (
    <div className={cn("flex", isAdmin ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-2xl rounded-[1.75rem] px-4 py-3 text-sm leading-7 shadow-sm",
          isAdmin ? "bg-accent text-white" : "bg-white text-foreground ring-1 ring-border"
        )}
      >
        <div className="mb-2 flex items-center justify-between gap-4 text-xs opacity-80">
          <span>{isAdmin ? "ادمین" : "کاربر"}</span>
          <span>{formatDate(message.createdAt)}</span>
        </div>
        <p>{message.content}</p>
      </div>
    </div>
  );
}

export function AdminTicketsPage() {
  const tickets = useSupportTicketsStore((state) => state.tickets);
  const loading = useSupportTicketsStore((state) => state.loading);
  const loaded = useSupportTicketsStore((state) => state.loaded);
  const error = useSupportTicketsStore((state) => state.error);
  const initialize = useSupportTicketsStore((state) => state.initialize);
  const addAdminMessage = useSupportTicketsStore((state) => state.addAdminMessage);
  const closeTicket = useSupportTicketsStore((state) => state.closeTicket);
  const pushToast = useToastStore((state) => state.pushToast);

  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  const selectedTicket = useMemo(() => {
    if (!tickets.length) {
      return null;
    }

    return tickets.find((ticket) => ticket.id === selectedTicketId) ?? tickets[0];
  }, [selectedTicketId, tickets]);

  const metrics = useMemo(
    () => [
      {label: "کل تیکت‌ها", value: tickets.length, icon: Ticket},
      {label: "تیکت‌های باز", value: tickets.filter((ticket) => ticket.status === "open").length, icon: MessageSquareText},
      {label: "تیکت‌های بسته", value: tickets.filter((ticket) => ticket.status === "closed").length, icon: CheckCircle2},
    ],
    [tickets]
  );

  async function handleReply() {
    if (!selectedTicket) {
      return;
    }

    if (!replyMessage.trim()) {
      pushToast({
        title: "متن پاسخ خالی است",
        description: "برای ثبت پاسخ، متن پیام را وارد کنید.",
        variant: "error",
      });
      return;
    }

    setSending(true);

    try {
      await addAdminMessage(selectedTicket.id, replyMessage);
      setReplyMessage("");
      pushToast({
        title: "پاسخ ثبت شد",
        description: `پاسخ ادمین در ${selectedTicket.ticketNumber} ذخیره شد.`,
        variant: "success",
      });
    } catch (reason) {
      pushToast({
        title: "ثبت پاسخ ناموفق بود",
        description: reason instanceof Error ? reason.message : "خطای نامشخص",
        variant: "error",
      });
    } finally {
      setSending(false);
    }
  }

  async function handleCloseTicket() {
    if (!selectedTicket || selectedTicket.status === "closed") {
      return;
    }

    setClosing(true);

    try {
      await closeTicket(selectedTicket.id);
      pushToast({
        title: "تیکت بسته شد",
        description: `وضعیت ${selectedTicket.ticketNumber} به بسته تغییر کرد.`,
        variant: "success",
      });
    } catch (reason) {
      pushToast({
        title: "بستن تیکت ناموفق بود",
        description: reason instanceof Error ? reason.message : "خطای نامشخص",
        variant: "error",
      });
    } finally {
      setClosing(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">تیکت‌ها</h1>
        <p className="max-w-3xl text-base leading-8 text-muted-foreground">
          در این بخش همه تیکت‌های ثبت‌شده را می‌بینید، وضعیت آن‌ها را بررسی می‌کنید و می‌توانید پاسخ ثبت کنید یا تیکت را ببندید.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {metrics.map((item) => {
          const Icon = item.icon;

          return (
            <Card key={item.label}>
              <CardHeader>
                <CardDescription>{item.label}</CardDescription>
                <CardTitle className="flex items-center justify-between gap-3 text-3xl">
                  <span>{item.value}</span>
                  <Icon className="size-6 text-accent" />
                </CardTitle>
              </CardHeader>
            </Card>
          );
        })}
      </div>

      {loading && !loaded ? (
        <div className="grid gap-6 xl:grid-cols-[22rem_minmax(0,1fr)]">
          <Card>
            <CardContent className="space-y-4 p-6">
              <div className="h-24 rounded-[1.75rem] bg-surface animate-pulse" />
              <div className="h-24 rounded-[1.75rem] bg-surface animate-pulse" />
              <div className="h-24 rounded-[1.75rem] bg-surface animate-pulse" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-4 p-6">
              <div className="h-20 rounded-[1.75rem] bg-surface animate-pulse" />
              <div className="h-32 rounded-[1.75rem] bg-surface animate-pulse" />
              <div className="h-32 rounded-[1.75rem] bg-surface animate-pulse" />
            </CardContent>
          </Card>
        </div>
      ) : error && !loaded ? (
        <ErrorState
          title="دریافت تیکت‌ها ناموفق بود"
          description={error}
          action={<Button variant="secondary" onClick={() => void initialize()}>تلاش دوباره</Button>}
        />
      ) : tickets.length ? (
        <div className="grid gap-6 xl:grid-cols-[22rem_minmax(0,1fr)]">
          <Card>
            <CardHeader>
              <CardTitle>فهرست تیکت‌ها</CardTitle>
              <CardDescription>{tickets.length} تیکت در سامانه ثبت شده است.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {tickets.map((ticket) => {
                const isActive = ticket.id === selectedTicketId;

                return (
                  <button
                    key={ticket.id}
                    type="button"
                    onClick={() => setSelectedTicketId(ticket.id)}
                    className={cn(
                      "w-full rounded-[1.75rem] border p-4 text-right transition",
                      isActive ? "border-accent bg-accent/5 shadow-sm" : "border-border bg-white hover:border-accent/30 hover:bg-surface"
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">{ticket.requester.fullName}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{ticket.ticketNumber}</p>
                      </div>
                      <TicketStatusBadge status={ticket.status} />
                    </div>
                    <p className="mt-3 truncate text-sm font-medium text-foreground">{ticket.title}</p>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{getLastMessagePreview(ticket.messages)}</p>
                    <p className="mt-3 text-xs text-muted-foreground">آخرین بروزرسانی: {formatDate(ticket.updatedAt)}</p>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              {selectedTicket ? (
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-2">
                    <CardTitle>{selectedTicket.title}</CardTitle>
                    <CardDescription>
                      {selectedTicket.ticketNumber} • ایجاد شده در {formatDate(selectedTicket.createdAt)}
                    </CardDescription>
                  </div>
                  <TicketStatusBadge status={selectedTicket.status} />
                </div>
              ) : (
                <>
                  <CardTitle>جزئیات تیکت</CardTitle>
                  <CardDescription>برای مشاهده و پاسخ‌گویی، یک تیکت را انتخاب کنید.</CardDescription>
                </>
              )}
            </CardHeader>
            <CardContent className="space-y-5">
              {selectedTicket ? (
                <>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-[1.75rem] bg-surface p-4">
                      <p className="text-sm text-muted-foreground">کاربر</p>
                      <p className="mt-2 font-semibold text-foreground">{selectedTicket.requester.fullName}</p>
                    </div>
                    <div className="rounded-[1.75rem] bg-surface p-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Mail className="size-4 text-accent" />
                        <span>ایمیل</span>
                      </div>
                      <p className="mt-2 font-semibold text-foreground" dir="ltr">{selectedTicket.requester.email ?? "ثبت نشده"}</p>
                    </div>
                    <div className="rounded-[1.75rem] bg-surface p-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <PhoneCall className="size-4 text-accent" />
                        <span>موبایل</span>
                      </div>
                      <p className="mt-2 font-semibold text-foreground" dir="ltr">{selectedTicket.requester.mobile ?? "ثبت نشده"}</p>
                    </div>
                  </div>

                  <div className="space-y-3 rounded-[2rem] bg-surface/70 p-4">
                    {selectedTicket.messages.map((message) => (
                      <TicketMessageBubble key={message.id} message={message} />
                    ))}
                  </div>

                  {selectedTicket.status === "closed" ? (
                    <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-600">
                      این تیکت بسته شده است و تا باز شدن مجدد، ثبت پاسخ جدید در آن انجام نمی‌شود.
                    </div>
                  ) : null}

                  <div className="space-y-4">
                    <div>
                      <p className="mb-2 text-sm font-medium text-foreground">پاسخ ادمین</p>
                      <Textarea
                        value={replyMessage}
                        onChange={(event) => setReplyMessage(event.target.value)}
                        className="min-h-36"
                        placeholder={selectedTicket.status === "closed" ? "این تیکت بسته شده است" : "پاسخ خود را برای کاربر بنویسید..."}
                        disabled={selectedTicket.status === "closed" || sending}
                        aria-label="متن پاسخ ادمین"
                      />
                    </div>
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                      <p className="text-sm leading-7 text-muted-foreground">وضعیت هر تیکت فقط می‌تواند باز یا بسته باشد.</p>
                      <div className="flex flex-col gap-3 sm:flex-row">
                        <Button variant="primary" className="gap-2" disabled={selectedTicket.status === "closed" || sending} onClick={handleReply}>
                          <SendHorizontal className="size-4" />
                          {sending ? "در حال ثبت پاسخ..." : "ارسال پاسخ"}
                        </Button>
                        <Button variant="outline" className="gap-2" disabled={selectedTicket.status === "closed" || closing} onClick={handleCloseTicket}>
                          <TicketSlash className="size-4" />
                          {closing ? "در حال بستن..." : "بستن تیکت"}
                        </Button>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <EmptyState title="تیکتی انتخاب نشده است" description="از فهرست سمت راست یک تیکت را انتخاب کنید تا گفت‌وگو و اطلاعات کاربر نمایش داده شود." className="min-h-80" />
              )}
            </CardContent>
          </Card>
        </div>
      ) : (
        <EmptyState title="تیکتی برای نمایش وجود ندارد" description="پس از ثبت اولین تیکت توسط کاربران، فهرست این بخش تکمیل می‌شود." className="min-h-80" />
      )}
    </div>
  );
}
