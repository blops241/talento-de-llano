"use client";

import { ReactNode, useState } from "react";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { AppRole } from "./navigation";

type AppShellProps = {
  role: AppRole;
  userName: string;
  initials: string;
  children: ReactNode;
};

export default function AppShell({
  role,
  userName,
  initials,
  children,
}: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-[#080b0a] text-white">
      <Sidebar
        role={role}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <Topbar
        role={role}
        userName={userName}
        initials={initials}
        onOpenMenu={() => setSidebarOpen(true)}
      />

      <main className="min-h-dvh pt-20 lg:pl-72">
        <div className="mx-auto w-full max-w-400 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}