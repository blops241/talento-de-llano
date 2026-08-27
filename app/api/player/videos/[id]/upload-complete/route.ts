import * as z from "zod";

import { getCloudinary } from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

const MAX_VIDEO_BYTES =
  100 * 1024 * 1024;

const requestSchema = z.object({
  publicId: z.string().min(1),
});

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function POST(
  request: Request,
  context: RouteContext
) {
  try {
    const session = await getSession();

    if (!session) {
      return Response.json(
        {
          ok: false,
          message: "Debes iniciar sesión.",
        },
        { status: 401 }
      );
    }

    if (session.role !== "PLAYER") {
      return Response.json(
        {
          ok: false,
          message:
            "No tienes permiso para completar esta subida.",
        },
        { status: 403 }
      );
    }

    const { id } = await context.params;

    const user = await prisma.user.findUnique({
      where: {
        id: session.userId,
      },
      select: {
        role: true,
        status: true,
        playerProfile: {
          select: {
            id: true,
          },
        },
      },
    });

    if (
      !user ||
      user.role !== "PLAYER" ||
      user.status !== "ACTIVE" ||
      !user.playerProfile
    ) {
      return Response.json(
        {
          ok: false,
          message:
            "No se encontró un perfil de jugador activo.",
        },
        { status: 404 }
      );
    }

    const video = await prisma.video.findFirst({
      where: {
        id,
        playerId: user.playerProfile.id,
      },
      select: {
        id: true,
      },
    });

    if (!video) {
      return Response.json(
        {
          ok: false,
          message: "No se encontró ese video.",
        },
        { status: 404 }
      );
    }

    const body = await request.json();
    const result = requestSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        {
          ok: false,
          message:
            "La información de la subida no es válida.",
        },
        { status: 400 }
      );
    }

    const expectedPublicId =
      `talento-de-llano/players/${user.playerProfile.id}/${video.id}`;

    if (
      result.data.publicId !== expectedPublicId
    ) {
      return Response.json(
        {
          ok: false,
          message:
            "El archivo subido no corresponde a este video.",
        },
        { status: 400 }
      );
    }

    const cloudinary = getCloudinary();

    const resource =
      await cloudinary.api.resource(
        result.data.publicId,
        {
          resource_type: "video",
        }
      );

    if (
      typeof resource.bytes === "number" &&
      resource.bytes > MAX_VIDEO_BYTES
    ) {
      await cloudinary.uploader.destroy(
        result.data.publicId,
        {
          resource_type: "video",
          invalidate: true,
        }
      );

      return Response.json(
        {
          ok: false,
          message:
            "El video supera el límite de 100 MB de Talento de Llano.",
        },
        { status: 413 }
      );
    }

    const durationSeconds =
      typeof resource.duration === "number"
        ? Math.max(
            1,
            Math.round(resource.duration)
          )
        : null;

    const thumbnailUrl =
      cloudinary.url(
        result.data.publicId,
        {
          resource_type: "video",
          format: "jpg",
          secure: true,
          transformation: [
            {
              start_offset: "0",
              width: 1280,
              height: 720,
              crop: "limit",
              quality: "auto",
            },
          ],
        }
      );

    const updatedVideo =
      await prisma.video.update({
        where: {
          id: video.id,
        },
        data: {
          storageKey:
            result.data.publicId,
          fileUrl: resource.secure_url,
          thumbnailUrl,
          durationSeconds,
          status: "PUBLISHED",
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

    return Response.json({
      ok: true,
      message:
        "Video subido y publicado correctamente.",
      video: {
        ...updatedVideo,
        occurredAt:
          updatedVideo.occurredAt
            ? updatedVideo.occurredAt
                .toISOString()
                .slice(0, 10)
            : null,
      },
    });
  } catch (error) {
    console.error(
      "Error completando subida de video:",
      error
    );

    return Response.json(
      {
        ok: false,
        message:
          "No fue posible validar y publicar el video.",
      },
      { status: 500 }
    );
  }
}
