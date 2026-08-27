 import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

const POSITION_LABELS: Record<string, string> = {
  GOALKEEPER: "Portero",
  CENTER_BACK: "Defensa central",
  RIGHT_BACK: "Lateral derecho",
  LEFT_BACK: "Lateral izquierdo",
  RIGHT_WING_BACK: "Carrilero derecho",
  LEFT_WING_BACK: "Carrilero izquierdo",
  DEFENSIVE_MIDFIELDER: "Mediocentro defensivo",
  CENTRAL_MIDFIELDER: "Mediocentro",
  ATTACKING_MIDFIELDER: "Mediocentro ofensivo",
  RIGHT_WINGER: "Extremo derecho",
  LEFT_WINGER: "Extremo izquierdo",
  STRIKER: "Delantero centro",
  SECOND_STRIKER: "Segundo delantero",
};

const FOOT_LABELS: Record<string, string> = {
  RIGHT: "Derecha",
  LEFT: "Izquierda",
  BOTH: "Ambas",
};

export default async function PlayerProfilePage() {
  const session = await getSession();

  if (!session || session.role !== "PLAYER") {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: {
      id: session.userId,
    },
    select: {
      email: true,
      role: true,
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
          category: true,
          currentClub: true,
          bio: true,
          available: true,
          discoverable: true,
          showMunicipality: true,
          verifiedScoutsOnly: true,
          career: {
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
            },
          },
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
    redirect("/login");
  }

  const profile = user.playerProfile;

  const fullName = [
    profile.firstName,
    profile.paternalSurname,
    profile.maternalSurname,
  ]
    .filter(Boolean)
    .join(" ");

  const initials =
    `${profile.firstName.charAt(0)}${profile.paternalSurname.charAt(0)}`
      .toUpperCase();

  const age = calculateAge(profile.birthDate);

  const primaryPosition =
    POSITION_LABELS[profile.primaryPosition] ??
    profile.primaryPosition;

  const secondaryPositions =
    profile.secondaryPositions.map(
      (position) =>
        POSITION_LABELS[position] ?? position
    );

  const positionSummary = [
    primaryPosition,
    secondaryPositions[0],
  ]
    .filter(Boolean)
    .join(" · ");

  const dominantFoot =
    profile.dominantFoot
      ? FOOT_LABELS[profile.dominantFoot] ??
        profile.dominantFoot
      : "No registrada";

  const height = profile.heightCm
    ? `${(profile.heightCm / 100).toFixed(2)} m`
    : "No registrada";

  const currentClub =
    profile.currentClub?.trim() ||
    "Sin equipo";

  const category =
    profile.category?.trim() ||
    "No registrada";

  const bio =
    profile.bio?.trim() ||
    "Aún no has agregado una descripción deportiva. Puedes completarla desde Editar perfil.";

  const location = [
    profile.state,
    profile.country,
  ]
    .filter(Boolean)
    .join(", ");

  const birthDate =
    formatBirthDate(profile.birthDate);

  const completionItems = [
    Boolean(profile.firstName),
    Boolean(profile.paternalSurname),
    Boolean(profile.birthDate),
    Boolean(profile.country),
    Boolean(profile.state),
    Boolean(profile.municipality),
    Boolean(profile.primaryPosition),
    Boolean(profile.dominantFoot),
    Boolean(profile.heightCm),
    Boolean(profile.category?.trim()),
    Boolean(profile.currentClub?.trim()),
    Boolean(profile.bio?.trim()),
    profile.career.length > 0,
  ];

  const completedItems =
    completionItems.filter(Boolean).length;

  const profileCompletion = Math.round(
    (completedItems / completionItems.length) * 100
  );

  const profileTasks = [
    {
      title: "Datos personales",
      description:
        "Nombre, nacimiento y ubicación.",
      completed:
        Boolean(profile.firstName) &&
        Boolean(profile.paternalSurname) &&
        Boolean(profile.birthDate) &&
        Boolean(profile.state) &&
        Boolean(profile.municipality),
    },
    {
      title: "Datos deportivos",
      description:
        "Posición, pierna hábil, estatura y categoría.",
      completed:
        Boolean(profile.primaryPosition) &&
        Boolean(profile.dominantFoot) &&
        Boolean(profile.heightCm) &&
        Boolean(profile.category?.trim()),
    },
    {
      title: "Descripción deportiva",
      description:
        "Cuéntale a los visores sobre tu estilo de juego.",
      completed: Boolean(profile.bio?.trim()),
    },
    {
      title: "Trayectoria",
      description:
        "Agrega al menos una experiencia deportiva.",
      completed: profile.career.length > 0,
    },
  ];

  return (
    <div className="space-y-5">
      <section className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-lime-400">
            Mi perfil
          </p>

          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Tu identidad deportiva
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400 sm:text-base">
            Mantén actualizada tu información para que clubes y visores
            conozcan mejor tu perfil dentro y fuera de la cancha.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/jugador/perfil/vista-previa"
            className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-white/10"
          >
            Vista previa
          </Link>

          <Link
            href="/jugador/perfil/editar"
            className="rounded-xl bg-lime-400 px-5 py-3 text-center text-sm font-black text-black transition hover:bg-lime-300"
          >
            Editar perfil
          </Link>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#101411]">
          <div className="relative min-h-44 border-b border-white/10 bg-[#111713]">
            <div className="absolute inset-0 bg-linear-to-r from-lime-400/5 via-transparent to-lime-400/10" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-[#101411] to-transparent" />

            <div className="relative flex min-h-44 items-end p-6 sm:p-8">
              <div className="flex w-full flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-end gap-5">
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border-4 border-[#101411] bg-lime-400 text-2xl font-black text-black shadow-xl">
                    {initials}
                  </div>

                  <div className="pb-1">
                    <h2 className="text-2xl font-black text-white sm:text-3xl">
                      {fullName}
                    </h2>

                    <p className="mt-1 font-bold text-lime-400">
                      {positionSummary}
                    </p>

                    <p className="mt-2 text-sm text-zinc-400">
                      {age} años
                      {location ? ` · ${location}` : ""}
                    </p>
                  </div>
                </div>

                <div className="pb-1">
                  <span
                    className={`inline-flex rounded-full border px-4 py-2 text-xs font-black ${
                      profile.available
                        ? "border-lime-400/20 bg-lime-400/10 text-lime-400"
                        : "border-white/10 bg-white/5 text-zinc-400"
                    }`}
                  >
                    {profile.available
                      ? "● Disponible"
                      : "○ No disponible"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <ProfileStat
                label="Estatura"
                value={height}
              />

              <ProfileStat
                label="Pierna hábil"
                value={dominantFoot}
              />

              <ProfileStat
                label="Categoría"
                value={category}
              />

              <ProfileStat
                label="Equipo actual"
                value={currentClub}
              />
            </div>

            <div className="my-8 h-px bg-white/10" />

            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-black text-white">
                  Sobre mí
                </h3>

                <Link
                  href="/jugador/perfil/editar"
                  className="text-xs font-bold text-lime-400 transition hover:text-lime-300"
                >
                  Editar
                </Link>
              </div>

              <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-400">
                {bio}
              </p>
            </div>
          </div>
        </div>

        <aside className="rounded-3xl border border-white/10 bg-[#101411] p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-black text-white">
                Perfil completado
              </p>

              <p className="mt-2 text-4xl font-black text-lime-400">
                {profileCompletion}%
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/10 text-xs font-black text-lime-400">
              {profileCompletion}
            </div>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-lime-400"
              style={{
                width: `${profileCompletion}%`,
              }}
            />
          </div>

          <p className="mt-4 text-sm leading-6 text-zinc-500">
            Completar tu perfil ayuda a que los visores tengan más
            información para evaluarte.
          </p>

          <div className="mt-6 divide-y divide-white/10">
            {profileTasks.map((task) => (
              <div
                key={task.title}
                className="flex items-start gap-3 py-4 first:pt-0 last:pb-0"
              >
                <div
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-black ${
                    task.completed
                      ? "bg-lime-400 text-black"
                      : "border border-white/10 bg-white/5 text-zinc-600"
                  }`}
                >
                  {task.completed ? "✓" : "○"}
                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    {task.title}
                  </p>

                  <p className="mt-1 text-xs leading-5 text-zinc-500">
                    {task.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="grid gap-5 xl:grid-cols-2">
        <ProfileSection
          title="Datos personales"
          description="Información general asociada a tu perfil."
          editHref="/jugador/perfil/editar"
        >
          <InfoRow
            label="Nombre completo"
            value={fullName}
            visibility="Público"
          />

          <InfoRow
            label="Fecha de nacimiento"
            value={birthDate}
            visibility="Privado"
          />

          <InfoRow
            label="Edad"
            value={`${age} años`}
            visibility="Público"
          />

          <InfoRow
            label="Estado"
            value={profile.state ?? "No registrado"}
            visibility="Público"
          />

          <InfoRow
            label="Municipio"
            value={profile.municipality ?? "No registrado"}
            visibility="Configurable"
          />

          <InfoRow
            label="Correo electrónico"
            value={user.email}
            visibility="Privado"
          />
        </ProfileSection>

        <ProfileSection
          title="Datos deportivos"
          description="La información que utilizan los visores para encontrarte."
          editHref="/jugador/perfil/editar"
        >
          <InfoRow
            label="Posición principal"
            value={primaryPosition}
            visibility="Público"
          />

          <InfoRow
            label="Pierna hábil"
            value={dominantFoot}
            visibility="Público"
          />

          <InfoRow
            label="Estatura"
            value={height}
            visibility="Público"
          />

          <InfoRow
            label="Categoría"
            value={category}
            visibility="Público"
          />

          <InfoRow
            label="Equipo actual"
            value={currentClub}
            visibility="Público"
          />

          <div className="py-4">
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-600">
              Posiciones secundarias
            </p>

            {secondaryPositions.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {secondaryPositions.map((position) => (
                  <span
                    key={position}
                    className="rounded-lg border border-lime-400/15 bg-lime-400/5 px-3 py-2 text-xs font-semibold text-lime-400"
                  >
                    {position}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-zinc-500">
                No has agregado posiciones secundarias.
              </p>
            )}
          </div>
        </ProfileSection>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_420px]">
        <div className="rounded-3xl border border-white/10 bg-[#101411] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-white">
                Trayectoria deportiva
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                Equipos, academias y experiencia deportiva.
              </p>
            </div>

            <Link
              href="/jugador/perfil/editar"
              className="shrink-0 text-xs font-black text-lime-400 transition hover:text-lime-300"
            >
              + Administrar
            </Link>
          </div>

          {profile.career.length === 0 ? (
            <div className="mt-7 rounded-2xl border border-dashed border-white/10 bg-white/2 p-6 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-lime-400/20 bg-lime-400/5 text-xs font-black text-lime-400">
                FC
              </div>

              <p className="mt-4 font-bold text-white">
                Aún no has agregado trayectoria
              </p>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
                Agrega equipos, academias o experiencia competitiva para completar tu perfil.
              </p>

              <Link
                href="/jugador/perfil/editar"
                className="mt-5 inline-flex rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:border-lime-400/20 hover:text-lime-400"
              >
                Agregar trayectoria
              </Link>
            </div>
          ) : (
            <div className="mt-7 space-y-3">
              {profile.career.map((career) => (
                <CareerItem
                  key={career.id}
                  team={career.teamName}
                  years={
                    career.current
                      ? `${career.startYear} — Actual`
                      : `${career.startYear} — ${career.endYear ?? "Sin fecha"}`
                  }
                  category={
                    career.category ??
                    "Sin categoría"
                  }
                  description={[
                    career.position
                      ? POSITION_LABELS[career.position] ??
                        career.position
                      : null,
                    career.description,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                />
              ))}
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#101411] p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-white">
                Videos
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                Tus jugadas y videos deportivos.
              </p>
            </div>

            <Link
              href="/jugador/videos"
              className="text-xs font-black text-lime-400 transition hover:text-lime-300"
            >
              Ver videos
            </Link>
          </div>

          <div className="mt-6 flex min-h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#070907] p-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/10 text-lg text-lime-400">
              ▶
            </div>

            <p className="mt-4 font-black text-white">
              Tus videos aparecerán aquí
            </p>

            <p className="mt-2 text-sm leading-6 text-zinc-500">
              La sección de videos se conectará posteriormente con el almacenamiento real de archivos.
            </p>

            <Link
              href="/jugador/videos"
              className="mt-5 rounded-xl bg-lime-400 px-5 py-3 text-sm font-black text-black transition hover:bg-lime-300"
            >
              Ir a mis videos
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-[#101411] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-400">
                Oportunidades
              </p>

              <h2 className="mt-2 text-xl font-black text-white">
                Disponibilidad
              </h2>
            </div>

            <span
              className={`rounded-full border px-4 py-2 text-xs font-black ${
                profile.available
                  ? "border-lime-400/20 bg-lime-400/10 text-lime-400"
                  : "border-white/10 bg-white/5 text-zinc-400"
              }`}
            >
              {profile.available
                ? "● Disponible"
                : "○ No disponible"}
            </span>
          </div>

          <p className="mt-5 text-sm leading-6 text-zinc-400">
            {profile.available
              ? "Los visores podrán saber que actualmente estás abierto a recibir oportunidades deportivas."
              : "Tu perfil indica actualmente que no estás disponible para recibir nuevas oportunidades deportivas."}
          </p>

          <Link
            href="/jugador/perfil/editar"
            className="mt-6 inline-flex rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
          >
            Cambiar disponibilidad
          </Link>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#101411] p-6 sm:p-8">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-400">
            Privacidad
          </p>

          <h2 className="mt-2 text-xl font-black text-white">
            Visibilidad del perfil
          </h2>

          <div className="mt-5 space-y-3">
            <PrivacyStatus
              label="Perfil visible"
              enabled={profile.discoverable}
            />

            <PrivacyStatus
              label="Mostrar municipio"
              enabled={profile.showMunicipality}
            />

            <PrivacyStatus
              label="Solo visores verificados"
              enabled={profile.verifiedScoutsOnly}
            />
          </div>

          <p className="mt-5 text-sm leading-6 text-zinc-400">
            Tu correo y fecha exacta de nacimiento permanecen como información privada dentro de tu perfil público.
          </p>

          <Link
            href="/jugador/configuracion"
            className="mt-6 inline-flex rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
          >
            Administrar privacidad
          </Link>
        </div>
      </section>
    </div>
  );
}

function calculateAge(birthDate: Date) {
  const today = new Date();

  let age =
    today.getUTCFullYear() -
    birthDate.getUTCFullYear();

  const currentMonth =
    today.getUTCMonth();

  const birthMonth =
    birthDate.getUTCMonth();

  const currentDay =
    today.getUTCDate();

  const birthDay =
    birthDate.getUTCDate();

  if (
    currentMonth < birthMonth ||
    (currentMonth === birthMonth &&
      currentDay < birthDay)
  ) {
    age--;
  }

  return age;
}

function formatBirthDate(birthDate: Date) {
  return new Intl.DateTimeFormat(
    "es-MX",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }
  ).format(birthDate);
}

function ProfileStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/4 p-4">
      <p className="text-xs text-zinc-600">
        {label}
      </p>

      <p className="mt-1 font-black text-white">
        {value}
      </p>
    </div>
  );
}

function ProfileSection({
  title,
  description,
  editHref,
  children,
}: {
  title: string;
  description: string;
  editHref: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#101411] p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white">
            {title}
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            {description}
          </p>
        </div>

        <Link
          href={editHref}
          className="shrink-0 text-xs font-black text-lime-400 transition hover:text-lime-300"
        >
          Editar
        </Link>
      </div>

      <div className="mt-6 divide-y divide-white/10">
        {children}
      </div>
    </div>
  );
}

function InfoRow({
  label,
  value,
  visibility,
}: {
  label: string;
  value: string;
  visibility:
    | "Público"
    | "Privado"
    | "Configurable";
}) {
  const visibilityClass =
    visibility === "Público"
      ? "text-lime-400"
      : visibility === "Privado"
        ? "text-zinc-600"
        : "text-amber-400";

  return (
    <div className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-zinc-600">
          {label}
        </p>

        <p className="mt-1 text-sm font-semibold text-zinc-200">
          {value}
        </p>
      </div>

      <span
        className={`text-[10px] font-black uppercase tracking-wider ${visibilityClass}`}
      >
        {visibility}
      </span>
    </div>
  );
}

function CareerItem({
  years,
  team,
  category,
  description,
}: {
  years: string;
  team: string;
  category: string;
  description: string;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/3 p-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-lime-400/20 bg-lime-400/5 text-xs font-black text-lime-400">
        FC
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="font-black text-white">
            {team}
          </h3>

          <span className="text-xs text-zinc-600">
            {years}
          </span>
        </div>

        <p className="mt-1 text-sm font-semibold text-lime-400">
          {category}
        </p>

        {description && (
          <p className="mt-2 text-sm text-zinc-500">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

function PrivacyStatus({
  label,
  enabled,
}: {
  label: string;
  enabled: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/3 px-4 py-3">
      <span className="text-sm font-semibold text-zinc-300">
        {label}
      </span>

      <span
        className={`text-xs font-black ${
          enabled
            ? "text-lime-400"
            : "text-zinc-600"
        }`}
      >
        {enabled ? "Activado" : "Desactivado"}
      </span>
    </div>
  );
}
