import * as z from "zod";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

const videoTypes = [
  "MATCH",
  "TRAINING",
  "TRYOUT",
  "HIGHLIGHTS",
  "OTHER",
] as const;

const videoVisibilities = [
  "REGISTERED_USERS",
  "VERIFIED_SCOUTS",
  "PUBLIC",
  "PRIVATE",
] as const;

const createVideoSchema = z.object({
  title: z.string().trim().min(3, "El título debe tener al menos 3 caracteres.").max(120),
  description: z.string().trim().max(600).nullable(),
  type: z.enum(videoTypes),
  competition: z.string().trim().max(120).nullable(),
  occurredAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "La fecha no es válida.").nullable(),
  visibility: z.enum(videoVisibilities),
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
      message: "No tienes permiso para administrar videos de jugador.",
    };
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      role: true,
      status: true,
      playerProfile: { select: { id: true } },
    },
  });

  if (!user || user.role !== "PLAYER" || user.status !== "ACTIVE" || !user.playerProfile) {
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

    const videos = await prisma.video.findMany({
      where: { playerId: access.playerId },
      orderBy: [
        { featured: "desc" },
        { createdAt: "desc" },
      ],
      select: {
        id: true,
        title: true,
        description: true,
        type: true,
        competition: true,
        occurredAt: true,
        fileUrl: true,
        thumbnailUrl: true,
        durationSeconds: true,
        status: true,
        visibility: true,
        featured: true,
        viewsCount: true,
        savesCount: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return Response.json({
      ok: true,
      videos: videos.map((video) => ({
        ...video,
        occurredAt: video.occurredAt
          ? video.occurredAt.toISOString().slice(0, 10)
          : null,
      })),
    });
  } catch (error) {
    console.error("Error cargando videos del jugador:", error);

    return Response.json(
      { ok: false, message: "Ocurrió un error al cargar tus videos." },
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
    const result = createVideoSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        {
          ok: false,
          message: result.error.issues[0]?.message ?? "Revisa los datos del video.",
        },
        { status: 400 }
      );
    }

    const data = result.data;

    const video = await prisma.video.create({
      data: {
        playerId: access.playerId,
        title: data.title,
        description: cleanNullableString(data.description),
        type: data.type,
        competition: cleanNullableString(data.competition),
        occurredAt: data.occurredAt
          ? new Date(`${data.occurredAt}T00:00:00.000Z`)
          : null,
        visibility: data.visibility,
        status: "DRAFT",
        featured: false,
      },
      select: {
        id: true,
        title: true,
        description: true,
        type: true,
        competition: true,
        occurredAt: true,
        fileUrl: true,
        thumbnailUrl: true,
        durationSeconds: true,
        status: true,
        visibility: true,
        featured: true,
        viewsCount: true,
        savesCount: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return Response.json(
      {
        ok: true,
        message: "Video guardado como borrador.",
        video: {
          ...video,
          occurredAt: video.occurredAt
            ? video.occurredAt.toISOString().slice(0, 10)
            : null,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creando video:", error);

    return Response.json(
      { ok: false, message: "Ocurrió un error al crear el video." },
      { status: 500 }
    );
  }
}

function cleanNullableString(value: string | null) {
  if (value === null) return null;
  const clean = value.trim();
  return clean.length > 0 ? clean : null;
}
