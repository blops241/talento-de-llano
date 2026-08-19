import bcrypt from "bcryptjs";
import * as z from "zod";

import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/session";

const loginSchema = z.object({
  email: z.email(
    "Ingresa un correo electrónico válido."
  ),

  password: z
    .string()
    .min(1, "La contraseña es obligatoria."),
});

const routeByRole: Record<string, string> = {
  PLAYER: "/jugador",
  GUARDIAN: "/tutor",
  SCOUT: "/visor",
  CLUB: "/club",
  ADMIN: "/admin",
};

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result =
      loginSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        {
          ok: false,
          message:
            "Ingresa un correo y contraseña válidos.",
        },
        {
          status: 400,
        }
      );
    }

    const email = result.data.email
      .trim()
      .toLowerCase();

    const user = await prisma.user.findUnique({
      where: {
        email,
      },

      select: {
        id: true,
        email: true,
        passwordHash: true,
        role: true,
        status: true,

        playerProfile: {
          select: {
            firstName: true,
            paternalSurname: true,
          },
        },
      },
    });

    if (!user) {
      return Response.json(
        {
          ok: false,
          message:
            "Correo o contraseña incorrectos.",
        },
        {
          status: 401,
        }
      );
    }

    const passwordIsValid =
      await bcrypt.compare(
        result.data.password,
        user.passwordHash
      );

    if (!passwordIsValid) {
      return Response.json(
        {
          ok: false,
          message:
            "Correo o contraseña incorrectos.",
        },
        {
          status: 401,
        }
      );
    }

    if (user.status === "SUSPENDED") {
      return Response.json(
        {
          ok: false,
          message:
            "Esta cuenta se encuentra suspendida.",
        },
        {
          status: 403,
        }
      );
    }

    if (user.status === "DEACTIVATED") {
      return Response.json(
        {
          ok: false,
          message:
            "Esta cuenta se encuentra desactivada.",
        },
        {
          status: 403,
        }
      );
    }

    await createSession(
      user.id,
      user.role
    );

    return Response.json({
      ok: true,

      message:
        "Inicio de sesión correcto.",

      user: {
        id: user.id,
        email: user.email,
        role: user.role,

        firstName:
          user.playerProfile?.firstName ??
          null,

        paternalSurname:
          user.playerProfile
            ?.paternalSurname ?? null,
      },

      redirectTo:
        routeByRole[user.role] ??
        "/",
    });
  } catch (error) {
    console.error(
      "Error iniciando sesión:",
      error
    );

    return Response.json(
      {
        ok: false,
        message:
          "Ocurrió un error al iniciar sesión.",
      },
      {
        status: 500,
      }
    );
  }
}