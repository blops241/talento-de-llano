"use client";

import Image from "next/image";
import { useState } from "react";

type VideoStatus = "Publicado" | "Borrador" | "Procesando";
type VideoFilter = "Todos" | VideoStatus;

type VideoItem = {
  id: number;
  title: string;
  competition: string;
  date: string;
  duration: string;
  views: number;
  saves: number;
  status: VideoStatus;
  featured: boolean;
};

const initialVideos: VideoItem[] = [
  {
    id: 1,
    title: "Gol y movimientos ofensivos",
    competition: "Liga regional",
    date: "Julio 2026",
    duration: "1:24",
    views: 1248,
    saves: 31,
    status: "Publicado",
    featured: true,
  },
  {
    id: 2,
    title: "Asistencias y creación de espacios",
    competition: "Torneo de verano",
    date: "Junio 2026",
    duration: "0:58",
    views: 892,
    saves: 18,
    status: "Publicado",
    featured: false,
  },
  {
    id: 3,
    title: "Movimientos sin balón",
    competition: "Entrenamiento",
    date: "Mayo 2026",
    duration: "1:06",
    views: 527,
    saves: 9,
    status: "Publicado",
    featured: false,
  },
  {
    id: 4,
    title: "Highlights partido amistoso",
    competition: "Amistoso",
    date: "Agosto 2026",
    duration: "0:46",
    views: 0,
    saves: 0,
    status: "Borrador",
    featured: false,
  },
];

export default function PlayerVideosPage() {
  const [videos, setVideos] = useState(initialVideos);
  const [filter, setFilter] = useState<VideoFilter>("Todos");
  const [uploadOpen, setUploadOpen] = useState(false);

  const filteredVideos =
    filter === "Todos"
      ? videos
      : videos.filter((video) => video.status === filter);

  const featuredVideo = videos.find((video) => video.featured);

  function makeFeatured(id: number) {
    setVideos((current) =>
      current.map((video) => ({
        ...video,
        featured: video.id === id,
      }))
    );
  }

  return (
    <div className="space-y-5">
      {/* ENCABEZADO */}
      <section className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-lime-400">
            Videos
          </p>

          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Muestra lo que sabes hacer
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400 sm:text-base">
            Publica jugadas, partidos y entrenamientos que permitan a los
            visores conocer mejor tu nivel dentro de la cancha.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setUploadOpen(true)}
          className="rounded-xl bg-lime-400 px-6 py-3.5 text-sm font-black text-black transition hover:bg-lime-300"
        >
          + Subir video
        </button>
      </section>

      {/* ESTADÍSTICAS */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Videos publicados"
          value="12"
          description="Contenido visible"
        />

        <StatCard
          label="Visualizaciones"
          value="3.4K"
          description="Últimos 30 días"
        />

        <StatCard
          label="Guardados"
          value="58"
          description="Por clubes y visores"
        />

        <StatCard
          label="Video destacado"
          value="1"
          description="Visible primero en tu perfil"
        />
      </section>

      {/* VIDEO DESTACADO */}
      {featuredVideo && (
        <section className="grid gap-5 xl:grid-cols-[1fr_360px]">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#101411]">
            <div className="relative min-h-80 overflow-hidden">
              <Image
                src="/images/hero-futbol.png"
                alt=""
                fill
                className="object-cover opacity-45"
              />

              <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/50 to-black/20" />

              <div className="absolute left-6 top-6 rounded-lg border border-lime-400/20 bg-black/70 px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-lime-400">
                Video destacado
              </div>

              <button
                type="button"
                aria-label="Reproducir video"
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lime-400 text-xl font-black text-black transition hover:scale-105 hover:bg-lime-300"
              >
                ▶
              </button>

              <span className="absolute bottom-5 right-5 rounded-lg bg-black/80 px-3 py-1.5 text-xs font-bold text-white">
                {featuredVideo.duration}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-black uppercase tracking-wider text-lime-400">
                {featuredVideo.competition}
              </p>

              <h2 className="mt-2 text-2xl font-black text-white">
                {featuredVideo.title}
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                {featuredVideo.date}
              </p>

              <div className="mt-6 flex flex-wrap gap-5 text-sm text-zinc-400">
                <span>▶ {featuredVideo.views.toLocaleString()} vistas</span>
                <span>♡ {featuredVideo.saves} guardados</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#101411] p-6">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-400">
              Tu presentación
            </p>

            <h2 className="mt-3 text-xl font-black text-white">
              Elige bien tu video destacado
            </h2>

            <p className="mt-4 text-sm leading-6 text-zinc-400">
              Este será uno de los primeros contenidos que verá un visor cuando
              visite tu perfil deportivo.
            </p>

            <div className="mt-6 space-y-4">
              <Tip text="Muestra acciones donde realmente participes." />
              <Tip text="Evita clips demasiado largos." />
              <Tip text="Usa videos con buena visibilidad del campo." />
              <Tip text="Agrega contexto del partido o competencia." />
            </div>

            <div className="mt-7 rounded-2xl border border-lime-400/15 bg-lime-400/5 p-4">
              <p className="text-sm font-bold text-white">
                Recomendación
              </p>

              <p className="mt-2 text-xs leading-5 text-zinc-500">
                Entre 30 segundos y 2 minutos suele ser suficiente para mostrar
                una jugada o secuencia específica.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* BIBLIOTECA */}
      <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#101411]">
        <div className="border-b border-white/10 px-6 pt-6 sm:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-black text-white">
                Mis videos
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                Administra el contenido que aparece en tu perfil.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  "Todos",
                  "Publicado",
                  "Borrador",
                  "Procesando",
                ] as VideoFilter[]
              ).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                    filter === item
                      ? "bg-lime-400 text-black"
                      : "border border-white/10 bg-white/5 text-zinc-400 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6" />
        </div>

        <div className="p-6 sm:p-8">
          {filteredVideos.length > 0 ? (
            <div className="grid gap-4 lg:grid-cols-2">
              {filteredVideos.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onMakeFeatured={() => makeFeatured(video.id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex min-h-64 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/2">
              <div className="text-center">
                <p className="font-black text-white">
                  No hay videos en esta sección
                </p>

                <p className="mt-2 text-sm text-zinc-500">
                  Cuando tengas contenido con este estado aparecerá aquí.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CONSEJOS */}
      <section className="grid gap-5 lg:grid-cols-3">
        <InfoBox
          number="01"
          title="Una jugada por video"
          text="Ayuda al visor a comprender rápidamente qué habilidad quieres mostrar."
        />

        <InfoBox
          number="02"
          title="Agrega contexto"
          text="Indica torneo, partido, categoría y fecha cuando esa información sea relevante."
        />

        <InfoBox
          number="03"
          title="Calidad antes que cantidad"
          text="No necesitas subir todo. Selecciona los clips que realmente representen tu nivel."
        />
      </section>

      {/* MODAL SUBIR VIDEO */}
      {uploadOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-[#101411] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-400">
                  Nuevo contenido
                </p>

                <h2 className="mt-2 text-2xl font-black text-white">
                  Subir video
                </h2>

                <p className="mt-2 text-sm text-zinc-500">
                  Por ahora simularemos la interfaz. La carga real llegará con
                  el backend y almacenamiento de video.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setUploadOpen(false)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 transition hover:text-white"
              >
                ×
              </button>
            </div>

            <div className="mt-8">
              <label className="flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#080b0a] px-6 text-center transition hover:border-lime-400/30">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lime-400/10 text-xl text-lime-400">
                  ↑
                </div>

                <p className="mt-4 font-black text-white">
                  Selecciona un video
                </p>

                <p className="mt-2 text-xs text-zinc-500">
                  MP4, MOV o WebM
                </p>

                <input
                  type="file"
                  accept="video/mp4,video/quicktime,video/webm"
                  className="hidden"
                />
              </label>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <ModalField label="Título">
                <input
                  className="input"
                  placeholder="Ej. Gol y movimientos ofensivos"
                />
              </ModalField>

              <ModalField label="Tipo de contenido">
                <select className="input">
                  <option>Partido</option>
                  <option>Entrenamiento</option>
                  <option>Visoría</option>
                  <option>Highlights</option>
                  <option>Otro</option>
                </select>
              </ModalField>

              <ModalField label="Competencia o evento">
                <input
                  className="input"
                  placeholder="Ej. Liga regional"
                />
              </ModalField>

              <ModalField label="Fecha">
                <input
                  type="date"
                  className="input"
                />
              </ModalField>
            </div>

            <div className="mt-5">
              <ModalField label="Descripción">
                <textarea
                  rows={4}
                  maxLength={300}
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/4 p-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-lime-400"
                  placeholder="Describe brevemente qué debería observar el visor..."
                />
              </ModalField>
            </div>

            <div className="mt-5">
              <ModalField label="Visibilidad">
                <select className="input">
                  <option>Usuarios registrados</option>
                  <option>Solo visores verificados</option>
                  <option>Público</option>
                </select>
              </ModalField>
            </div>

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-white/10 pt-6 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setUploadOpen(false)}
                className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Cancelar
              </button>

              <button
                type="button"
                onClick={() => setUploadOpen(false)}
                className="rounded-xl bg-lime-400 px-6 py-3 text-sm font-black text-black transition hover:bg-lime-300"
              >
                Guardar como borrador
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  description,
}: {
  label: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101411] p-5">
      <p className="text-sm font-bold text-zinc-300">
        {label}
      </p>

      <p className="mt-3 text-3xl font-black text-white">
        {value}
      </p>

      <p className="mt-2 text-xs text-zinc-600">
        {description}
      </p>
    </div>
  );
}

function VideoCard({
  video,
  onMakeFeatured,
}: {
  video: VideoItem;
  onMakeFeatured: () => void;
}) {
  const statusStyle =
    video.status === "Publicado"
      ? "border-lime-400/20 bg-lime-400/10 text-lime-400"
      : video.status === "Procesando"
        ? "border-blue-400/20 bg-blue-400/10 text-blue-300"
        : "border-amber-400/20 bg-amber-400/10 text-amber-300";

  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0e0b]">
      <div className="relative h-52">
        <Image
          src="/images/hero-futbol.png"
          alt=""
          fill
          className="object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-black/35" />

        <button
          type="button"
          className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lime-400 font-black text-black"
        >
          ▶
        </button>

        <span
          className={`absolute left-4 top-4 rounded-lg border px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${statusStyle}`}
        >
          {video.status}
        </span>

        {video.featured && (
          <span className="absolute right-4 top-4 rounded-lg bg-lime-400 px-2.5 py-1 text-[10px] font-black uppercase text-black">
            Destacado
          </span>
        )}

        <span className="absolute bottom-3 right-3 rounded-md bg-black/80 px-2 py-1 text-xs text-white">
          {video.duration}
        </span>
      </div>

      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-zinc-600">
          {video.competition}
        </p>

        <h3 className="mt-2 font-black text-white">
          {video.title}
        </h3>

        <p className="mt-1 text-xs text-zinc-500">
          {video.date}
        </p>

        {video.status === "Publicado" && (
          <div className="mt-4 flex gap-5 text-xs text-zinc-500">
            <span>▶ {video.views.toLocaleString()}</span>
            <span>♡ {video.saves}</span>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {!video.featured && video.status === "Publicado" && (
            <button
              type="button"
              onClick={onMakeFeatured}
              className="rounded-xl border border-lime-400/20 px-4 py-2 text-xs font-bold text-lime-400 transition hover:bg-lime-400 hover:text-black"
            >
              Destacar
            </button>
          )}

          <button
            type="button"
            className="rounded-xl border border-white/10 px-4 py-2 text-xs font-bold text-zinc-400 transition hover:text-white"
          >
            Editar
          </button>

          <button
            type="button"
            className="rounded-xl border border-white/10 px-4 py-2 text-xs font-bold text-zinc-500 transition hover:border-red-500/20 hover:text-red-300"
          >
            Eliminar
          </button>
        </div>
      </div>
    </article>
  );
}

function Tip({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime-400/10 text-[10px] font-black text-lime-400">
        ✓
      </span>

      <p className="text-sm leading-6 text-zinc-400">
        {text}
      </p>
    </div>
  );
}

function InfoBox({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101411] p-6">
      <p className="text-xs font-black text-lime-400">
        {number}
      </p>

      <h3 className="mt-4 font-black text-white">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-zinc-500">
        {text}
      </p>
    </div>
  );
}

function ModalField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold text-zinc-300">
        {label}
      </span>

      {children}
    </label>
  );
}