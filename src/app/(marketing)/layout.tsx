import { Mono256AppShell } from "@/components/layout/mono256";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <Mono256AppShell>{children}</Mono256AppShell>;
}
