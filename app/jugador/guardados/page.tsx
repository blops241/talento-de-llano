"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type SavedType = "Visoría" | "Video" | "Club";
type FilterType = "Todo" | SavedType;

type SavedItem = {
  id: number;
  type: SavedType;
  title: string;
  subtitle: string;
  description: string;
  location?: string;
  date?: string;
  category?: string;
  verified?: boolean;
  savedAt: string;
};

const initialSavedItems: SavedItem[] = [
  {
    id: 1,
    type: "Visoría",
    title: "Visoría Sub-20 · Zona Costa",
    subtitle: "Club Deportivo Vallarta",
    description:
      "Evaluación para jugadores ofensivos de cara a la próxima temporada.",
    location: "Puerto Vallarta, Jalisco",
    date: "28 Ago 2026",
    category: "Sub-20",
    verified: true,
    savedAt: "Guardada hace 2 días",
  },
  {
    id: 2,
    type: "Visoría",
    title: "Próxima convocatoria Sub-23",
    subtitle: "Academia del Pacífico",
    description:
      "Convocatoria regional para jugadores con disponibilidad para integrarse al proceso.",
    location: "Mazatlán, Sinaloa",
    date: "20 Sep 2026",
    category: "Sub-23",
    verified: true,
    savedAt: "Guardada hace 4 días",
  },
  {
    id: 3,
    type: "Video",
    title: "Highlights · Torneo regional",
    subtitle: "Santiago Ramírez",
    description:
      "Delantero centro · 18 años · Resumen de goles y movimientos ofensivos.",
    location: "Guadalajara, Jalisco",
    category: "Delantero centro",
    savedAt: "Guardado ayer",
  },
  {
    id: 4,
    type: "Video",
    title: "Goles y asistencias · Temporada 2026",
    subtitle: "Daniel Flores",
    description:
      "Extremo derecho · 19 años · Acciones destacadas de la temporada.",
    location: "Tepic, Nayarit",
    category: "Extremo derecho",
    savedAt: "Guardado hace 5 días",
  },
  {
    id: 5,
    type: "Club",
    title: "Academia Llaneros",
    subtitle: "Club / Academia",
    description:
      "Institución enfocada en desarrollo y captación de talento juvenil.",
    location: "Guadalajara, Jalisco",
    verified: true,
    savedAt: "Guardado hace 1 semana",
  },
  {
    id: 6,
    type: "Club",
    title: "Club Deportivo Vallarta",
    subtitle: "Club deportivo",
    description:
      "Proyecto formativo con participación en competencias regionales.",
    location: "Puerto Vallarta, Jalisco",
    verified: true,
    savedAt: "Guardado hace 2 semanas",
  },
];

const filters: FilterType[] = [
  "Todo",
  "Visoría",
  "Video",
  "Club",
];

export default function PlayerSavedPage() {
  const [items, setItems] =
    useState<SavedItem[]>(initialSavedItems);

  const [filter, setFilter] =
    useState<FilterType>("Todo");

  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items.filter((item) => {
      const matchesFilter =
        filter === "Todo" || item.type === filter;

      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.location?.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [items, filter, search]);

  const tryoutsCount = items.filter(
    (item) => item.type === "Visoría"
  ).length;

  const videosCount = items.filter(
    (item) => item.type === "Video"
  ).length;

  const clubsCount = items.filter(
    (item) => item.type === "Club"
  ).length;

  function removeSaved(id: number) {
    setItems((current) =>
      current.filter((item) => item.id !== id)
    );
  }

  return (
    <div className="space-y-5">
      {/* =========================
          ENCABEZADO
      ========================== */}
      <section>
        <p className="text-sm font-black uppercase tracking-[0.22em] text-lime-400">
          Guardados
        </p>

        <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
          Todo lo que te interesa
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400 sm:text-base">
          Guarda oportunidades, contenido y clubes para
          encontrarlos fácilmente cuando quieras volver a
          revisarlos.
        </p>
      </section>

      {/* =========================
          ESTADÍSTICAS
      ========================== */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          value={String(items.length)}
          label="Total guardados"
          description="Todos tus elementos"
        />

        <StatCard
          value={String(tryoutsCount)}
          label="Visorías"
          description="Oportunidades guardadas"
        />

        <StatCard
          value={String(videosCount)}
          label="Videos"
          description="Contenido de jugadores"
        />

        <StatCard
          value={String(clubsCount)}
          label="Clubes"
          description="Instituciones de interés"
        />
      </section>

      {/* =========================
          CONTENIDO
      ========================== */}
      <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#101411]">
        {/* FILTROS */}
        <div className="border-b border-white/10 p-6 sm:p-8">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <h2 className="text-xl font-black text-white">
                Mis guardados
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                Organiza y encuentra rápidamente lo que
                quieres revisar después.
              </p>
            </div>

            <div className="w-full xl:max-w-sm">
              <label>
                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-600">
                  Buscar en guardados
                </span>

                <input
                  type="search"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  className="input"
                  placeholder="Buscar club, video, visoría..."
                />
              </label>
            </div>
          </div>

          <div className="mt-7 flex gap-2 overflow-x-auto">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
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

        {/* RESULTADOS */}
        <div className="p-6 sm:p-8">
          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="text-xs text-zinc-600">
              {filteredItems.length}{" "}
              {filteredItems.length === 1
                ? "resultado"
                : "resultados"}
            </p>

            {(filter !== "Todo" || search) && (
              <button
                type="button"
                onClick={() => {
                  setFilter("Todo");
                  setSearch("");
                }}
                className="text-xs font-black text-lime-400 transition hover:text-lime-300"
              >
                Limpiar filtros
              </button>
            )}
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid gap-4 xl:grid-cols-2">
              {filteredItems.map((item) => (
                <SavedCard
                  key={item.id}
                  item={item}
                  onRemove={() =>
                    removeSaved(item.id)
                  }
                />
              ))}
            </div>
          ) : (
            <EmptySaved />
          )}
        </div>
      </section>

      {/* =========================
          RECORDATORIO
      ========================== */}
      <section className="rounded-3xl border border-lime-400/15 bg-lime-400/5 p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-400">
              Consejo
            </p>

            <h2 className="mt-2 text-xl font-black text-white">
              Guardar no significa postularte
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
              Una visoría guardada permanece aquí para que
              puedas revisarla después. Para participar
              necesitas completar la postulación desde la
              sección de Visorías.
            </p>
          </div>

          <Link
            href="/jugador/visorias"
            className="shrink-0 rounded-xl border border-lime-400/30 px-5 py-3 text-sm font-black text-lime-400 transition hover:bg-lime-400 hover:text-black"
            >
            Explorar visorías →
            </Link>
        </div>
      </section>
    </div>
  );
}

function SavedCard({
  item,
  onRemove,
}: {
  item: SavedItem;
  onRemove: () => void;
}) {
  if (item.type === "Visoría") {
    return (
      <TryoutSavedCard
        item={item}
        onRemove={onRemove}
      />
    );
  }

  if (item.type === "Video") {
    return (
      <VideoSavedCard
        item={item}
        onRemove={onRemove}
      />
    );
  }

  return (
    <ClubSavedCard
      item={item}
      onRemove={onRemove}
    />
  );
}

function TryoutSavedCard({
  item,
  onRemove,
}: {
  item: SavedItem;
  onRemove: () => void;
}) {
  return (
    <article className="rounded-2xl border border-white/10 bg-[#0a0e0b] p-5 transition hover:border-white/20 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-lime-400/20 bg-lime-400/10 text-xs font-black text-lime-400">
            ⚽
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-black text-white">
                {item.subtitle}
              </p>

              {item.verified && (
                <span
                  title="Institución verificada"
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-lime-400 text-[9px] font-black text-black"
                >
                  ✓
                </span>
              )}
            </div>

            <p className="mt-1 text-[10px] font-black uppercase tracking-wider text-lime-400">
              Visoría
            </p>
          </div>
        </div>

        <RemoveButton onClick={onRemove} />
      </div>

      <h3 className="mt-6 text-lg font-black text-white">
        {item.title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-zinc-500">
        {item.description}
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {item.location && (
          <Detail
            label="Ubicación"
            value={item.location}
          />
        )}

        {item.category && (
          <Detail
            label="Categoría"
            value={item.category}
          />
        )}

        {item.date && (
          <Detail
            label="Fecha"
            value={item.date}
          />
        )}

        <Detail
          label="Guardado"
          value={item.savedAt}
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row">
        <Link
        href="/jugador/visorias"
        className="flex-1 rounded-xl bg-lime-400 px-5 py-2.5 text-center text-sm font-black text-black transition hover:bg-lime-300"
        >
        Ver visoría
        </Link>

        <Link
        href="/jugador/visorias"
        className="rounded-xl border border-white/10 px-5 py-2.5 text-center text-sm font-bold text-zinc-300 transition hover:bg-white/5"
        >
        Postularme
        </Link>
      </div>
    </article>
  );
}

function VideoSavedCard({
  item,
  onRemove,
}: {
  item: SavedItem;
  onRemove: () => void;
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0e0b] transition hover:border-white/20">
      <div className="relative h-48 overflow-hidden">
        <Image
          src="/images/hero-futbol.png"
          alt=""
          fill
          className="object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-black/40" />

        <span className="absolute left-4 top-4 rounded-lg border border-white/10 bg-black/70 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-white">
          Video
        </span>

        <button
          type="button"
          aria-label="Reproducir video"
          className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lime-400 font-black text-black transition hover:scale-105"
        >
          ▶
        </button>

        <div className="absolute right-4 top-4">
          <RemoveButton
            onClick={onRemove}
            dark
          />
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <p className="text-xs font-black uppercase tracking-wider text-lime-400">
          {item.category}
        </p>

        <h3 className="mt-2 text-lg font-black text-white">
          {item.title}
        </h3>

        <p className="mt-1 text-sm font-bold text-zinc-300">
          {item.subtitle}
        </p>

        <p className="mt-3 text-sm leading-6 text-zinc-500">
          {item.description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">
            {item.savedAt}
          </p>

          <button
            type="button"
            className="text-xs font-black text-lime-400 transition hover:text-lime-300"
          >
            Ver perfil →
          </button>
        </div>
      </div>
    </article>
  );
}

function ClubSavedCard({
  item,
  onRemove,
}: {
  item: SavedItem;
  onRemove: () => void;
}) {
  return (
    <article className="rounded-2xl border border-white/10 bg-[#0a0e0b] p-5 transition hover:border-white/20 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-lime-400/20 bg-lime-400/10 text-sm font-black text-lime-400">
            FC
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-black text-white">
                {item.title}
              </h3>

              {item.verified && (
                <span
                  title="Institución verificada"
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-lime-400 text-[9px] font-black text-black"
                >
                  ✓
                </span>
              )}
            </div>

            <p className="mt-1 text-xs font-semibold text-zinc-500">
              {item.subtitle}
            </p>
          </div>
        </div>

        <RemoveButton onClick={onRemove} />
      </div>

      <p className="mt-5 text-sm leading-6 text-zinc-500">
        {item.description}
      </p>

      {item.location && (
        <div className="mt-5">
          <Detail
            label="Ubicación"
            value={item.location}
          />
        </div>
      )}

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
        <p className="text-xs text-zinc-600">
          {item.savedAt}
        </p>

        <button
          type="button"
          className="rounded-xl border border-lime-400/30 px-5 py-2.5 text-xs font-black text-lime-400 transition hover:bg-lime-400 hover:text-black"
        >
          Ver club
        </button>
      </div>
    </article>
  );
}

function RemoveButton({
  onClick,
  dark = false,
}: {
  onClick: () => void;
  dark?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title="Quitar de guardados"
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-sm font-black text-lime-400 transition hover:border-red-400/20 hover:bg-red-400/5 hover:text-red-300 ${
        dark
          ? "border-white/10 bg-black/70"
          : "border-lime-400/20 bg-lime-400/5"
      }`}
    >
      ★
    </button>
  );
}

function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-[10px] font-black uppercase tracking-wider text-zinc-600">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold text-zinc-300">
        {value}
      </p>
    </div>
  );
}

function StatCard({
  value,
  label,
  description,
}: {
  value: string;
  label: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101411] p-5">
      <p className="text-3xl font-black text-white">
        {value}
      </p>

      <p className="mt-2 text-sm font-bold text-zinc-300">
        {label}
      </p>

      <p className="mt-1 text-xs text-zinc-600">
        {description}
      </p>
    </div>
  );
}

function EmptySaved() {
  return (
    <div className="flex min-h-72 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/2 px-6">
      <div className="max-w-sm text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/5 text-xl text-lime-400">
          ☆
        </div>

        <h3 className="mt-5 font-black text-white">
          No encontramos elementos
        </h3>

        <p className="mt-2 text-sm leading-6 text-zinc-500">
          Prueba cambiando el filtro o guarda nuevas
          oportunidades y contenido.
        </p>
      </div>
    </div>
  );
}