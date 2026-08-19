import Link from "next/link";

const profileTasks = [
  {
    title: "Foto de perfil",
    description: "Agrega una fotografía clara.",
    completed: false,
  },
  {
    title: "Datos deportivos",
    description: "Información principal completada.",
    completed: true,
  },
  {
    title: "Trayectoria",
    description: "Agrega equipos y experiencia.",
    completed: false,
  },
  {
    title: "Video destacado",
    description: "Selecciona tu mejor jugada.",
    completed: false,
  },
];

const secondaryPositions = [
  "Extremo izquierdo",
  "Extremo derecho",
];

export default function PlayerProfilePage() {
  return (
    <div className="space-y-5">
      {/* =====================================================
          ENCABEZADO
      ====================================================== */}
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

      {/* =====================================================
          PERFIL PRINCIPAL
      ====================================================== */}
      <section className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#101411]">
          {/* CABECERA PERFIL */}
          <div className="relative min-h-44 border-b border-white/10 bg-[#111713]">
            <div className="absolute inset-0 bg-linear-to-r from-lime-400/5 via-transparent to-lime-400/10" />

            <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-[#101411] to-transparent" />

            <div className="relative flex min-h-44 items-end p-6 sm:p-8">
              <div className="flex w-full flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-end gap-5">
                  {/* Avatar */}
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border-4 border-[#101411] bg-lime-400 text-2xl font-black text-black shadow-xl">
                    JP
                  </div>

                  <div className="pb-1">
                    <h2 className="text-2xl font-black text-white sm:text-3xl">
                      Juan Pérez
                    </h2>

                    <p className="mt-1 font-bold text-lime-400">
                      Delantero centro · Extremo izquierdo
                    </p>

                    <p className="mt-2 text-sm text-zinc-400">
                      18 años · Jalisco, México
                    </p>
                  </div>
                </div>

                <div className="pb-1">
                  <span className="inline-flex rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-xs font-black text-lime-400">
                    ● Disponible
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* INFORMACIÓN */}
          <div className="p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <ProfileStat label="Estatura" value="1.82 m" />
              <ProfileStat label="Pierna hábil" value="Derecha" />
              <ProfileStat label="Categoría" value="Sub-20" />
              <ProfileStat label="Equipo actual" value="Sin equipo" />
            </div>

            <div className="my-8 h-px bg-white/10" />

            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-black text-white">
                  Sobre mí
                </h3>

                <button
                  type="button"
                  className="text-xs font-bold text-lime-400 transition hover:text-lime-300"
                >
                  Editar
                </button>
              </div>

              <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-400">
                Delantero con movilidad ofensiva, buen juego entre líneas y
                capacidad para atacar espacios. Busco continuar desarrollando
                mi carrera y participar en nuevas oportunidades deportivas.
              </p>
            </div>
          </div>
        </div>

        {/* COMPLETAR PERFIL */}
        <aside className="rounded-3xl border border-white/10 bg-[#101411] p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-black text-white">
                Perfil completado
              </p>

              <p className="mt-2 text-4xl font-black text-lime-400">
                65%
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/10 font-black text-lime-400">
              65
            </div>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[65%] rounded-full bg-lime-400" />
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

      {/* =====================================================
          DATOS
      ====================================================== */}
      <section className="grid gap-5 xl:grid-cols-2">
        {/* DATOS PERSONALES */}
        <ProfileSection
          title="Datos personales"
          description="Información general asociada a tu perfil."
        >
          <InfoRow
            label="Nombre completo"
            value="Juan Pérez García"
            visibility="Público"
          />

          <InfoRow
            label="Fecha de nacimiento"
            value="12 de marzo de 2008"
            visibility="Privado"
          />

          <InfoRow
            label="Edad"
            value="18 años"
            visibility="Público"
          />

          <InfoRow
            label="Estado"
            value="Jalisco"
            visibility="Público"
          />

          <InfoRow
            label="Municipio"
            value="Puerto Vallarta"
            visibility="Configurable"
          />

          <InfoRow
            label="Correo electrónico"
            value="juan@ejemplo.com"
            visibility="Privado"
          />
        </ProfileSection>

        {/* DATOS DEPORTIVOS */}
        <ProfileSection
          title="Datos deportivos"
          description="La información que utilizan los visores para encontrarte."
        >
          <InfoRow
            label="Posición principal"
            value="Delantero centro"
            visibility="Público"
          />

          <InfoRow
            label="Pierna hábil"
            value="Derecha"
            visibility="Público"
          />

          <InfoRow
            label="Estatura"
            value="1.82 m"
            visibility="Público"
          />

          <InfoRow
            label="Categoría"
            value="Sub-20"
            visibility="Público"
          />

          <InfoRow
            label="Equipo actual"
            value="Sin equipo"
            visibility="Público"
          />

          <div className="py-4">
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-600">
              Posiciones secundarias
            </p>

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
          </div>
        </ProfileSection>
      </section>

      {/* =====================================================
          TRAYECTORIA + VIDEOS
      ====================================================== */}
      <section className="grid gap-5 xl:grid-cols-[1fr_420px]">
        {/* TRAYECTORIA */}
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

            <button
              type="button"
              className="shrink-0 text-xs font-black text-lime-400 transition hover:text-lime-300"
            >
              + Agregar
            </button>
          </div>

          <div className="mt-7 space-y-3">
            <CareerItem
              years="2025 — 2026"
              team="Academia Vallarta"
              category="Sub-20"
              description="Liga regional · Delantero centro"
            />

            <CareerItem
              years="2023 — 2025"
              team="Deportivo Bahía"
              category="Sub-17"
              description="Liga juvenil · Extremo izquierdo"
            />
          </div>

          <button
            type="button"
            className="mt-6 w-full rounded-xl border border-dashed border-white/10 bg-white/2 py-4 text-sm font-bold text-zinc-500 transition hover:border-lime-400/20 hover:text-lime-400"
          >
            + Agregar experiencia deportiva
          </button>
        </div>

        {/* VIDEOS */}
        <div className="rounded-3xl border border-white/10 bg-[#101411] p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-white">
                Videos
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                12 videos publicados
              </p>
            </div>

            <Link
              href="/jugador/videos"
              className="text-xs font-black text-lime-400 transition hover:text-lime-300"
            >
              Ver todos
            </Link>
          </div>

          <div className="relative mt-6 flex h-52 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#070907]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(183,255,42,0.08),transparent_48%)]" />

            <button
              type="button"
              aria-label="Reproducir video destacado"
              className="relative flex h-14 w-14 items-center justify-center rounded-full bg-lime-400 font-black text-black transition hover:scale-105"
            >
              ▶
            </button>

            <span className="absolute left-4 top-4 rounded-lg bg-black/70 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-lime-400">
              Destacado
            </span>

            <span className="absolute bottom-3 right-3 rounded-md bg-black/80 px-2 py-1 text-xs font-bold text-white">
              1:24
            </span>
          </div>

          <h3 className="mt-4 font-black text-white">
            Gol y movimientos ofensivos
          </h3>

          <p className="mt-1 text-sm text-zinc-500">
            Liga regional · Julio 2026
          </p>
        </div>
      </section>

      {/* =====================================================
          DISPONIBILIDAD Y PRIVACIDAD
      ====================================================== */}
      <section className="grid gap-5 xl:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-[#101411] p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-400">
                Oportunidades
              </p>

              <h2 className="mt-2 text-xl font-black text-white">
                Disponibilidad
              </h2>
            </div>

            <span className="rounded-full border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-xs font-black text-lime-400">
              ● Disponible
            </span>
          </div>

          <p className="mt-5 text-sm leading-6 text-zinc-400">
            Los visores podrán saber que actualmente estás abierto a recibir
            oportunidades deportivas.
          </p>

          <button
            type="button"
            className="mt-6 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
          >
            Cambiar disponibilidad
          </button>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#101411] p-6 sm:p-8">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-400">
            Privacidad
          </p>

          <h2 className="mt-2 text-xl font-black text-white">
            Visibilidad del perfil
          </h2>

          <p className="mt-5 text-sm leading-6 text-zinc-400">
            Tú decides qué información aparece en tu perfil deportivo. Tu
            correo, contraseña y fecha exacta de nacimiento nunca se mostrarán
            públicamente.
          </p>

          <button
            type="button"
            className="mt-6 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
          >
            Administrar privacidad
          </button>
        </div>
      </section>
    </div>
  );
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
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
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

        <button
          type="button"
          className="shrink-0 text-xs font-black text-lime-400 transition hover:text-lime-300"
        >
          Editar
        </button>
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
  visibility: "Público" | "Privado" | "Configurable";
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

        <p className="mt-2 text-sm text-zinc-500">
          {description}
        </p>
      </div>
    </div>
  );
}