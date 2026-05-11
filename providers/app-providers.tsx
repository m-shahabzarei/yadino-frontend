"use client";

import {NextIntlClientProvider} from "next-intl";
import type {AbstractIntlMessages} from "use-intl";

import {Toaster} from "@/components/ui/toaster";

interface AppProvidersProps {
  children: React.ReactNode;
  locale: string;
  messages: AbstractIntlMessages;
}

export function AppProviders({children, locale, messages}: AppProvidersProps) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages} timeZone="Asia/Tehran">
      {children}
      <Toaster />
    </NextIntlClientProvider>
  );
}
