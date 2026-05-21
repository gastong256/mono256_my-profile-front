export default function ProductFlowLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main id="main" className="min-h-screen">
      {children}
    </main>
  );
}
