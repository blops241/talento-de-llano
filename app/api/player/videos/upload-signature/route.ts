import * as z from "zod";

import {
  getCloudinary,
  getCloudinaryPublicConfig,
} from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

const requestSchema = z.object({
  videoId: z.string().min(1),
});

export async function POST(request: Request) {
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
            "No tienes permiso para subir videos de jugador.",
        },
        { status: 403 }
      );
    }

    const body = await request.json();
    const result = requestSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        {
          ok: false,
          message: "El video solicitado no es válido.",
        },
        { status: 400 }
      );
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
        id: result.data.videoId,
        playerId: user.playerProfile.id,
      },
      select: {
        id: true,
        storageKey: true,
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

    if (video.storageKey) {
      return Response.json(
        {
          ok: false,
          message:
            "Este video ya tiene un archivo asociado.",
        },
        { status: 409 }
      );
    }

    const cloudinary = getCloudinary();
    const { cloudName, apiKey } =
      getCloudinaryPublicConfig();

    const timestamp = Math.floor(
      Date.now() / 1000
    );

    const folder = `talento-de-llano/players/${user.playerProfile.id}`;
    const publicId = video.id;

    const parametersToSign = {
      folder,
      overwrite: true,
      public_id: publicId,
      timestamp,
    };

    const signature =
      cloudinary.utils.api_sign_request(
        parametersToSign,
        process.env.CLOUDINARY_API_SECRET!
      );

    return Response.json({
      ok: true,
      upload: {
        cloudName,
        apiKey,
        timestamp,
        signature,
        folder,
        publicId,
        overwrite: true,
        uploadUrl: `https://api.cloudinary.com/v1_1/${cloudName}/video/upload`,
      },
    });
  } catch (error) {
    console.error(
      "Error generando firma de Cloudinary:",
      error
    );

    return Response.json(
      {
        ok: false,
        message:
          "No fue posible preparar la subida del video.",
      },
      { status: 500 }
    );
  }
}
