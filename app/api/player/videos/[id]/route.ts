import * as z from "zod";

import { getCloudinary } from "@/lib/cloudinary";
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

const updateVideoSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "El título debe tener al menos 3 caracteres.")
    .max(120),

  description: z
    .string()
    .trim()
    .max(600)
    .nullable(),

  type: z.enum(videoTypes),

  competition: z
    .string()
    .trim()
    .max(120)
    .nullable(),

  occurredAt: z
    .string()
    .regex(
      /^\d{4}-\d{2}-\d{2}$/,
      "La fecha no es válida."
    )
    .nullable(),

  visibility: z.enum(videoVisibilities),
});

const featuredSchema = z.object({
  action: z.literal("setFeatured"),
  featured: z.boolean(),
});

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

async function getActivePlayerProfileId() {
  const session = await getSession();

  if (!session) {
    return {
      ok: false as const,
      status: 401,
      message: "Debes iniciar sesión.",
    };
  }

  if (session.role !== "PLAYER") {
    return {
      ok: false as const,
      status: 403,
      message:
        "No tienes permiso para administrar videos de jugador.",
    };
  }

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
    return {
      ok: false as const,
      status: 404,
      message:
        "No se encontró un perfil de jugador activo.",
    };
  }

  return {
    ok: true as const,
    playerId: user.playerProfile.id,
  };
}

async function findOwnedVideo(
  id: string,
  playerId: string
) {
  return prisma.video.findFirst({
    where: {
      id,
      playerId,
    },
    select: {
      id: true,
      status: true,
      featured: true,
      storageKey: true,
    },
  });
}

export async function PATCH(
  request: Request,
  context: RouteContext
) {
  try {
    const access =
      await getActivePlayerProfileId();

    if (!access.ok) {
      return Response.json(
        {
          ok: false,
          message: access.message,
        },
        { status: access.status }
      );
    }

    const { id } = await context.params;

    const existingVideo =
      await findOwnedVideo(
        id,
        access.playerId
      );

    if (!existingVideo) {
      return Response.json(
        {
          ok: false,
          message:
            "No se encontró ese video.",
        },
        { status: 404 }
      );
    }

    const body = await request.json();

    if (
      typeof body === "object" &&
      body !== null &&
      "action" in body
    ) {
      const featureResult =
        featuredSchema.safeParse(body);

      if (!featureResult.success) {
        return Response.json(
          {
            ok: false,
            message:
              "La acción solicitada no es válida.",
          },
          { status: 400 }
        );
      }

      const shouldFeature =
        featureResult.data.featured;

      if (
        shouldFeature &&
        existingVideo.status !==
          "PUBLISHED"
      ) {
        return Response.json(
          {
            ok: false,
            message:
              "Solo un video publicado puede marcarse como destacado.",
          },
          { status: 400 }
        );
      }

      const video =
        await prisma.$transaction(
          async (tx) => {
            if (shouldFeature) {
              await tx.video.updateMany({
                where: {
                  playerId:
                    access.playerId,
                  featured: true,
                },
                data: {
                  featured: false,
                },
              });
            }

            return tx.video.update({
              where: {
                id: existingVideo.id,
              },
              data: {
                featured:
                  shouldFeature,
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
          }
        );

      return Response.json({
        ok: true,
        message: shouldFeature
          ? "Video marcado como destacado."
          : "Video retirado de destacados.",
        video: {
          ...video,
          occurredAt:
            video.occurredAt
              ? video.occurredAt
                  .toISOString()
                  .slice(0, 10)
              : null,
        },
      });
    }

    const result =
      updateVideoSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        {
          ok: false,
          message:
            result.error.issues[0]
              ?.message ??
            "Revisa los datos del video.",
        },
        { status: 400 }
      );
    }

    const data = result.data;

    const video =
      await prisma.video.update({
        where: {
          id: existingVideo.id,
        },
        data: {
          title: data.title,
          description:
            cleanNullableString(
              data.description
            ),
          type: data.type,
          competition:
            cleanNullableString(
              data.competition
            ),
          occurredAt:
            data.occurredAt
              ? new Date(
                  `${data.occurredAt}T00:00:00.000Z`
                )
              : null,
          visibility:
            data.visibility,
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
        "Video actualizado correctamente.",
      video: {
        ...video,
        occurredAt:
          video.occurredAt
            ? video.occurredAt
                .toISOString()
                .slice(0, 10)
            : null,
      },
    });
  } catch (error) {
    console.error(
      "Error actualizando video:",
      error
    );

    return Response.json(
      {
        ok: false,
        message:
          "Ocurrió un error al actualizar el video.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: RouteContext
) {
  try {
    const access =
      await getActivePlayerProfileId();

    if (!access.ok) {
      return Response.json(
        {
          ok: false,
          message: access.message,
        },
        { status: access.status }
      );
    }

    const { id } = await context.params;

    const existingVideo =
      await findOwnedVideo(
        id,
        access.playerId
      );

    if (!existingVideo) {
      return Response.json(
        {
          ok: false,
          message:
            "No se encontró ese video.",
        },
        { status: 404 }
      );
    }

    if (existingVideo.storageKey) {
      const cloudinary =
        getCloudinary();

      await cloudinary.uploader.destroy(
        existingVideo.storageKey,
        {
          resource_type: "video",
          invalidate: true,
        }
      );
    }

    await prisma.video.delete({
      where: {
        id: existingVideo.id,
      },
    });

    return Response.json({
      ok: true,
      message:
        "Video eliminado correctamente.",
    });
  } catch (error) {
    console.error(
      "Error eliminando video:",
      error
    );

    return Response.json(
      {
        ok: false,
        message:
          "Ocurrió un error al eliminar el video.",
      },
      { status: 500 }
    );
  }
}

function cleanNullableString(
  value: string | null
) {
  if (value === null) {
    return null;
  }

  const clean = value.trim();

  return clean.length > 0
    ? clean
    : null;
}
