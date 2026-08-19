"use client";

import { useMemo, useState } from "react";

type TryoutStatus = "Abierta" | "Próximamente" | "Cerrada";

type ApplicationStatus =
  | "Enviada"
  | "En revisión"
  | "Preseleccionado"
  | "Invitado"
  | "No seleccionado";

type Tryout = {
  id: number;
  club: string;
  verified: boolean;
  title: string;
  location: string;
  state: string;
  municipality: string;
  category: string;
  positions: string[];
  date: string;
  deadline: string;
  status: TryoutStatus;
  description: string;
  requirements: string[];
  saved: boolean;
  applicants: number;
};

type Application = {
  tryoutId: number;
  status: ApplicationStatus;
  date: string;
};

type MainTab = "explore" | "saved" | "applications";

const initialTryouts: Tryout[] = [
  {
    id: 1,
    club: "Club Deportivo Vallarta",
    verified: true,
    title: "Visoría Sub-20 · Zona Costa",
    location: "Puerto Vallarta, Jalisco",
    state: "Jalisco",
    municipality: "Puerto Vallarta",
    category: "Sub-20",
    positions: [
      "Delantero centro",
      "Extremo izquierdo",
      "Extremo derecho",
    ],
    date: "28 de agosto de 2026",
    deadline: "24 de agosto de 2026",
    status: "Abierta",
    description:
      "Buscamos jugadores ofensivos para evaluación de cara a la próxima temporada. La visoría incluirá ejercicios técnicos, trabajo reducido y partido de evaluación.",
    requirements: [
      "Tener entre 18 y 20 años",
      "Presentarse con ropa y calzado deportivo",
      "Identificación oficial",
      "Llegar 30 minutos antes del registro",
    ],
    saved: true,
    applicants: 48,
  },
  {
    id: 2,
    club: "Academia Llaneros",
    verified: true,
    title: "Captación de talento ofensivo",
    location: "Guadalajara, Jalisco",
    state: "Jalisco",
    municipality: "Guadalajara",
    category: "Sub-20",
    positions: [
      "Delantero centro",
      "Segundo delantero",
      "Mediocentro ofensivo",
    ],
    date: "31 de agosto de 2026",
    deadline: "27 de agosto de 2026",
    status: "Abierta",
    description:
      "Proceso de captación para jugadores ofensivos con experiencia competitiva y disponibilidad inmediata.",
    requirements: [
      "Categoría Sub-20",
      "Experiencia en competencia organizada",
      "Perfil deportivo actualizado",
      "Al menos un video publicado en Talento de Llano",
    ],
    saved: false,
    applicants: 76,
  },
  {
    id: 3,
    club: "Escuela Futuro Llano",
    verified: true,
    title: "Visoría regional Sub-20",
    location: "Tepic, Nayarit",
    state: "Nayarit",
    municipality: "Tepic",
    category: "Sub-20",
    positions: [
      "Defensa central",
      "Lateral derecho",
      "Lateral izquierdo",
    ],
    date: "7 de septiembre de 2026",
    deadline: "3 de septiembre de 2026",
    status: "Abierta",
    description:
      "Visoría enfocada en jugadores defensivos para integrar nuevos elementos a nuestras categorías competitivas.",
    requirements: [
      "Tener perfil completo",
      "Disponibilidad para viajar",
      "Presentarse con uniforme deportivo",
    ],
    saved: false,
    applicants: 32,
  },
  {
    id: 4,
    club: "Academia del Pacífico",
    verified: true,
    title: "Próxima convocatoria Sub-23",
    location: "Mazatlán, Sinaloa",
    state: "Sinaloa",
    municipality: "Mazatlán",
    category: "Sub-23",
    positions: [
      "Delantero centro",
      "Extremo izquierdo",
      "Mediocentro ofensivo",
    ],
    date: "20 de septiembre de 2026",
    deadline: "15 de septiembre de 2026",
    status: "Próximamente",
    description:
      "Convocatoria regional para jugadores Sub-23. Los registros abrirán próximamente.",
    requirements: [
      "Categoría Sub-23",
      "Perfil deportivo completo",
      "Video destacado recomendado",
    ],
    saved: true,
    applicants: 0,
  },
  {
    id: 5,
    club: "Real Bahía FC",
    verified: true,
    title: "Visoría de verano",
    location: "Bahía de Banderas, Nayarit",
    state: "Nayarit",
    municipality: "Bahía de Banderas",
    category: "Sub-20",
    positions: ["Mediocentro", "Extremo derecho"],
    date: "10 de agosto de 2026",
    deadline: "7 de agosto de 2026",
    status: "Cerrada",
    description:
      "Proceso de evaluación concluido.",
    requirements: [],
    saved: false,
    applicants: 91,
  },
];

const initialApplications: Application[] = [
  {
    tryoutId: 2,
    status: "En revisión",
    date: "15 de agosto de 2026",
  },
];

const positions = [
  "Todas",
  "Delantero centro",
  "Segundo delantero",
  "Extremo izquierdo",
  "Extremo derecho",
  "Mediocentro ofensivo",
  "Mediocentro",
  "Defensa central",
  "Lateral derecho",
  "Lateral izquierdo",
];

const categories = ["Todas", "Sub-17", "Sub-20", "Sub-23"];

const states = ["Todos", "Jalisco", "Nayarit", "Sinaloa"];

export default function PlayerTryoutsPage() {
  const [tryouts, setTryouts] =
    useState<Tryout[]>(initialTryouts);

  const [applications, setApplications] =
    useState<Application[]>(initialApplications);

  const [tab, setTab] =
    useState<MainTab>("explore");

  const [selectedTryout, setSelectedTryout] =
    useState<Tryout | null>(null);

  const [search, setSearch] = useState("");
  const [position, setPosition] = useState("Todas");
  const [category, setCategory] = useState("Todas");
  const [state, setState] = useState("Todos");

  const filteredTryouts = useMemo(() => {
    return tryouts.filter((tryout) => {
      const normalizedSearch = search
        .trim()
        .toLowerCase();

      const matchesSearch =
        !normalizedSearch ||
        tryout.club
          .toLowerCase()
          .includes(normalizedSearch) ||
        tryout.title
          .toLowerCase()
          .includes(normalizedSearch) ||
        tryout.location
          .toLowerCase()
          .includes(normalizedSearch);

      const matchesPosition =
        position === "Todas" ||
        tryout.positions.includes(position);

      const matchesCategory =
        category === "Todas" ||
        tryout.category === category;

      const matchesState =
        state === "Todos" ||
        tryout.state === state;

      return (
        matchesSearch &&
        matchesPosition &&
        matchesCategory &&
        matchesState
      );
    });
  }, [
    tryouts,
    search,
    position,
    category,
    state,
  ]);

  const savedTryouts = tryouts.filter(
    (tryout) => tryout.saved
  );

  function toggleSaved(id: number) {
    setTryouts((current) =>
      current.map((tryout) =>
        tryout.id === id
          ? {
              ...tryout,
              saved: !tryout.saved,
            }
          : tryout
      )
    );

    setSelectedTryout((current) => {
      if (!current || current.id !== id) {
        return current;
      }

      return {
        ...current,
        saved: !current.saved,
      };
    });
  }

  function getApplication(tryoutId: number) {
    return applications.find(
      (application) =>
        application.tryoutId === tryoutId
    );
  }

  function applyToTryout(tryoutId: number) {
    const alreadyApplied = getApplication(tryoutId);

    if (alreadyApplied) return;

    setApplications((current) => [
      ...current,
      {
        tryoutId,
        status: "Enviada",
        date: "18 de agosto de 2026",
      },
    ]);
  }

  return (
    <div className="space-y-5">
      {/* ===============================
          CABECERA
      ================================ */}
      <section className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-lime-400">
            Visorías
          </p>

          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Encuentra tu próxima oportunidad
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400 sm:text-base">
            Explora visorías publicadas por instituciones
            verificadas y encuentra oportunidades compatibles con
            tu perfil deportivo.
          </p>
        </div>

        <div className="rounded-2xl border border-lime-400/15 bg-lime-400/5 px-5 py-4">
          <p className="text-xs font-black uppercase tracking-wider text-lime-400">
            Tu perfil
          </p>

          <p className="mt-1 text-sm font-bold text-white">
            Delantero centro · Sub-20 · Jalisco
          </p>
        </div>
      </section>

      {/* ===============================
          RESUMEN
      ================================ */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          value="12"
          label="Recomendadas"
          description="Según tu perfil"
        />

        <StatCard
          value={String(savedTryouts.length)}
          label="Guardadas"
          description="Para revisar después"
        />

        <StatCard
          value={String(applications.length)}
          label="Postulaciones"
          description="Procesos activos"
        />

        <StatCard
          value="3"
          label="Cerca de ti"
          description="Jalisco y Nayarit"
        />
      </section>

      {/* ===============================
          TABS
      ================================ */}
      <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#101411]">
        <div className="border-b border-white/10 px-6 pt-6 sm:px-8">
          <div className="flex gap-7 overflow-x-auto">
            <TabButton
              active={tab === "explore"}
              onClick={() => setTab("explore")}
            >
              Explorar
            </TabButton>

            <TabButton
              active={tab === "saved"}
              onClick={() => setTab("saved")}
            >
              Guardadas
            </TabButton>

            <TabButton
              active={tab === "applications"}
              onClick={() =>
                setTab("applications")
              }
            >
              Mis postulaciones
            </TabButton>
          </div>
        </div>

        {/* ===============================
            EXPLORAR
        ================================ */}
        {tab === "explore" && (
          <>
            {/* FILTROS */}
            <div className="border-b border-white/10 p-6 sm:p-8">
              <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr_1fr_1fr]">
                <label>
                  <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-600">
                    Buscar
                  </span>

                  <input
                    type="search"
                    value={search}
                    onChange={(event) =>
                      setSearch(event.target.value)
                    }
                    className="input"
                    placeholder="Club, visoría o ubicación..."
                  />
                </label>

                <FilterField label="Posición">
                  <select
                    value={position}
                    onChange={(event) =>
                      setPosition(event.target.value)
                    }
                    className="input"
                  >
                    {positions.map((item) => (
                      <option
                        key={item}
                        value={item}
                      >
                        {item}
                      </option>
                    ))}
                  </select>
                </FilterField>

                <FilterField label="Categoría">
                  <select
                    value={category}
                    onChange={(event) =>
                      setCategory(event.target.value)
                    }
                    className="input"
                  >
                    {categories.map((item) => (
                      <option
                        key={item}
                        value={item}
                      >
                        {item}
                      </option>
                    ))}
                  </select>
                </FilterField>

                <FilterField label="Estado">
                  <select
                    value={state}
                    onChange={(event) =>
                      setState(event.target.value)
                    }
                    className="input"
                  >
                    {states.map((item) => (
                      <option
                        key={item}
                        value={item}
                      >
                        {item}
                      </option>
                    ))}
                  </select>
                </FilterField>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <p className="text-xs text-zinc-600">
                  {filteredTryouts.length} oportunidades
                  encontradas
                </p>

                {(search ||
                  position !== "Todas" ||
                  category !== "Todas" ||
                  state !== "Todos") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setPosition("Todas");
                      setCategory("Todas");
                      setState("Todos");
                    }}
                    className="text-xs font-bold text-lime-400 transition hover:text-lime-300"
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-8">
              {filteredTryouts.length > 0 ? (
                <div className="grid gap-4 xl:grid-cols-2">
                  {filteredTryouts.map((tryout) => (
                    <TryoutCard
                      key={tryout.id}
                      tryout={tryout}
                      application={getApplication(
                        tryout.id
                      )}
                      onOpen={() =>
                        setSelectedTryout(tryout)
                      }
                      onSave={() =>
                        toggleSaved(tryout.id)
                      }
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No encontramos visorías"
                  description="Prueba cambiando los filtros para encontrar más oportunidades."
                />
              )}
            </div>
          </>
        )}

        {/* ===============================
            GUARDADAS
        ================================ */}
        {tab === "saved" && (
          <div className="p-6 sm:p-8">
            <div>
              <h2 className="text-xl font-black text-white">
                Visorías guardadas
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                Oportunidades que quieres revisar antes de
                decidir si postularte.
              </p>
            </div>

            {savedTryouts.length > 0 ? (
              <div className="mt-6 grid gap-4 xl:grid-cols-2">
                {savedTryouts.map((tryout) => (
                  <TryoutCard
                    key={tryout.id}
                    tryout={tryout}
                    application={getApplication(
                      tryout.id
                    )}
                    onOpen={() =>
                      setSelectedTryout(tryout)
                    }
                    onSave={() =>
                      toggleSaved(tryout.id)
                    }
                  />
                ))}
              </div>
            ) : (
              <div className="mt-6">
                <EmptyState
                  title="No tienes visorías guardadas"
                  description="Guarda oportunidades interesantes para encontrarlas fácilmente después."
                />
              </div>
            )}
          </div>
        )}

        {/* ===============================
            POSTULACIONES
        ================================ */}
        {tab === "applications" && (
          <div className="p-6 sm:p-8">
            <div>
              <h2 className="text-xl font-black text-white">
                Mis postulaciones
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                Consulta el progreso de las oportunidades a
                las que te has postulado.
              </p>
            </div>

            {applications.length > 0 ? (
              <div className="mt-7 space-y-4">
                {applications.map(
                  (application) => {
                    const tryout = tryouts.find(
                      (item) =>
                        item.id ===
                        application.tryoutId
                    );

                    if (!tryout) return null;

                    return (
                      <ApplicationCard
                        key={application.tryoutId}
                        tryout={tryout}
                        application={application}
                        onOpen={() =>
                          setSelectedTryout(tryout)
                        }
                      />
                    );
                  }
                )}
              </div>
            ) : (
              <div className="mt-6">
                <EmptyState
                  title="Aún no tienes postulaciones"
                  description="Cuando te postules a una visoría podrás seguir aquí todo el proceso."
                />
              </div>
            )}
          </div>
        )}
      </section>

      {/* ===============================
          SEGURIDAD
      ================================ */}
      <section className="grid gap-5 lg:grid-cols-3">
        <InfoCard
          number="01"
          title="Instituciones verificadas"
          description="Priorizamos oportunidades publicadas por clubes y academias cuya identidad ha sido validada."
        />

        <InfoCard
          number="02"
          title="Información clara"
          description="Revisa ubicación, categoría, fecha, requisitos y responsable antes de postularte."
        />

        <InfoCard
          number="03"
          title="Reporta algo sospechoso"
          description="Si una convocatoria solicita pagos extraños o contacto fuera de la plataforma, podrás reportarla."
        />
      </section>

      {/* ===============================
          MODAL DETALLE
      ================================ */}
      {selectedTryout && (
        <TryoutModal
          tryout={selectedTryout}
          application={getApplication(
            selectedTryout.id
          )}
          onClose={() =>
            setSelectedTryout(null)
          }
          onSave={() =>
            toggleSaved(selectedTryout.id)
          }
          onApply={() => {
            applyToTryout(selectedTryout.id);
          }}
        />
      )}
    </div>
  );
}

function TryoutCard({
  tryout,
  application,
  onOpen,
  onSave,
}: {
  tryout: Tryout;
  application?: Application;
  onOpen: () => void;
  onSave: () => void;
}) {
  const statusStyle =
    tryout.status === "Abierta"
      ? "border-lime-400/20 bg-lime-400/10 text-lime-400"
      : tryout.status === "Próximamente"
        ? "border-blue-400/20 bg-blue-400/10 text-blue-300"
        : "border-white/10 bg-white/5 text-zinc-500";

  return (
    <article className="rounded-2xl border border-white/10 bg-[#0a0e0b] p-5 transition hover:border-white/20 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-lime-400/20 bg-lime-400/10 text-xs font-black text-lime-400">
            FC
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-black text-white">
                {tryout.club}
              </p>

              {tryout.verified && (
                <span
                  title="Institución verificada"
                  className="flex h-5 w-5 items-center justify-center rounded-full bg-lime-400 text-[10px] font-black text-black"
                >
                  ✓
                </span>
              )}
            </div>

            <p className="mt-1 text-xs text-zinc-600">
              Institución verificada
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onSave}
          aria-label={
            tryout.saved
              ? "Quitar de guardados"
              : "Guardar visoría"
          }
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
            tryout.saved
              ? "border-lime-400/30 bg-lime-400/10 text-lime-400"
              : "border-white/10 bg-white/5 text-zinc-500 hover:text-white"
          }`}
        >
          {tryout.saved ? "★" : "☆"}
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span
          className={`rounded-lg border px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${statusStyle}`}
        >
          {tryout.status}
        </span>

        {application && (
          <ApplicationBadge
            status={application.status}
          />
        )}
      </div>

      <h2 className="mt-4 text-xl font-black text-white">
        {tryout.title}
      </h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Detail
          label="Ubicación"
          value={tryout.location}
        />

        <Detail
          label="Categoría"
          value={tryout.category}
        />

        <Detail
          label="Fecha"
          value={tryout.date}
        />

        <Detail
          label="Cierre de registro"
          value={tryout.deadline}
        />
      </div>

      <div className="mt-5">
        <p className="text-xs font-bold uppercase tracking-wider text-zinc-600">
          Posiciones buscadas
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {tryout.positions.map((position) => (
            <span
              key={position}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-300"
            >
              {position}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-zinc-600">
          {tryout.applicants > 0
            ? `${tryout.applicants} postulaciones`
            : "Registro aún no abierto"}
        </p>

        <button
          type="button"
          onClick={onOpen}
          className="rounded-xl border border-lime-400/30 px-5 py-2.5 text-sm font-black text-lime-400 transition hover:bg-lime-400 hover:text-black"
        >
          Ver detalles
        </button>
      </div>
    </article>
  );
}

function ApplicationCard({
  tryout,
  application,
  onOpen,
}: {
  tryout: Tryout;
  application: Application;
  onOpen: () => void;
}) {
  return (
    <article className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#0a0e0b] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div className="flex gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-lime-400/20 bg-lime-400/10 text-xs font-black text-lime-400">
          FC
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-black text-white">
              {tryout.club}
            </p>

            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-lime-400 text-[10px] font-black text-black">
              ✓
            </span>
          </div>

          <h3 className="mt-2 text-lg font-black text-white">
            {tryout.title}
          </h3>

          <p className="mt-2 text-sm text-zinc-500">
            {tryout.location} · {tryout.date}
          </p>

          <p className="mt-2 text-xs text-zinc-600">
            Postulación enviada el{" "}
            {application.date}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
        <ApplicationBadge
          status={application.status}
        />

        <button
          type="button"
          onClick={onOpen}
          className="text-xs font-black text-lime-400 transition hover:text-lime-300"
        >
          Ver proceso →
        </button>
      </div>
    </article>
  );
}

function TryoutModal({
  tryout,
  application,
  onClose,
  onSave,
  onApply,
}: {
  tryout: Tryout;
  application?: Application;
  onClose: () => void;
  onSave: () => void;
  onApply: () => void;
}) {
  const canApply =
    tryout.status === "Abierta" &&
    !application;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/10 bg-[#101411] shadow-2xl">
        {/* CABECERA */}
        <div className="border-b border-white/10 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-5">
            <div className="flex min-w-0 gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-lime-400/20 bg-lime-400/10 text-sm font-black text-lime-400">
                FC
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-black text-white">
                    {tryout.club}
                  </p>

                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-lime-400 text-[10px] font-black text-black">
                    ✓
                  </span>
                </div>

                <p className="mt-1 text-xs text-lime-400">
                  Institución verificada
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg text-zinc-400 transition hover:text-white"
            >
              ×
            </button>
          </div>

          <h2 className="mt-7 text-2xl font-black text-white sm:text-3xl">
            {tryout.title}
          </h2>

          <p className="mt-3 text-sm leading-6 text-zinc-400">
            {tryout.description}
          </p>
        </div>

        {/* CONTENIDO */}
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_300px]">
          <div>
            <h3 className="font-black text-white">
              Información de la visoría
            </h3>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <ModalDetail
                label="Ubicación"
                value={tryout.location}
              />

              <ModalDetail
                label="Categoría"
                value={tryout.category}
              />

              <ModalDetail
                label="Fecha"
                value={tryout.date}
              />

              <ModalDetail
                label="Cierre de registro"
                value={tryout.deadline}
              />
            </div>

            <div className="mt-8">
              <h3 className="font-black text-white">
                Posiciones buscadas
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {tryout.positions.map(
                  (position) => (
                    <span
                      key={position}
                      className="rounded-xl border border-lime-400/15 bg-lime-400/5 px-4 py-2 text-xs font-bold text-lime-400"
                    >
                      {position}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-black text-white">
                Requisitos
              </h3>

              {tryout.requirements.length > 0 ? (
                <div className="mt-4 space-y-3">
                  {tryout.requirements.map(
                    (requirement) => (
                      <div
                        key={requirement}
                        className="flex items-start gap-3"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime-400/10 text-[10px] font-black text-lime-400">
                          ✓
                        </span>

                        <p className="text-sm leading-6 text-zinc-400">
                          {requirement}
                        </p>
                      </div>
                    )
                  )}
                </div>
              ) : (
                <p className="mt-3 text-sm text-zinc-500">
                  No hay requisitos adicionales.
                </p>
              )}
            </div>
          </div>

          {/* SIDEBAR DEL MODAL */}
          <aside className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-[#080b0a] p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-600">
                Estado
              </p>

              <p className="mt-2 font-black text-white">
                {tryout.status}
              </p>

              <p className="mt-4 text-xs leading-5 text-zinc-500">
                {tryout.applicants} jugadores se
                han postulado a esta oportunidad.
              </p>
            </div>

            {application && (
              <div className="rounded-2xl border border-lime-400/15 bg-lime-400/5 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-lime-400">
                  Tu postulación
                </p>

                <div className="mt-3">
                  <ApplicationBadge
                    status={application.status}
                  />
                </div>

                <p className="mt-4 text-xs leading-5 text-zinc-500">
                  Enviada el {application.date}.
                  Recibirás una notificación cuando
                  cambie su estado.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={onSave}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              {tryout.saved
                ? "★ Guardada"
                : "☆ Guardar visoría"}
            </button>

            {canApply ? (
              <button
                type="button"
                onClick={onApply}
                className="w-full rounded-xl bg-lime-400 px-5 py-3 text-sm font-black text-black transition hover:bg-lime-300"
              >
                Postularme
              </button>
            ) : application ? (
              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-xl bg-white/5 px-5 py-3 text-sm font-black text-zinc-600"
              >
                Ya estás postulado
              </button>
            ) : (
              <button
                type="button"
                disabled
                className="w-full cursor-not-allowed rounded-xl bg-white/5 px-5 py-3 text-sm font-black text-zinc-600"
              >
                Registro no disponible
              </button>
            )}

            <button
              type="button"
              className="w-full rounded-xl px-5 py-3 text-xs font-bold text-zinc-600 transition hover:text-red-300"
            >
              Reportar esta visoría
            </button>
          </aside>
        </div>
      </div>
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
      className={`relative shrink-0 pb-4 text-sm font-bold transition ${
        active
          ? "text-lime-400"
          : "text-zinc-500 hover:text-white"
      }`}
    >
      {children}

      {active && (
        <span className="absolute bottom-0 left-0 h-0.5 w-full bg-lime-400" />
      )}
    </button>
  );
}

function FilterField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label>
      <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-600">
        {label}
      </span>

      {children}
    </label>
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
      <p className="text-xs font-bold uppercase tracking-wider text-zinc-600">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold text-zinc-300">
        {value}
      </p>
    </div>
  );
}

function ModalDetail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/3 p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-zinc-600">
        {label}
      </p>

      <p className="mt-2 text-sm font-bold text-white">
        {value}
      </p>
    </div>
  );
}

function ApplicationBadge({
  status,
}: {
  status: ApplicationStatus;
}) {
  const styles: Record<
    ApplicationStatus,
    string
  > = {
    Enviada:
      "border-blue-400/20 bg-blue-400/10 text-blue-300",
    "En revisión":
      "border-amber-400/20 bg-amber-400/10 text-amber-300",
    Preseleccionado:
      "border-purple-400/20 bg-purple-400/10 text-purple-300",
    Invitado:
      "border-lime-400/20 bg-lime-400/10 text-lime-400",
    "No seleccionado":
      "border-red-400/20 bg-red-400/10 text-red-300",
  };

  return (
    <span
      className={`inline-flex rounded-lg border px-2.5 py-1 text-[10px] font-black uppercase tracking-wider ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-h-64 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/2 px-6">
      <div className="max-w-md text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-lime-400/10 text-lg text-lime-400">
          ⚽
        </div>

        <p className="mt-4 font-black text-white">
          {title}
        </p>

        <p className="mt-2 text-sm leading-6 text-zinc-500">
          {description}
        </p>
      </div>
    </div>
  );
}

function InfoCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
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
        {description}
      </p>
    </div>
  );
}