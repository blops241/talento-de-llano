"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type FeedTab = "foryou" | "tryouts" | "videos";

const tryouts = [
  {
    club: "Academia Llaneros",
    position: "Volante mixto",
    location: "Puerto Vallarta, Jalisco",
    category: "Sub-20",
    date: "28 Ago",
  },
  {
    club: "Club Real Meta",
    position: "Delantero centro",
    location: "Guadalajara, Jalisco",
    category: "Sub-20",
    date: "31 Ago",
  },
  {
    club: "Escuela Futuro Llano",
    position: "Extremo izquierdo",
    location: "Tepic, Nayarit",
    category: "Sub-20",
    date: "07 Sep",
  },
];

const videos = [
  {
    player: "Santiago Ramírez",
    title: "Mejores jugadas · Torneo regional",
    position: "Delantero centro",
    age: "18 años",
    views: "1.2K",
    duration: "1:24",
  },
  {
    player: "Daniel Flores",
    title: "Goles y asistencias · Temporada 2026",
    position: "Extremo derecho",
    age: "19 años",
    views: "892",
    duration: "0:59",
  },
  {
    player: "Miguel Álvarez",
    title: "Highlights · Copa Regional",
    position: "Mediocentro",
    age: "18 años",
    views: "756",
    duration: "1:07",
  },
];

const activity = [
  {
    icon: "▶",
    title: "Tu video fue visto",
    description: "Academia Llaneros",
    time: "Hace 2 horas",
  },
  {
    icon: "⚽",
    title: "Nueva visoría disponible",
    description: "Sub-20 · Jalisco",
    time: "Hace 1 día",
  },
  {
    icon: "★",
    title: "Guardaron tu perfil",
    description: "Club Deportivo Vallarta",
    time: "Hace 2 días",
  },
  {
    icon: "💬",
    title: "Nuevo mensaje",
    description: "Visor de Club Real Meta",
    time: "Hace 3 días",
  },
];

const tasks = [
  {
    title: "Agregar foto de perfil",
    description: "Mejora tu presentación",
  },
  {
    title: "Subir video destacado",
    description: "Aumenta tu visibilidad",
  },
  {
    title: "Completar trayectoria",
    description: "Cuéntanos tu historia deportiva",
  },
];

export default function PlayerHomePage() {
  const [activeTab, setActiveTab] =
    useState<FeedTab>("foryou");

  const [firstName, setFirstName] =
    useState("Jugador");

  useEffect(() => {
    async function loadUser() {
      try {
        const response = await fetch(
          "/api/auth/me",
          {
            cache: "no-store",
          }
        );

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        const name =
          data.user?.playerProfile?.firstName;

        if (name) {
          setFirstName(name);
        }
      } catch (error) {
        console.error(
          "Error cargando los datos del jugador:",
          error
        );
      }
    }

    loadUser();
  }, []);

  return (
    <div className="space-y-5">
      {/* =========================
          HERO
      ========================== */}
      <section className="grid gap-5 xl:grid-cols-[1fr_380px]">
        <div className="relative min-h-64 overflow-hidden rounded-3xl border border-white/10 bg-[#101411]">
          <Image
            src="/images/hero-futbol.png"
            alt=""
            fill
            priority
            className="object-cover opacity-45"
          />

          <div className="absolute inset-0 bg-linear-to-r from-[#101411] via-[#101411]/90 to-[#101411]/20" />

          <div className="absolute right-0 top-0 h-full w-1/3 bg-linear-to-l from-lime-400/10 to-transparent" />

          <div className="relative flex min-h-64 items-center p-7 sm:p-10">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/10 text-xl">
                👋
              </div>

              <h1 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-4xl">
                Buenos días, {firstName}
              </h1>

              <p className="mt-2 max-w-lg leading-7 text-zinc-400">
                Sigue avanzando y muestra tu talento. Cada
                oportunidad puede ser el siguiente paso en tu
                carrera.
              </p>

              <Link
                href="/jugador/perfil"
                className="mt-6 inline-flex rounded-xl bg-lime-400 px-6 py-3 font-black text-black transition hover:bg-lime-300"
              >
                Completar perfil →
              </Link>
            </div>
          </div>
        </div>

        {/* PERFIL COMPLETADO */}
        <div className="rounded-3xl border border-white/10 bg-[#101411] p-6 sm:p-7">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-lg font-black text-white">
                Perfil completado
              </p>

              <p className="mt-3 text-4xl font-black text-lime-400">
                65%
              </p>
            </div>

            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/10 text-2xl text-lime-400">
              ✓
            </div>
          </div>

          <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[65%] rounded-full bg-lime-400" />
          </div>

          <p className="mt-5 text-sm leading-6 text-zinc-400">
            Completa tu perfil para aumentar tu visibilidad
            frente a clubes y visores.
          </p>

          <Link
            href="/jugador/perfil"
            className="mt-4 inline-flex text-sm font-black text-lime-400 transition hover:text-lime-300"
          >
            Completar perfil →
          </Link>
        </div>
      </section>

      {/* =========================
          ESTADÍSTICAS
      ========================== */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon="▶"
          title="Videos"
          value="12"
          text="Ver mis videos"
          href="/jugador/videos"
        />

        <StatCard
          icon="⚽"
          title="Visorías"
          value="3"
          text="Ver mis visorías"
          href="/jugador/visorias"
        />

        <StatCard
          icon="◉"
          title="Visitas al perfil"
          value="48"
          text="Ver mi perfil"
          href="/jugador/perfil"
        />

        <StatCard
          icon="💬"
          title="Mensajes"
          value="5"
          text="Ir a mensajes"
          href="/jugador/mensajes"
        />
      </section>

      {/* =========================
          CONTENIDO
      ========================== */}
      <section className="grid gap-5 2xl:grid-cols-[1fr_340px]">
        {/* FEED */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#101411]">
          <div className="border-b border-white/10 px-6 pt-6">
            <h2 className="text-xl font-black text-white">
              Inicio
            </h2>

            <div className="mt-5 flex gap-7">
              <TabButton
                active={activeTab === "foryou"}
                onClick={() =>
                  setActiveTab("foryou")
                }
              >
                Para ti
              </TabButton>

              <TabButton
                active={activeTab === "tryouts"}
                onClick={() =>
                  setActiveTab("tryouts")
                }
              >
                Visorías
              </TabButton>

              <TabButton
                active={activeTab === "videos"}
                onClick={() =>
                  setActiveTab("videos")
                }
              >
                Videos
              </TabButton>
            </div>
          </div>

          <div className="p-6">
            {/* PARA TI */}
            {activeTab === "foryou" && (
              <div className="space-y-8">
                <div>
                  <SectionTitle
                    title="Oportunidades recomendadas"
                    action="Ver todas"
                    href="/jugador/visorias"
                  />

                  <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {tryouts.map((tryout) => (
                      <TryoutCard
                        key={`${tryout.club}-${tryout.position}`}
                        {...tryout}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <SectionTitle
                    title="Videos destacados de otros jugadores"
                    action="Ver todos"
                    href="/jugador/videos"
                  />

                  <div className="mt-4 space-y-3">
                    {videos.map((video) => (
                      <VideoRow
                        key={video.title}
                        {...video}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* VISORÍAS */}
            {activeTab === "tryouts" && (
              <div>
                <SectionTitle
                  title="Visorías para ti"
                  action="Explorar visorías"
                  href="/jugador/visorias"
                />

                <p className="mt-2 text-sm text-zinc-500">
                  Recomendadas según tu edad, posición y
                  ubicación.
                </p>

                <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {tryouts.map((tryout) => (
                    <TryoutCard
                      key={`${tryout.club}-${tryout.position}`}
                      {...tryout}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* VIDEOS */}
            {activeTab === "videos" && (
              <div>
                <SectionTitle
                  title="Videos destacados"
                  action="Explorar videos"
                  href="/jugador/videos"
                />

                <p className="mt-2 text-sm text-zinc-500">
                  Descubre jugadas y talento dentro de la
                  comunidad.
                </p>

                <div className="mt-6 space-y-3">
                  {videos.map((video) => (
                    <VideoRow
                      key={video.title}
                      {...video}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* COLUMNA DERECHA */}
        <aside className="space-y-5">
          {/* ACTIVIDAD */}
          <div className="rounded-3xl border border-white/10 bg-[#101411] p-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-black text-white">
                Actividad reciente
              </h2>

              <button
                type="button"
                className="text-xs font-bold text-lime-400 transition hover:text-lime-300"
              >
                Ver todo
              </button>
            </div>

            <div className="mt-5 divide-y divide-white/10">
              {activity.map((item) => (
                <div
                  key={`${item.title}-${item.time}`}
                  className="flex gap-3 py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/5 text-xs text-lime-400">
                    {item.icon}
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white">
                      {item.title}
                    </p>

                    <p className="mt-1 truncate text-xs text-zinc-400">
                      {item.description}
                    </p>

                    <p className="mt-1 text-xs text-zinc-600">
                      {item.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TAREAS */}
          <div className="rounded-3xl border border-white/10 bg-[#101411] p-6">
            <h2 className="text-lg font-black text-white">
              Tareas pendientes
            </h2>

            <div className="mt-5 divide-y divide-white/10">
              {tasks.map((task) => (
                <button
                  type="button"
                  key={task.title}
                  className="group flex w-full items-center gap-3 py-4 text-left first:pt-0 last:pb-0"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/5 text-sm text-lime-400">
                    ○
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-white">
                      {task.title}
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                      {task.description}
                    </p>
                  </div>

                  <span className="text-zinc-600 transition group-hover:translate-x-1 group-hover:text-lime-400">
                    →
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-6">
              <div className="flex justify-between text-xs text-zinc-500">
                <span>1 de 3 completadas</span>
                <span>33%</span>
              </div>

              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-1/3 rounded-full bg-lime-400" />
              </div>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}

/* =========================================================
   STAT CARD
========================================================= */

function StatCard({
  icon,
  title,
  value,
  text,
  href,
}: {
  icon: string;
  title: string;
  value: string;
  text: string;
  href: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101411] p-5 transition hover:border-white/15">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-lime-400/30 bg-lime-400/5 text-sm font-black text-lime-400">
          {icon}
        </div>

        <div>
          <p className="text-sm font-semibold text-zinc-300">
            {title}
          </p>

          <p className="mt-1 text-2xl font-black text-white">
            {value}
          </p>
        </div>
      </div>

      <Link
        href={href}
        className="mt-4 inline-flex text-sm text-zinc-500 transition hover:text-lime-400"
      >
        {text} →
      </Link>
    </div>
  );
}

/* =========================================================
   TAB
========================================================= */

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative pb-4 text-sm font-bold transition ${
        active
          ? "text-lime-400"
          : "text-zinc-500 hover:text-white"
      }`}
    >
      {children}

      {active && (
        <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-lime-400" />
      )}
    </button>
  );
}

/* =========================================================
   SECTION TITLE
========================================================= */

function SectionTitle({
  title,
  action,
  href,
}: {
  title: string;
  action: string;
  href: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h3 className="font-black text-white">
        {title}
      </h3>

      <Link
        href={href}
        className="shrink-0 text-xs font-bold text-lime-400 transition hover:text-lime-300"
      >
        {action} →
      </Link>
    </div>
  );
}

/* =========================================================
   TRYOUT CARD
========================================================= */

function TryoutCard({
  club,
  position,
  location,
  category,
  date,
}: {
  club: string;
  position: string;
  location: string;
  category: string;
  date: string;
}) {
  return (
    <article className="flex flex-col rounded-2xl border border-white/10 bg-[#0b0f0c] p-5 transition hover:border-lime-400/20">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-lime-400/20 bg-lime-400/10 font-black text-lime-400">
          FC
        </div>

        <span className="rounded-lg border border-lime-400/20 bg-lime-400/5 px-2 py-1 text-[10px] font-black uppercase tracking-wider text-lime-400">
          Abierta
        </span>
      </div>

      <p className="mt-5 text-xs font-bold uppercase tracking-wider text-zinc-600">
        {date}
      </p>

      <h4 className="mt-2 font-black text-white">
        {club}
      </h4>

      <div className="mt-4 space-y-3 text-sm">
        <div>
          <p className="text-xs text-zinc-600">
            Posición
          </p>

          <p className="mt-1 font-semibold text-zinc-300">
            {position}
          </p>
        </div>

        <div>
          <p className="text-xs text-zinc-600">
            Ubicación
          </p>

          <p className="mt-1 text-zinc-400">
            {location}
          </p>
        </div>

        <div>
          <p className="text-xs text-zinc-600">
            Categoría
          </p>

          <p className="mt-1 text-zinc-400">
            {category}
          </p>
        </div>
      </div>

      <div className="mt-auto pt-5">
        <Link
          href="/jugador/visorias"
          className="block w-full rounded-xl border border-lime-400/30 px-4 py-2.5 text-center text-sm font-black text-lime-400 transition hover:bg-lime-400 hover:text-black"
        >
          Ver detalles
        </Link>
      </div>
    </article>
  );
}

/* =========================================================
   VIDEO ROW
========================================================= */

function VideoRow({
  player,
  title,
  position,
  age,
  views,
  duration,
}: {
  player: string;
  title: string;
  position: string;
  age: string;
  views: string;
  duration: string;
}) {
  return (
    <article className="group flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0b0f0c] p-4 transition hover:border-white/20 sm:flex-row sm:items-center">
      <div className="relative flex h-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#070907] sm:w-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(183,255,42,0.09),transparent_50%)]" />

        <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-lime-400 text-sm font-black text-black transition group-hover:scale-105">
          ▶
        </div>

        <span className="absolute bottom-2 right-2 rounded-md bg-black/80 px-2 py-1 text-[10px] font-bold text-white">
          {duration}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold uppercase tracking-wider text-lime-400">
          {position} · {age}
        </p>

        <h4 className="mt-2 font-black text-white">
          {title}
        </h4>

        <p className="mt-1 text-sm text-zinc-500">
          {player}
        </p>

        <p className="mt-3 text-xs text-zinc-600">
          ▶ {views} visualizaciones
        </p>
      </div>

      <div className="flex gap-2 sm:flex-col">
        <button
          type="button"
          className="rounded-xl border border-white/10 px-4 py-2 text-xs font-bold text-zinc-300 transition hover:border-lime-400/30 hover:text-lime-400"
        >
          Ver perfil
        </button>

        <button
          type="button"
          className="rounded-xl border border-white/10 px-4 py-2 text-xs font-bold text-zinc-400 transition hover:text-white"
        >
          Guardar
        </button>
      </div>
    </article>
  );
}