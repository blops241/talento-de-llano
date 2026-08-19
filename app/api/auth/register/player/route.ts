import bcrypt from "bcryptjs";
import * as z from "zod";

import { prisma } from "@/lib/prisma";
import {
  DominantFoot,
  PlayerPosition,
  UserRole,
} from "@/app/generated/prisma/enums";

/* =========================================================
   VALORES DEL FRONTEND
========================================================= */

const positionValues = [
  "Portero",
  "Defensa central",
  "Lateral derecho",
  "Lateral izquierdo",
  "Carrilero derecho",
  "Carrilero izquierdo",
  "Mediocentro defensivo",
  "Mediocentro",
  "Mediocentro ofensivo",
  "Extremo derecho",
  "Extremo izquierdo",
  "Delantero centro",
  "Segundo delantero",
] as const;

const dominantFootValues = [
  "Derecha",
  "Izquierda",
  "Ambas",
] as const;

/* =========================================================
   VALIDACIÓN
========================================================= */

const registerPlayerSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "El nombre es obligatorio.")
    .max(60),

  paternalSurname: z
    .string()
    .trim()
    .min(2, "El apellido paterno es obligatorio.")
    .max(60),

  maternalSurname: z
    .string()
    .trim()
    .max(60)
    .optional()
    .default(""),

  birthDate: z
    .string()
    .trim()
    .min(1, "La fecha de nacimiento es obligatoria."),

  country: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .default("México"),

  state: z
    .string()
    .trim()
    .min(2, "El estado es obligatorio.")
    .max(80),

  municipality: z
    .string()
    .trim()
    .max(100)
    .optional()
    .default(""),

  email: z.email("Ingresa un correo electrónico válido."),

  phone: z
    .string()
    .trim()
    .max(25)
    .optional()
    .default(""),

  password: z
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres.")
    .regex(
      /[A-Z]/,
      "La contraseña debe contener al menos una mayúscula."
    )
    .regex(
      /[0-9]/,
      "La contraseña debe contener al menos un número."
    ),

  primaryPosition: z.enum(positionValues),

  secondaryPositions: z
    .array(z.enum(positionValues))
    .default([]),

  dominantFoot: z
    .enum(dominantFootValues)
    .optional(),

  heightCm: z
    .number()
    .int()
    .min(120)
    .max(230)
    .optional()
    .nullable(),

  currentClub: z
    .string()
    .trim()
    .max(120)
    .optional()
    .default(""),

  category: z
    .string()
    .trim()
    .max(50)
    .optional()
    .default(""),
});

/* =========================================================
   MAPEO FRONTEND -> PRISMA
========================================================= */

const positionMap: Record<
  (typeof positionValues)[number],
  PlayerPosition
> = {
  Portero: PlayerPosition.GOALKEEPER,

  "Defensa central":
    PlayerPosition.CENTER_BACK,

  "Lateral derecho":
    PlayerPosition.RIGHT_BACK,

  "Lateral izquierdo":
    PlayerPosition.LEFT_BACK,

  "Carrilero derecho":
    PlayerPosition.RIGHT_WING_BACK,

  "Carrilero izquierdo":
    PlayerPosition.LEFT_WING_BACK,

  "Mediocentro defensivo":
    PlayerPosition.DEFENSIVE_MIDFIELDER,

  Mediocentro:
    PlayerPosition.CENTRAL_MIDFIELDER,

  "Mediocentro ofensivo":
    PlayerPosition.ATTACKING_MIDFIELDER,

  "Extremo derecho":
    PlayerPosition.RIGHT_WINGER,

  "Extremo izquierdo":
    PlayerPosition.LEFT_WINGER,

  "Delantero centro":
    PlayerPosition.STRIKER,

  "Segundo delantero":
    PlayerPosition.SECOND_STRIKER,
};

const dominantFootMap: Record<
  (typeof dominantFootValues)[number],
  DominantFoot
> = {
  Derecha: DominantFoot.RIGHT,
  Izquierda: DominantFoot.LEFT,
  Ambas: DominantFoot.BOTH,
};

/* =========================================================
   UTILIDADES
========================================================= */

function getAge(birthDate: Date) {
  const today = new Date();

  let age =
    today.getUTCFullYear() -
    birthDate.getUTCFullYear();

  const monthDifference =
    today.getUTCMonth() -
    birthDate.getUTCMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 &&
      today.getUTCDate() < birthDate.getUTCDate())
  ) {
    age--;
  }

  return age;
}

/* =========================================================
   POST /api/auth/register/player
========================================================= */

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result =
      registerPlayerSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        {
          ok: false,
          message:
            "Hay datos inválidos en el formulario.",
          errors: result.error.flatten(),
        },
        {
          status: 400,
        }
      );
    }

    const data = result.data;

    /* ---------------------------------------------
       NORMALIZAR CORREO
    --------------------------------------------- */

    const email = data.email
      .trim()
      .toLowerCase();

    /* ---------------------------------------------
       VALIDAR FECHA
    --------------------------------------------- */

    const birthDate = new Date(
      `${data.birthDate}T00:00:00.000Z`
    );

    if (Number.isNaN(birthDate.getTime())) {
      return Response.json(
        {
          ok: false,
          message:
            "La fecha de nacimiento no es válida.",
        },
        {
          status: 400,
        }
      );
    }

    const age = getAge(birthDate);

    if (age < 18) {
      return Response.json(
        {
          ok: false,
          message:
            "El registro de jugador es solo para mayores de edad. Los menores deben ser registrados por su padre, madre o tutor.",
        },
        {
          status: 400,
        }
      );
    }

    /* ---------------------------------------------
       VALIDAR CONTRASEÑA BCRYPT
    --------------------------------------------- */

    if (bcrypt.truncates(data.password)) {
      return Response.json(
        {
          ok: false,
          message:
            "La contraseña es demasiado larga.",
        },
        {
          status: 400,
        }
      );
    }

    /* ---------------------------------------------
       CORREO DUPLICADO
    --------------------------------------------- */

    const existingUser =
      await prisma.user.findUnique({
        where: {
          email,
        },
        select: {
          id: true,
        },
      });

    if (existingUser) {
      return Response.json(
        {
          ok: false,
          message:
            "Ya existe una cuenta registrada con este correo electrónico.",
        },
        {
          status: 409,
        }
      );
    }

    /* ---------------------------------------------
       HASH
    --------------------------------------------- */

    const passwordHash =
      await bcrypt.hash(data.password, 12);

    /* ---------------------------------------------
       USER + PLAYER PROFILE
    --------------------------------------------- */

    const user = await prisma.user.create({
      data: {
        email,

        phone:
          data.phone.length > 0
            ? data.phone
            : null,

        passwordHash,

        role: UserRole.PLAYER,

        playerProfile: {
          create: {
            firstName: data.firstName,

            paternalSurname:
              data.paternalSurname,

            maternalSurname:
              data.maternalSurname.length > 0
                ? data.maternalSurname
                : null,

            birthDate,

            country: data.country,

            state: data.state,

            municipality:
              data.municipality.length > 0
                ? data.municipality
                : null,

            primaryPosition:
              positionMap[
                data.primaryPosition
              ],

            secondaryPositions:
              data.secondaryPositions.map(
                (position) =>
                  positionMap[position]
              ),

            dominantFoot:
              data.dominantFoot
                ? dominantFootMap[
                    data.dominantFoot
                  ]
                : null,

            heightCm:
              data.heightCm ?? null,

            currentClub:
              data.currentClub.length > 0
                ? data.currentClub
                : null,

            category:
              data.category.length > 0
                ? data.category
                : null,

            available: true,
          },
        },
      },

      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,

        playerProfile: {
          select: {
            id: true,
            firstName: true,
            paternalSurname: true,
            primaryPosition: true,
            state: true,
          },
        },
      },
    });

    return Response.json(
      {
        ok: true,
        message:
          "Cuenta de jugador creada correctamente.",
        user,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(
      "Error registrando jugador:",
      error
    );

    return Response.json(
      {
        ok: false,
        message:
          "Ocurrió un error al crear la cuenta.",
      },
      {
        status: 500,
      }
    );
  }
}