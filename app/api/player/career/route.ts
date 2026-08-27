import * as z from "zod";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

const playerPositionValues = [
  "GOALKEEPER",
  "CENTER_BACK",
  "RIGHT_BACK",
  "LEFT_BACK",
  "RIGHT_WING_BACK",
  "LEFT_WING_BACK",
  "DEFENSIVE_MIDFIELDER",
  "CENTRAL_MIDFIELDER",
  "ATTACKING_MIDFIELDER",
  "RIGHT_WINGER",
  "LEFT_WINGER",
  "STRIKER",
  "SECOND_STRIKER",
] as const;

const currentYear = new Date().getUTCFullYear();

const careerSchema = z
  .object({
    teamName: z.string().trim().min(2, "Ingresa el nombre del equipo o academia.").max(120),
    category: z.string().trim().max(50).nullable(),
    position: z.enum(playerPositionValues).nullable(),
    startYear: z.number().int().min(1950).max(currentYear + 1),
    endYear: z.number().int().min(1950).max(currentYear + 1).nullable(),
    current: z.boolean(),
    description: z.string().trim().max(500).nullable(),
  })
  .superRefine((data, ctx) => {
    if (data.current) return;

    if (data.endYear === null) {
      ctx.addIssue({
        code: "custom",
        path: ["endYear"],
        message: "Indica el año final o marca que actualmente sigues en el equipo.",
      });
      return;
    }

    if (data.endYear < data.startYear) {
      ctx.addIssue({
        code: "custom",
        path: ["endYear"],
        message: "El año final no puede ser menor que el año inicial.",
      });
    }
  });

async function getActivePlayerProfileId() {
  const session = await getSession();

  if (!session) {
    return { ok: false as const, status: 401, message: "Debes iniciar sesión." };
  }

  if (session.role !== "PLAYER") {
    return {
      ok: false as const,
      status: 403,
      message: "No tienes permiso para administrar esta trayectoria.",
    };
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      status: true,
      playerProfile: { select: { id: true } },
    },
  });

  if (!user || user.status !== "ACTIVE" || !user.playerProfile) {
    return {
      ok: false as const,
      status: 404,
      message: "No se encontró un perfil de jugador activo.",
    };
  }

  return { ok: true as const, playerId: user.playerProfile.id };
}

export async function GET() {
  try {
    const access = await getActivePlayerProfileId();

    if (!access.ok) {
      return Response.json(
        { ok: false, message: access.message },
        { status: access.status }
      );
    }

    const careers = await prisma.playerCareer.findMany({
      where: { playerId: access.playerId },
      orderBy: [
        { current: "desc" },
        { endYear: "desc" },
        { startYear: "desc" },
        { createdAt: "desc" },
      ],
      select: {
        id: true,
        teamName: true,
        category: true,
        position: true,
        startYear: true,
        endYear: true,
        current: true,
        description: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return Response.json({ ok: true, careers });
  } catch (error) {
    console.error("Error cargando trayectoria:", error);

    return Response.json(
      { ok: false, message: "Ocurrió un error al cargar tu trayectoria." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const access = await getActivePlayerProfileId();

    if (!access.ok) {
      return Response.json(
        { ok: false, message: access.message },
        { status: access.status }
      );
    }

    const body = await request.json();
    const result = careerSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        {
          ok: false,
          message: result.error.issues[0]?.message ?? "Revisa los datos de la trayectoria.",
        },
        { status: 400 }
      );
    }

    const data = result.data;

    const career = await prisma.playerCareer.create({
      data: {
        playerId: access.playerId,
        teamName: data.teamName,
        category: cleanNullableString(data.category),
        position: data.position,
        startYear: data.startYear,
        endYear: data.current ? null : data.endYear,
        current: data.current,
        description: cleanNullableString(data.description),
      },
      select: {
        id: true,
        teamName: true,
        category: true,
        position: true,
        startYear: true,
        endYear: true,
        current: true,
        description: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return Response.json(
      { ok: true, message: "Experiencia agregada correctamente.", career },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error agregando trayectoria:", error);

    return Response.json(
      { ok: false, message: "Ocurrió un error al agregar la experiencia." },
      { status: 500 }
    );
  }
}

function cleanNullableString(value: string | null) {
  if (value === null) return null;
  const cleanValue = value.trim();
  return cleanValue.length > 0 ? cleanValue : null;
}