import Image from "next/image";
import Link from "next/link";

const positions = [
  "Delantero centro",
  "Extremo izquierdo",
  "Extremo derecho",
];

const trajectory = [
  {
    years: "2025 — 2026",
    team: "Academia Vallarta",
    category: "Sub-20",
    description: "Liga regional · Delantero centro",
  },
  {
    years: "2023 — 2025",
    team: "Deportivo Bahía",
    category: "Sub-17",
    description: "Liga juvenil · Extremo izquierdo",
  },
];

const videos = [
  {
    title: "Gol y movimientos ofensivos",
    competition: "Liga regional",
    date: "Julio 2026",
    duration: "1:24",
    featured: true,
  },
  {
    title: "Asistencias y creación de espacios",
    competition: "Torneo de verano",
    date: "Junio 2026",
    duration: "0:58",
    featured: false,
  },
  {
    title: "Movimientos sin balón",
    competition: "Entrenamiento",
    date: "Mayo 2026",
    duration: "1:06",
    featured: false,
  },
];

export default function PlayerProfilePreviewPage() {
  return (
    <div className="space-y-5">
      {/* BARRA DE VISTA PREVIA */}
      <section className="flex flex-col gap-4 rounded-2xl border border-lime-400/20 bg-lime-400/5 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-400">
            Vista previa
          </p>

          <p className="mt-1 text-sm font-bold text-white">
            Así verán tu perfil los visores y clubes autorizados.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Link
            href="/jugador/perfil"
            className="rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-center text-sm font-bold text-white transition hover:bg-white/10"
          >
            ← Volver
          </Link>

          <Link
            href="/jugador/perfil/editar"
            className="rounded-xl bg-lime-400 px-5 py-2.5 text-center text-sm font-black text-black transition hover:bg-lime-300"
          >
            Editar perfil
          </Link>
        </div>
      </section>

      {/* PERFIL PRINCIPAL */}
      <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#101411]">
        <div className="relative min-h-72 overflow-hidden">
          <Image
            src="/images/hero-futbol.png"
            alt=""
            fill
            priority
            className="object-cover opacity-45"
          />

          <div className="absolute inset-0 bg-linear-to-r from-[#080b0a] via-[#080b0a]/85 to-black/20" />

          <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#101411] to-transparent" />

          <div className="relative flex min-h-72 items-end p-6 sm:p-8 lg:p-10">
            <div className="flex w-full flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl border-4 border-[#101411] bg-lime-400 text-3xl font-black text-black shadow-2xl">
                  JP
                </div>

                <div className="pb-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-3xl font-black text-white sm:text-4xl">
                      Juan Pérez
                    </h1>

                    <span className="rounded-full border border-lime-400/20 bg-lime-400/10 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-lime-400">
                      Disponible
                    </span>
                  </div>

                  <p className="mt-2 font-bold text-lime-400">
                    Delantero centro · Extremo izquierdo
                  </p>

                  <p className="mt-2 text-sm text-zinc-400">
                    18 años · Puerto Vallarta, Jalisco
                  </p>
                </div>
              </div>

              {/* ESTOS BOTONES REPRESENTAN LO QUE VERÍA UN VISOR */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  disabled
                  className="cursor-not-allowed rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-zinc-400"
                >
                  ☆ Guardar perfil
                </button>

                <button
                  type="button"
                  disabled
                  className="cursor-not-allowed rounded-xl bg-lime-400 px-6 py-3 text-sm font-black text-black opacity-80"
                >
                  Contactar jugador
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* DATOS PRINCIPALES */}
        <div className="grid gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 xl:grid-cols-5">
          <PublicStat label="Edad" value="18 años" />
          <PublicStat label="Estatura" value="1.82 m" />
          <PublicStat label="Peso" value="76 kg" />
          <PublicStat label="Pierna hábil" value="Derecha" />
          <PublicStat label="Categoría" value="Sub-20" />
        </div>
      </section>

      {/* INFORMACIÓN */}
      <section className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          {/* SOBRE MÍ */}
          <ProfileCard title="Sobre el jugador">
            <p className="text-sm leading-7 text-zinc-400">
              Delantero con movilidad ofensiva, buen juego entre líneas y
              capacidad para atacar espacios. Busco continuar desarrollando mi
              carrera y participar en nuevas oportunidades deportivas.
            </p>
          </ProfileCard>

          {/* POSICIONES */}
          <ProfileCard title="Perfil deportivo">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-zinc-600">
                Posiciones
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {positions.map((position, index) => (
                  <span
                    key={position}
                    className={
                      index === 0
                        ? "rounded-xl border border-lime-400/20 bg-lime-400/10 px-4 py-2 text-xs font-black text-lime-400"
                        : "rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-zinc-300"
                    }
                  >
                    {index === 0 && "Principal · "}
                    {position}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <InfoBox label="Equipo actual" value="Sin equipo" />
              <InfoBox label="Estado" value="Jalisco" />
              <InfoBox label="Municipio" value="Puerto Vallarta" />
              <InfoBox label="Disponibilidad" value="Disponible" highlight />
            </div>
          </ProfileCard>

          {/* TRAYECTORIA */}
          <ProfileCard title="Trayectoria deportiva">
            <div className="relative">
              <div className="absolute bottom-3 left-5 top-3 w-px bg-white/10" />

              <div className="space-y-5">
                {trajectory.map((item) => (
                  <div
                    key={`${item.team}-${item.years}`}
                    className="relative flex gap-5"
                  >
                    <div className="relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-lime-400/20 bg-[#101411] text-[10px] font-black text-lime-400">
                      FC
                    </div>

                    <div className="flex-1 rounded-2xl border border-white/10 bg-[#080b0a] p-5">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="font-black text-white">
                            {item.team}
                          </h3>

                          <p className="mt-1 text-sm font-bold text-lime-400">
                            {item.category}
                          </p>
                        </div>

                        <span className="text-xs text-zinc-600">
                          {item.years}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-zinc-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ProfileCard>
        </div>

        {/* COLUMNA DERECHA */}
        <aside className="space-y-5">
          <div className="rounded-3xl border border-lime-400/15 bg-lime-400/5 p-6">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-400">
              Disponibilidad
            </p>

            <h2 className="mt-3 text-xl font-black text-white">
              Abierto a oportunidades
            </h2>

            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Este jugador ha indicado que actualmente está disponible para
              participar en nuevos procesos deportivos.
            </p>

            <div className="mt-5 rounded-xl border border-lime-400/15 bg-[#080b0a] p-4">
              <p className="text-xs font-bold text-lime-400">
                ● Disponible actualmente
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#101411] p-6">
            <h2 className="font-black text-white">
              Información del perfil
            </h2>

            <div className="mt-5 divide-y divide-white/10">
              <SideInfo label="Perfil creado" value="Marzo 2026" />
              <SideInfo label="Videos publicados" value="12" />
              <SideInfo label="Última actualización" value="Agosto 2026" />
              <SideInfo label="Ubicación" value="Jalisco, México" />
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#101411] p-6">
            <p className="text-xs font-black uppercase tracking-wider text-zinc-600">
              Seguridad
            </p>

            <p className="mt-3 text-sm leading-6 text-zinc-500">
              La información privada de contacto del jugador no se muestra
              directamente en este perfil.
            </p>
          </div>
        </aside>
      </section>

      {/* VIDEOS */}
      <section className="rounded-3xl border border-white/10 bg-[#101411] p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-black text-white">
              Videos destacados
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Jugadas y contenido deportivo publicado por el jugador.
            </p>
          </div>

          <span className="text-xs font-black text-lime-400">
            12 videos publicados
          </span>
        </div>

        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {videos.map((video) => (
            <VideoCard
              key={video.title}
              {...video}
            />
          ))}
        </div>
      </section>

      {/* AVISO VISTA PREVIA */}
      <section className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-6 text-center">
        <p className="font-black text-white">
          Estás viendo tu propio perfil
        </p>

        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-zinc-500">
          Los botones de contacto y guardado están desactivados porque esta es
          una vista previa. Cuando un visor autorizado visite tu perfil podrá
          utilizar las acciones correspondientes.
        </p>

        <Link
          href="/jugador/perfil/editar"
          className="mt-5 inline-flex rounded-xl border border-lime-400/30 px-5 py-3 text-sm font-black text-lime-400 transition hover:bg-lime-400 hover:text-black"
        >
          Editar mi perfil
        </Link>
      </section>
    </div>
  );
}

function PublicStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="bg-[#101411] p-5 text-center">
      <p className="text-xs font-bold uppercase tracking-wider text-zinc-600">
        {label}
      </p>

      <p className="mt-2 font-black text-white">
        {value}
      </p>
    </div>
  );
}

function ProfileCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#101411] p-6 sm:p-8">
      <h2 className="text-xl font-black text-white">
        {title}
      </h2>

      <div className="mt-6">
        {children}
      </div>
    </div>
  );
}

function InfoBox({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#080b0a] p-4">
      <p className="text-xs font-black uppercase tracking-wider text-zinc-600">
        {label}
      </p>

      <p
        className={`mt-2 text-sm font-black ${
          highlight ? "text-lime-400" : "text-white"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function SideInfo({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <p className="text-[10px] font-black uppercase tracking-wider text-zinc-600">
        {label}
      </p>

      <p className="mt-1 text-sm font-bold text-zinc-300">
        {value}
      </p>
    </div>
  );
}

function VideoCard({
  title,
  competition,
  date,
  duration,
  featured,
}: {
  title: string;
  competition: string;
  date: string;
  duration: string;
  featured: boolean;
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#080b0a] transition hover:border-white/20">
      <div className="relative h-52 overflow-hidden">
        <Image
          src="/images/hero-futbol.png"
          alt=""
          fill
          className="object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-black/40" />

        {featured && (
          <span className="absolute left-4 top-4 rounded-lg bg-lime-400 px-3 py-1.5 text-[10px] font-black uppercase text-black">
            Destacado
          </span>
        )}

        <button
          type="button"
          disabled
          aria-label="Reproducir video"
          className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-not-allowed items-center justify-center rounded-full bg-lime-400 font-black text-black"
        >
          ▶
        </button>

        <span className="absolute bottom-3 right-3 rounded-md bg-black/80 px-2 py-1 text-xs font-bold text-white">
          {duration}
        </span>
      </div>

      <div className="p-5">
        <p className="text-xs font-black uppercase tracking-wider text-lime-400">
          {competition}
        </p>

        <h3 className="mt-2 font-black text-white">
          {title}
        </h3>

        <p className="mt-2 text-xs text-zinc-600">
          {date}
        </p>
      </div>
    </article>
  );
}