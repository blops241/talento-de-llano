import { redirect } from "next/navigation";

import AppShell from "@/components/app/AppShell";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

const dashboardByRole: Record<string, string> = {
  PLAYER: "/jugador",
  GUARDIAN: "/tutor",
  SCOUT: "/visor",
  CLUB: "/club",
  ADMIN: "/admin",
};

export default async function PlayerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  if (session.role !== "PLAYER") {
    redirect(
      dashboardByRole[session.role] ?? "/"
    );
  }

  const user = await prisma.user.findUnique({
    where: {
      id: session.userId,
    },

    select: {
      status: true,

      playerProfile: {
        select: {
          firstName: true,
          paternalSurname: true,
        },
      },
    },
  });

  if (
    !user ||
    user.status !== "ACTIVE" ||
    !user.playerProfile
  ) {
    redirect("/login");
  }

  const firstName =
    user.playerProfile.firstName;

  const paternalSurname =
    user.playerProfile.paternalSurname;

  const userName =
    `${firstName} ${paternalSurname}`.trim();

  const initials =
    `${firstName.charAt(0)}${paternalSurname.charAt(0)}`
      .toUpperCase();

  return (
    <AppShell
      role="player"
      userName={userName}
      initials={initials}
    >
      {children}
    </AppShell>
  );
}