"use client";

import {useEffect, useMemo, useState} from "react";
import {Headset, Mail, PhoneCall, SendHorizontal, TicketPlus} from "lucide-react";

import {Button} from "@/components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {EmptyState} from "@/components/ui/empty-state";
import {ErrorState} from "@/components/ui/error-state";
import {Textarea} from "@/components/ui/textarea";
import {cn} from "@/lib/utils";
import {useSupportTicketsStore} from "@/stores/support-tickets-store";
import {useToastStore} from "@/stores/toast-store";
import {useUserStore} from "@/stores/user-store";
import type {SupportTicketMessage} from "@/types";

import {TicketStatusBadge} from "./ticket-status-badge";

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
  const isUser = message.role === "user";

  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-2xl rounded-[1.75rem] px-4 py-3 text-sm leading-7 shadow-sm",
          isUser ? "bg-foreground text-white" : "bg-white text-foreground ring-1 ring-border"
        )}
      >
        <div className="mb-2 flex items-center justify-between gap-4 text-xs opacity-80">
          <span>{isUser ? "شما" : "پشتیبانی"}</span>
          <span>{formatDate(message.createdAt)}</span>
        </div>
        <p>{message.content}</p>
      </div>
    </div>
  );
}

export function SupportTicketsPage() {
  const user = useUserStore((state) => state.user);
  const contact = useSupportTicketsStore((state) => state.contact);
  const tickets = useSupportTicketsStore((state) => state.tickets);
  const loading = useSupportTicketsStore((state) => state.loading);
  const loaded = useSupportTicketsStore((state) => state.loaded);
  const error = useSupportTicketsStore((state) => state.error);
  const initialize = useSupportTicketsStore((state) => state.initialize);
  const createTicket = useSupportTicketsStore((state) => state.createTicket);
  const addUserMessage = useSupportTicketsStore((state) => state.addUserMessage);
  const pushToast = useToastStore((state) => state.pushToast);

  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [newTicketMessage, setNewTicketMessage] = useState("");
  const [replyMessage, setReplyMessage] = useState("");
  const [creating, setCreating] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  const userTickets = useMemo(
    () => tickets.filter((ticket) => ticket.requester.id === user.id),
    [tickets, user.id]
  );

  const selectedTicket = useMemo(() => {
    if (!userTickets.length) {
      return null;
    }

    return userTickets.find((ticket) => ticket.id === selectedTicketId) ?? userTickets[0];
  }, [selectedTicketId, userTickets]);

  async function handleCreateTicket() {
    if (!newTicketMessage.trim()) {
      pushToast({
        title: "متن تیکت خالی است",
        description: "برای ثبت تیکت جدید، متن پیام را وارد کنید.",
        variant: "error",
      });
      return;
    }

    setCreating(true);

    try {
      const ticket = await createTicket(newTicketMessage);
      setNewTicketMessage("");
      setReplyMessage("");
      setSelectedTicketId(ticket.id);
      pushToast({
        title: "تیکت جدید ثبت شد",
        description: `تیکت ${ticket.ticketNumber} با وضعیت باز ایجاد شد.`,
        variant: "success",
      });
    } catch (reason) {
      pushToast({
        title: "ثبت تیکت ناموفق بود",
        description: reason instanceof Error ? reason.message : "خطای نامشخص",
        variant: "error",
      });
    } finally {
      setCreating(false);
    }
  }

  async function handleSendMessage() {
    if (!selectedTicket) {
      return;
    }

    if (!replyMessage.trim()) {
      pushToast({
        title: "متن پیام خالی است",
        description: "برای ارسال پیام، متن خود را وارد کنید.",
        variant: "error",
      });
      return;
    }

    setSending(true);

    try {
      await addUserMessage(selectedTicket.id, replyMessage);
      setReplyMessage("");
      pushToast({
        title: "پیام شما ارسال شد",
        description: `پیام جدید در ${selectedTicket.ticketNumber} ثبت شد.`,
        variant: "success",
      });
    } catch (reason) {
      pushToast({
        title: "ارسال پیام ناموفق بود",
        description: reason instanceof Error ? reason.message : "خطای نامشخص",
        variant: "error",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">تیکت‌های پشتیبانی</h1>
        <p className="max-w-3xl text-base leading-8 text-muted-foreground">
          سابقه تیکت‌ها، وضعیت هر درخواست و گفت‌وگوی شما با تیم پشتیبانی در این بخش نمایش داده می‌شود. در این نسخه فقط متن قابل ارسال است.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <TicketPlus className="size-5 text-accent" />
              ایجاد تیکت جدید
            </CardTitle>
            <CardDescription>موضوع تیکت از ابتدای متن شما ساخته می‌شود و وضعیت اولیه آن باز است.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={newTicketMessage}
              onChange={(event) => setNewTicketMessage(event.target.value)}
              className="min-h-40"
              placeholder="مشکل یا درخواست خود را کامل بنویسید..."
              aria-label="متن تیکت جدید"
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-7 text-muted-foreground">فقط متن پشتیبانی می‌شود و فایل یا دسته‌بندی در این نسخه غیرفعال است.</p>
              <Button variant="primary" disabled={creating} onClick={handleCreateTicket}>
                {creating ? "در حال ثبت..." : "ثبت تیکت"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Headset className="size-5 text-accent" />
              اطلاعات تماس
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <div className="rounded-[1.75rem] bg-surface p-4">
              <div className="mb-2 flex items-center gap-2 text-foreground">
                <Mail className="size-4 text-accent" />
                <span className="font-medium">ایمیل</span>
              </div>
              <p dir="ltr">{contact.email}</p>
            </div>
            <div className="rounded-[1.75rem] bg-surface p-4">
              <div className="mb-2 flex items-center gap-2 text-foreground">
                <PhoneCall className="size-4 text-accent" />
                <span className="font-medium">شماره تماس</span>
              </div>
              <p dir="ltr">{contact.phone}</p>
            </div>
            <div className="rounded-[1.75rem] bg-surface p-4">
              <p className="font-medium text-foreground">زمان پاسخ‌گویی</p>
              <p className="mt-2">{contact.availability}</p>
            </div>
          </CardContent>
        </Card>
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
      ) : (
        <div className="grid gap-6 xl:grid-cols-[22rem_minmax(0,1fr)]">
          <Card>
            <CardHeader>
              <CardTitle>سابقه تیکت‌ها</CardTitle>
              <CardDescription>{userTickets.length ? `${userTickets.length} تیکت ثبت شده` : "هنوز تیکتی ثبت نشده است."}</CardDescription>
            </CardHeader>
            <CardContent>
              {userTickets.length ? (
                <div className="space-y-3">
                  {userTickets.map((ticket) => {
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
                            <p className="truncate text-sm font-semibold text-foreground">{ticket.title}</p>
                            <p className="mt-1 text-xs text-muted-foreground">{ticket.ticketNumber}</p>
                          </div>
                          <TicketStatusBadge status={ticket.status} />
                        </div>
                        <p className="mt-3 text-sm leading-7 text-muted-foreground">{getLastMessagePreview(ticket.messages)}</p>
                        <p className="mt-3 text-xs text-muted-foreground">آخرین بروزرسانی: {formatDate(ticket.updatedAt)}</p>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <EmptyState title="تیکتی ندارید" description="از بخش بالای صفحه اولین تیکت خود را ثبت کنید تا در اینجا نمایش داده شود." className="min-h-72" />
              )}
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
                  <CardDescription>برای مشاهده جزئیات، یک تیکت را انتخاب کنید.</CardDescription>
                </>
              )}
            </CardHeader>
            <CardContent className="space-y-5">
              {selectedTicket ? (
                <>
                  <div className="space-y-3 rounded-[2rem] bg-surface/70 p-4">
                    {selectedTicket.messages.map((message) => (
                      <TicketMessageBubble key={message.id} message={message} />
                    ))}
                  </div>

                  {selectedTicket.status === "closed" ? (
                    <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-600">
                      این تیکت بسته شده است و دیگر امکان ارسال پیام جدید در آن وجود ندارد.
                    </div>
                  ) : null}

                  <div className="space-y-4">
                    <div>
                      <p className="mb-2 text-sm font-medium text-foreground">ارسال پیام جدید</p>
                      <Textarea
                        value={replyMessage}
                        onChange={(event) => setReplyMessage(event.target.value)}
                        className="min-h-36"
                        placeholder={selectedTicket.status === "closed" ? "این تیکت بسته شده است" : "پیام خود را برای تیم پشتیبانی بنویسید..."}
                        disabled={selectedTicket.status === "closed" || sending}
                        aria-label="متن پیام به پشتیبانی"
                      />
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm leading-7 text-muted-foreground">در این نسخه فقط پیام متنی ثبت می‌شود.</p>
                      <Button variant="primary" className="gap-2" disabled={selectedTicket.status === "closed" || sending} onClick={handleSendMessage}>
                        <SendHorizontal className="size-4" />
                        {sending ? "در حال ارسال..." : "ارسال پیام"}
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <EmptyState title="تیکتی انتخاب نشده است" description="بعد از ثبت یا انتخاب تیکت، گفت‌وگوی کامل آن در اینجا نمایش داده می‌شود." className="min-h-80" />
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
