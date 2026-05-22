import type { Metadata, Viewport } from "next";

import { SystemToastProvider } from "@/components/shared/system/system-toast-provider";
import { defaultMetadata } from "@/lib/metadata";

import { fraunces, geistMono, geistSans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = defaultMetadata;

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0C1A33",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full ${geistSans.variable} ${geistMono.variable} ${fraunces.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden bg-bg font-sans text-ink antialiased">
        <SystemToastProvider>{children}</SystemToastProvider>
      </body>
    </html>
  );
}
