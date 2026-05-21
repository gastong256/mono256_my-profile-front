import type { Metadata } from "next";

import { HeaderUiProvider } from "@/components/layout/header-ui-provider";
import { SystemToastProvider } from "@/components/shared/system/system-toast-provider";
import { defaultMetadata } from "@/lib/metadata";

import { fraunces } from "./fonts";
import "./globals.css";

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${fraunces.variable}`}>
      <body className="min-h-screen overflow-x-hidden bg-bg font-sans text-ink antialiased">
        <HeaderUiProvider>
          <SystemToastProvider>{children}</SystemToastProvider>
        </HeaderUiProvider>
      </body>
    </html>
  );
}
