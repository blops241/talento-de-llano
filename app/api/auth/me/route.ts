import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export async function GET() {
  try {
    const session = await getSession();

    if (!session) {
      return Response.json(
        {
          ok: false,
          authenticated: false,
        },
        {
          status: 401,
        }
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        id: session.userId,
      },

      select: {
        id: true,
        email: true,
        phone: true,
        role: true,
        status: true,

        playerProfile: {
          select: {
            id: true,
            firstName: true,
            paternalSurname: true,
            maternalSurname: true,
            state: true,
            municipality: true,
            primaryPosition: true,
          },
        },
      },
    });

    if (!user) {
      return Response.json(
        {
          ok: false,
          authenticated: false,
        },
        {
          status: 401,
        }
      );
    }

    return Response.json({
      ok: true,
      authenticated: true,
      user,
    });
  } catch (error) {
    console.error(
      "Error obteniendo sesión:",
      error
    );

    return Response.json(
      {
        ok: false,
        authenticated: false,
      },
      {
        status: 500,
      }
    );
  }
}