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

const dominantFootValues = [
  "RIGHT",
  "LEFT",
  "BOTH",
] as const;

const namePattern =
  /^[\p{L}\s'-]+$/u;

const profileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "El nombre es demasiado corto.")
    .max(50, "El nombre es demasiado largo.")
    .regex(
      namePattern,
      "El nombre contiene caracteres no permitidos."
    ),

  paternalSurname: z
    .string()
    .trim()
    .min(
      2,
      "El apellido paterno es demasiado corto."
    )
    .max(
      50,
      "El apellido paterno es demasiado largo."
    )
    .regex(
      namePattern,
      "El apellido paterno contiene caracteres no permitidos."
    ),

  maternalSurname: z
    .string()
    .trim()
    .max(
      50,
      "El apellido materno es demasiado largo."
    )
    .regex(
      namePattern,
      "El apellido materno contiene caracteres no permitidos."
    )
    .nullable(),

  birthDate: z
    .string()
    .regex(
      /^\d{4}-\d{2}-\d{2}$/,
      "La fecha de nacimiento no es válida."
    ),

  country: z
    .string()
    .trim()
    .min(2, "Ingresa un país válido.")
    .max(80),

  state: z
    .string()
    .trim()
    .min(2, "Ingresa un estado válido.")
    .max(80),

  municipality: z
    .string()
    .trim()
    .min(
      2,
      "Ingresa un municipio válido."
    )
    .max(100),

  primaryPosition:
    z.enum(playerPositionValues),

  secondaryPositions: z
    .array(z.enum(playerPositionValues))
    .max(
      5,
      "Selecciona como máximo 5 posiciones secundarias."
    ),

  dominantFoot: z
    .enum(dominantFootValues)
    .nullable(),

  heightCm: z
    .number()
    .int()
    .min(
      120,
      "La estatura mínima válida es 120 cm."
    )
    .max(
      230,
      "La estatura máxima válida es 230 cm."
    )
    .nullable(),

  weightKg: z
    .number()
    .int()
    .min(
      30,
      "El peso mínimo válido es 30 kg."
    )
    .max(
      200,
      "El peso máximo válido es 200 kg."
    )
    .nullable(),

  category: z
    .string()
    .trim()
    .max(50)
    .nullable(),

  currentClub: z
    .string()
    .trim()
    .max(120)
    .nullable(),

  bio: z
    .string()
    .trim()
    .max(
      600,
      "La biografía no puede superar 600 caracteres."
    )
    .nullable(),

  available: z.boolean(),

  showMunicipality: z.boolean(),
});

export async function GET() {
  try {
    const session =
      await getSession();

    if (!session) {
      return Response.json(
        {
          ok: false,
          message:
            "Debes iniciar sesión.",
        },
        { status: 401 }
      );
    }

    if (session.role !== "PLAYER") {
      return Response.json(
        {
          ok: false,
          message:
            "No tienes permiso para acceder a este perfil.",
        },
        { status: 403 }
      );
    }

    const user =
      await prisma.user.findUnique({
        where: {
          id: session.userId,
        },
        select: {
          status: true,
          playerProfile: {
            select: {
              firstName: true,
              paternalSurname: true,
              maternalSurname: true,
              birthDate: true,
              country: true,
              state: true,
              municipality: true,
              primaryPosition: true,
              secondaryPositions: true,
              dominantFoot: true,
              heightCm: true,
              weightKg: true,
              category: true,
              currentClub: true,
              bio: true,
              available: true,
              showMunicipality: true,
            },
          },
        },
      });

    if (
      !user ||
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

    const profile =
      user.playerProfile;

    return Response.json({
      ok: true,
      profile: {
        ...profile,
        birthDate: toDateInputValue(
          profile.birthDate
        ),
      },
    });
  } catch (error) {
    console.error(
      "Error obteniendo perfil del jugador:",
      error
    );

    return Response.json(
      {
        ok: false,
        message:
          "Ocurrió un error al cargar el perfil.",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request
) {
  try {
    const session =
      await getSession();

    if (!session) {
      return Response.json(
        {
          ok: false,
          message:
            "Debes iniciar sesión.",
        },
        { status: 401 }
      );
    }

    if (session.role !== "PLAYER") {
      return Response.json(
        {
          ok: false,
          message:
            "No tienes permiso para modificar este perfil.",
        },
        { status: 403 }
      );
    }

    const user =
      await prisma.user.findUnique({
        where: {
          id: session.userId,
        },
        select: {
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

    const body = await request.json();

    const result =
      profileSchema.safeParse(body);

    if (!result.success) {
      const firstIssue =
        result.error.issues[0];

      return Response.json(
        {
          ok: false,
          message:
            firstIssue?.message ??
            "Revisa la información del formulario.",
        },
        { status: 400 }
      );
    }

    const data = result.data;

    if (
      !isValidDateString(
        data.birthDate
      )
    ) {
      return Response.json(
        {
          ok: false,
          message:
            "La fecha de nacimiento no es válida.",
        },
        { status: 400 }
      );
    }

    const birthDate = new Date(
      `${data.birthDate}T00:00:00.000Z`
    );

    const age = calculateAge(
      birthDate
    );

    if (age < 18) {
      return Response.json(
        {
          ok: false,
          message:
            "Una cuenta de jugador independiente debe pertenecer a una persona mayor de edad.",
        },
        { status: 400 }
      );
    }

    if (birthDate > new Date()) {
      return Response.json(
        {
          ok: false,
          message:
            "La fecha de nacimiento no puede estar en el futuro.",
        },
        { status: 400 }
      );
    }

    const secondaryPositions =
      Array.from(
        new Set(
          data.secondaryPositions.filter(
            (position) =>
              position !==
              data.primaryPosition
          )
        )
      );

    const updatedProfile =
      await prisma.playerProfile.update({
        where: {
          id: user.playerProfile.id,
        },
        data: {
          firstName: data.firstName,
          paternalSurname:
            data.paternalSurname,
          maternalSurname:
            cleanNullableString(
              data.maternalSurname
            ),
          birthDate,
          country: data.country,
          state: data.state,
          municipality:
            data.municipality,
          primaryPosition:
            data.primaryPosition,
          secondaryPositions,
          dominantFoot:
            data.dominantFoot,
          heightCm: data.heightCm,
          weightKg: data.weightKg,
          category:
            cleanNullableString(
              data.category
            ),
          currentClub:
            cleanNullableString(
              data.currentClub
            ),
          bio: cleanNullableString(
            data.bio
          ),
          available:
            data.available,
          showMunicipality:
            data.showMunicipality,
        },
        select: {
          firstName: true,
          paternalSurname: true,
          maternalSurname: true,
          birthDate: true,
          country: true,
          state: true,
          municipality: true,
          primaryPosition: true,
          secondaryPositions: true,
          dominantFoot: true,
          heightCm: true,
          weightKg: true,
          category: true,
          currentClub: true,
          bio: true,
          available: true,
          showMunicipality: true,
        },
      });

    return Response.json({
      ok: true,
      message:
        "Perfil actualizado correctamente.",
      profile: {
        ...updatedProfile,
        birthDate: toDateInputValue(
          updatedProfile.birthDate
        ),
      },
    });
  } catch (error) {
    console.error(
      "Error actualizando perfil del jugador:",
      error
    );

    return Response.json(
      {
        ok: false,
        message:
          "Ocurrió un error al guardar los cambios.",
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

  const cleanValue = value.trim();

  return cleanValue.length > 0
    ? cleanValue
    : null;
}

function toDateInputValue(
  date: Date
) {
  return date
    .toISOString()
    .slice(0, 10);
}

function isValidDateString(
  value: string
) {
  const match = value.match(
    /^(\d{4})-(\d{2})-(\d{2})$/
  );

  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const date = new Date(
    Date.UTC(
      year,
      month - 1,
      day
    )
  );

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() ===
      month - 1 &&
    date.getUTCDate() === day
  );
}

function calculateAge(
  birthDate: Date
) {
  const today = new Date();

  let age =
    today.getUTCFullYear() -
    birthDate.getUTCFullYear();

  const currentMonth =
    today.getUTCMonth();

  const birthMonth =
    birthDate.getUTCMonth();

  if (
    currentMonth < birthMonth ||
    (currentMonth === birthMonth &&
      today.getUTCDate() <
        birthDate.getUTCDate())
  ) {
    age--;
  }

  return age;
}