import AppShell from "@/components/app/AppShell";

export default function PlayerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppShell
      role="player"
      userName="Juan Pérez"
      initials="JP"
    >
      {children}
    </AppShell>
  );
}