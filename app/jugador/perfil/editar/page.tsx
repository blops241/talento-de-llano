"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FormEvent,
  ReactNode,
  useEffect,
  useMemo,
  useState,
} from "react";

const positions = [
  { value: "GOALKEEPER", label: "Portero" },
  { value: "CENTER_BACK", label: "Defensa central" },
  { value: "RIGHT_BACK", label: "Lateral derecho" },
  { value: "LEFT_BACK", label: "Lateral izquierdo" },
  { value: "RIGHT_WING_BACK", label: "Carrilero derecho" },
  { value: "LEFT_WING_BACK", label: "Carrilero izquierdo" },
  { value: "DEFENSIVE_MIDFIELDER", label: "Mediocentro defensivo" },
  { value: "CENTRAL_MIDFIELDER", label: "Mediocentro" },
  { value: "ATTACKING_MIDFIELDER", label: "Mediocentro ofensivo" },
  { value: "RIGHT_WINGER", label: "Extremo derecho" },
  { value: "LEFT_WINGER", label: "Extremo izquierdo" },
  { value: "STRIKER", label: "Delantero centro" },
  { value: "SECOND_STRIKER", label: "Segundo delantero" },
] as const;

const categories = [
  "Sub-15",
  "Sub-17",
  "Sub-20",
  "Sub-23",
  "Libre",
];

type ProfileForm = {
  firstName: string;
  paternalSurname: string;
  maternalSurname: string;
  birthDate: string;
  country: string;
  state: string;
  municipality: string;
  primaryPosition: string;
  dominantFoot: string;
  heightCm: string;
  weightKg: string;
  category: string;
  currentClub: string;
  bio: string;
  available: boolean;
  showMunicipality: boolean;
};

type CareerItem = {
  id: string;
  teamName: string;
  category: string;
  position: string;
  startYear: string;
  endYear: string;
  current: boolean;
  description: string;
  isNew?: boolean;
  isSaving?: boolean;
  error?: string;
};

type ProfileApiResponse = {
  ok: boolean;
  message?: string;
  profile?: {
    firstName: string;
    paternalSurname: string;
    maternalSurname: string | null;
    birthDate: string;
    country: string;
    state: string | null;
    municipality: string | null;
    primaryPosition: string;
    secondaryPositions: string[];
    dominantFoot: string | null;
    heightCm: number | null;
    weightKg: number | null;
    category: string | null;
    currentClub: string | null;
    bio: string | null;
    available: boolean;
    showMunicipality: boolean;
  };
};

type CareerApiResponse = {
  ok: boolean;
  message?: string;
  careers?: Array<{
    id: string;
    teamName: string;
    category: string | null;
    position: string | null;
    startYear: number;
    endYear: number | null;
    current: boolean;
    description: string | null;
  }>;
  career?: {
    id: string;
    teamName: string;
    category: string | null;
    position: string | null;
    startYear: number;
    endYear: number | null;
    current: boolean;
    description: string | null;
  };
};

const emptyForm: ProfileForm = {
  firstName: "",
  paternalSurname: "",
  maternalSurname: "",
  birthDate: "",
  country: "México",
  state: "",
  municipality: "",
  primaryPosition: "STRIKER",
  dominantFoot: "",
  heightCm: "",
  weightKg: "",
  category: "",
  currentClub: "",
  bio: "",
  available: true,
  showMunicipality: true,
};

export default function EditPlayerProfilePage() {
  const router = useRouter();

  const [form, setForm] = useState<ProfileForm>(emptyForm);
  const [secondaryPositions, setSecondaryPositions] = useState<string[]>([]);
  const [careers, setCareers] = useState<CareerItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        setError("");

        const [profileResponse, careerResponse] = await Promise.all([
          fetch("/api/player/profile", {
            method: "GET",
            cache: "no-store",
          }),
          fetch("/api/player/career", {
            method: "GET",
            cache: "no-store",
          }),
        ]);

        const profileData = (await profileResponse.json()) as ProfileApiResponse;
        const careerData = (await careerResponse.json()) as CareerApiResponse;

        if (!profileResponse.ok || !profileData.ok || !profileData.profile) {
          setError(profileData.message ?? "No fue posible cargar tu perfil.");
          return;
        }

        if (!careerResponse.ok || !careerData.ok) {
          setError(careerData.message ?? "No fue posible cargar tu trayectoria.");
          return;
        }

        const profile = profileData.profile;

        setForm({
          firstName: profile.firstName,
          paternalSurname: profile.paternalSurname,
          maternalSurname: profile.maternalSurname ?? "",
          birthDate: profile.birthDate,
          country: profile.country || "México",
          state: profile.state ?? "",
          municipality: profile.municipality ?? "",
          primaryPosition: profile.primaryPosition,
          dominantFoot: profile.dominantFoot ?? "",
          heightCm: profile.heightCm?.toString() ?? "",
          weightKg: profile.weightKg?.toString() ?? "",
          category: profile.category ?? "",
          currentClub: profile.currentClub ?? "",
          bio: profile.bio ?? "",
          available: profile.available,
          showMunicipality: profile.showMunicipality,
        });

        setSecondaryPositions(profile.secondaryPositions ?? []);

        setCareers(
          (careerData.careers ?? []).map((career) => ({
            id: career.id,
            teamName: career.teamName,
            category: career.category ?? "",
            position: career.position ?? "",
            startYear: career.startYear.toString(),
            endYear: career.endYear?.toString() ?? "",
            current: career.current,
            description: career.description ?? "",
          }))
        );
      } catch (requestError) {
        console.error("Error cargando datos del perfil:", requestError);
        setError("No pudimos conectar con el servidor para cargar tu perfil.");
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  const initials = useMemo(() => {
    const first = form.firstName.trim().charAt(0);
    const paternal = form.paternalSurname.trim().charAt(0);
    return `${first}${paternal}`.toUpperCase() || "JL";
  }, [form.firstName, form.paternalSurname]);

  function updateField<Key extends keyof ProfileForm>(
    field: Key,
    value: ProfileForm[Key]
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setError("");
    setSaved(false);
  }

  function changePrimaryPosition(position: string) {
    updateField("primaryPosition", position);

    setSecondaryPositions((current) =>
      current.filter((item) => item !== position)
    );
  }

  function toggleSecondaryPosition(position: string) {
    if (position === form.primaryPosition) return;

    setSecondaryPositions((current) =>
      current.includes(position)
        ? current.filter((item) => item !== position)
        : [...current, position]
    );

    setSaved(false);
  }

  function addCareer() {
    const currentYear = new Date().getFullYear();

    setCareers((current) => [
      {
        id: `new-${Date.now()}`,
        teamName: "",
        category: form.category || "",
        position: form.primaryPosition || "",
        startYear: currentYear.toString(),
        endYear: "",
        current: true,
        description: "",
        isNew: true,
      },
      ...current,
    ]);
  }

  function updateCareer(id: string, changes: Partial<CareerItem>) {
    setCareers((current) =>
      current.map((career) =>
        career.id === id
          ? {
              ...career,
              ...changes,
              error: "",
            }
          : career
      )
    );
  }

  async function saveCareer(career: CareerItem) {
    if (!career.teamName.trim()) {
      updateCareer(career.id, {
        error: "Ingresa el nombre del equipo o academia.",
      });
      return;
    }

    const startYear = Number(career.startYear);

    if (!Number.isInteger(startYear)) {
      updateCareer(career.id, {
        error: "Ingresa un año inicial válido.",
      });
      return;
    }

    const endYear = career.current
      ? null
      : career.endYear
        ? Number(career.endYear)
        : null;

    if (!career.current && !Number.isInteger(endYear)) {
      updateCareer(career.id, {
        error:
          "Ingresa el año final o marca que actualmente sigues en el equipo.",
      });
      return;
    }

    updateCareer(career.id, {
      isSaving: true,
      error: "",
    });

    try {
      const response = await fetch(
        career.isNew
          ? "/api/player/career"
          : `/api/player/career/${career.id}`,
        {
          method: career.isNew ? "POST" : "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            teamName: career.teamName.trim(),
            category: career.category.trim() || null,
            position: career.position || null,
            startYear,
            endYear,
            current: career.current,
            description: career.description.trim() || null,
          }),
        }
      );

      const data = (await response.json()) as CareerApiResponse;

      if (!response.ok || !data.ok || !data.career) {
        updateCareer(career.id, {
          isSaving: false,
          error: data.message ?? "No fue posible guardar la experiencia.",
        });
        return;
      }

      const savedCareer = data.career;

      setCareers((current) =>
        current.map((item) =>
          item.id === career.id
            ? {
                id: savedCareer.id,
                teamName: savedCareer.teamName,
                category: savedCareer.category ?? "",
                position: savedCareer.position ?? "",
                startYear: savedCareer.startYear.toString(),
                endYear: savedCareer.endYear?.toString() ?? "",
                current: savedCareer.current,
                description: savedCareer.description ?? "",
                isNew: false,
                isSaving: false,
                error: "",
              }
            : item
        )
      );

      router.refresh();
    } catch (requestError) {
      console.error("Error guardando trayectoria:", requestError);

      updateCareer(career.id, {
        isSaving: false,
        error: "No pudimos conectar con el servidor.",
      });
    }
  }

  async function deleteCareer(career: CareerItem) {
    if (career.isNew) {
      setCareers((current) =>
        current.filter((item) => item.id !== career.id)
      );
      return;
    }

    const confirmed = window.confirm(
      `¿Eliminar la experiencia en "${career.teamName}"?`
    );

    if (!confirmed) return;

    updateCareer(career.id, {
      isSaving: true,
      error: "",
    });

    try {
      const response = await fetch(
        `/api/player/career/${career.id}`,
        {
          method: "DELETE",
        }
      );

      const data = (await response.json()) as CareerApiResponse;

      if (!response.ok || !data.ok) {
        updateCareer(career.id, {
          isSaving: false,
          error: data.message ?? "No fue posible eliminar la experiencia.",
        });
        return;
      }

      setCareers((current) =>
        current.filter((item) => item.id !== career.id)
      );

      router.refresh();
    } catch (requestError) {
      console.error("Error eliminando trayectoria:", requestError);

      updateCareer(career.id, {
        isSaving: false,
        error: "No pudimos conectar con el servidor.",
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSaving) return;

    setError("");
    setSaved(false);

    if (!form.firstName.trim()) {
      setError("Ingresa tu nombre.");
      return;
    }

    if (!form.paternalSurname.trim()) {
      setError("Ingresa tu apellido paterno.");
      return;
    }

    if (!form.birthDate) {
      setError("Ingresa tu fecha de nacimiento.");
      return;
    }

    if (!form.country.trim()) {
      setError("Ingresa tu país.");
      return;
    }

    if (!form.state.trim()) {
      setError("Ingresa tu estado.");
      return;
    }

    if (!form.municipality.trim()) {
      setError("Ingresa tu municipio.");
      return;
    }

    if (!form.primaryPosition) {
      setError("Selecciona tu posición principal.");
      return;
    }

    try {
      setIsSaving(true);

      const response = await fetch("/api/player/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: form.firstName.trim(),
          paternalSurname: form.paternalSurname.trim(),
          maternalSurname: form.maternalSurname.trim() || null,
          birthDate: form.birthDate,
          country: form.country.trim(),
          state: form.state.trim(),
          municipality: form.municipality.trim(),
          primaryPosition: form.primaryPosition,
          secondaryPositions,
          dominantFoot: form.dominantFoot || null,
          heightCm: form.heightCm ? Number(form.heightCm) : null,
          weightKg: form.weightKg ? Number(form.weightKg) : null,
          category: form.category.trim() || null,
          currentClub: form.currentClub.trim() || null,
          bio: form.bio.trim() || null,
          available: form.available,
          showMunicipality: form.showMunicipality,
        }),
      });

      const data = (await response.json()) as ProfileApiResponse;

      if (!response.ok || !data.ok) {
        setError(data.message ?? "No fue posible guardar los cambios.");
        return;
      }

      setSaved(true);

      window.setTimeout(() => {
        router.push("/jugador/perfil");
        router.refresh();
      }, 600);
    } catch (requestError) {
      console.error("Error guardando perfil:", requestError);
      setError("No pudimos conectar con el servidor. Inténtalo nuevamente.");
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-white/10 bg-[#101411] p-8">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-lime-400">
          Editar perfil
        </p>

        <h1 className="mt-3 text-3xl font-black text-white">
          Cargando tu información...
        </h1>

        <p className="mt-3 text-sm text-zinc-500">
          Estamos recuperando tus datos desde Talento de Llano.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <section className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <Link
            href="/jugador/perfil"
            className="text-sm font-bold text-zinc-500 transition hover:text-lime-400"
          >
            ← Volver a mi perfil
          </Link>

          <p className="mt-6 text-sm font-black uppercase tracking-[0.22em] text-lime-400">
            Editar perfil
          </p>

          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Actualiza tu perfil deportivo
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400 sm:text-base">
            Los cambios que guardes aquí se almacenarán en PostgreSQL.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/jugador/perfil"
            className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-white/10"
          >
            Cancelar
          </Link>

          <button
            type="submit"
            disabled={isSaving}
            className="rounded-xl bg-lime-400 px-6 py-3 text-sm font-black text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving
              ? "Guardando..."
              : saved
                ? "Cambios guardados ✓"
                : "Guardar cambios"}
          </button>
        </div>
      </section>

      {error && (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4">
          <p className="text-sm font-semibold text-red-300">{error}</p>
        </div>
      )}

      <section className="grid gap-5 xl:grid-cols-[360px_1fr]">
        <div className="rounded-3xl border border-white/10 bg-[#101411] p-6">
          <h2 className="text-lg font-black text-white">Foto de perfil</h2>

          <p className="mt-2 text-sm leading-6 text-zinc-500">
            La carga de fotografías se conectará en el módulo de archivos.
          </p>

          <div className="mt-7 flex flex-col items-center">
            <div className="flex h-36 w-36 items-center justify-center rounded-3xl border-4 border-[#080b0a] bg-lime-400 text-4xl font-black text-black">
              {initials}
            </div>

            <button
              type="button"
              disabled
              className="mt-5 cursor-not-allowed rounded-xl border border-white/10 px-5 py-3 text-sm font-black text-zinc-600"
            >
              Cambiar fotografía
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-lime-400/15 bg-lime-400/5 p-6 sm:p-8">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-400">
            Recomendación
          </p>

          <h2 className="mt-3 text-xl font-black text-white">
            Tu perfil es tu presentación deportiva
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            Mantén tus datos y trayectoria actualizados para que un visor pueda entender mejor tu perfil.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Tip text="Información deportiva actualizada" />
            <Tip text="Datos personales correctos" />
            <Tip text="Trayectoria verificable" />
            <Tip text="Disponibilidad actualizada" />
          </div>
        </div>
      </section>

      <EditorSection
        title="Información personal"
        description="Datos básicos asociados a tu identidad."
      >
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <Field label="Nombre">
            <input
              className="input"
              value={form.firstName}
              maxLength={50}
              onChange={(event) =>
                updateField("firstName", event.target.value)
              }
            />
          </Field>

          <Field label="Apellido paterno">
            <input
              className="input"
              value={form.paternalSurname}
              maxLength={50}
              onChange={(event) =>
                updateField("paternalSurname", event.target.value)
              }
            />
          </Field>

          <Field label="Apellido materno">
            <input
              className="input"
              value={form.maternalSurname}
              maxLength={50}
              onChange={(event) =>
                updateField("maternalSurname", event.target.value)
              }
            />
          </Field>

          <Field label="Fecha de nacimiento">
            <input
              type="date"
              className="input"
              value={form.birthDate}
              onChange={(event) =>
                updateField("birthDate", event.target.value)
              }
            />
          </Field>

          <Field label="País">
            <input
              className="input"
              value={form.country}
              maxLength={80}
              onChange={(event) =>
                updateField("country", event.target.value)
              }
            />
          </Field>

          <Field label="Estado">
            <input
              className="input"
              value={form.state}
              maxLength={80}
              onChange={(event) =>
                updateField("state", event.target.value)
              }
            />
          </Field>

          <Field label="Municipio">
            <input
              className="input"
              value={form.municipality}
              maxLength={100}
              onChange={(event) =>
                updateField("municipality", event.target.value)
              }
            />
          </Field>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#080b0a] p-5">
          <div className="flex items-center justify-between gap-5">
            <div>
              <p className="text-sm font-black text-white">
                Mostrar municipio en mi perfil
              </p>
              <p className="mt-1 text-xs leading-5 text-zinc-500">
                Tu estado puede seguir visible aunque ocultes el municipio.
              </p>
            </div>

            <Switch
              checked={form.showMunicipality}
              onChange={(value) =>
                updateField("showMunicipality", value)
              }
            />
          </div>
        </div>
      </EditorSection>

      <EditorSection
        title="Datos deportivos"
        description="Información utilizada para búsquedas, recomendaciones y visorías."
      >
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <Field label="Posición principal">
            <select
              className="input"
              value={form.primaryPosition}
              onChange={(event) =>
                changePrimaryPosition(event.target.value)
              }
            >
              {positions.map((position) => (
                <option key={position.value} value={position.value}>
                  {position.label}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Pierna hábil">
            <select
              className="input"
              value={form.dominantFoot}
              onChange={(event) =>
                updateField("dominantFoot", event.target.value)
              }
            >
              <option value="">No registrada</option>
              <option value="RIGHT">Derecha</option>
              <option value="LEFT">Izquierda</option>
              <option value="BOTH">Ambas</option>
            </select>
          </Field>

          <Field label="Estatura">
            <div className="relative">
              <input
                type="number"
                min="120"
                max="230"
                className="input pr-14"
                value={form.heightCm}
                onChange={(event) =>
                  updateField("heightCm", event.target.value)
                }
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-zinc-600">
                cm
              </span>
            </div>
          </Field>

          <Field label="Peso">
            <div className="relative">
              <input
                type="number"
                min="30"
                max="200"
                className="input pr-14"
                value={form.weightKg}
                onChange={(event) =>
                  updateField("weightKg", event.target.value)
                }
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-zinc-600">
                kg
              </span>
            </div>
          </Field>

          <Field label="Categoría">
            <select
              className="input"
              value={form.category}
              onChange={(event) =>
                updateField("category", event.target.value)
              }
            >
              <option value="">No registrada</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Equipo actual">
            <input
              className="input"
              value={form.currentClub}
              maxLength={120}
              placeholder="Ej. Academia Vallarta"
              onChange={(event) =>
                updateField("currentClub", event.target.value)
              }
            />
          </Field>
        </div>

        <div className="mt-7">
          <p className="text-sm font-black text-white">
            Posiciones secundarias
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {positions.map((position) => {
              const selected = secondaryPositions.includes(position.value);
              const disabled = position.value === form.primaryPosition;

              return (
                <button
                  key={position.value}
                  type="button"
                  onClick={() =>
                    toggleSecondaryPosition(position.value)
                  }
                  disabled={disabled}
                  className={`rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                    selected
                      ? "border-lime-400/30 bg-lime-400/10 text-lime-400"
                      : "border-white/10 bg-white/5 text-zinc-500 hover:text-white"
                  } ${disabled ? "cursor-not-allowed opacity-30" : ""}`}
                >
                  {selected && "✓ "}
                  {position.label}
                </button>
              );
            })}
          </div>
        </div>
      </EditorSection>

      <EditorSection
        title="Sobre mí"
        description="Una breve presentación deportiva para clubes y visores."
      >
        <Field label="Biografía deportiva">
          <textarea
            rows={6}
            maxLength={600}
            value={form.bio}
            onChange={(event) =>
              updateField("bio", event.target.value)
            }
            className="w-full resize-none rounded-xl border border-white/10 bg-white/4 p-4 text-sm leading-6 text-white outline-none transition placeholder:text-zinc-600 focus:border-lime-400"
            placeholder="Describe brevemente tu estilo de juego, fortalezas y objetivos deportivos."
          />
        </Field>

        <div className="mt-3 flex justify-between gap-4 text-xs text-zinc-600">
          <span>Evita incluir teléfonos, correos o datos personales.</span>
          <span>{form.bio.length}/600</span>
        </div>
      </EditorSection>

      <EditorSection
        title="Disponibilidad"
        description="Indica si actualmente estás abierto a recibir oportunidades."
      >
        <div className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#080b0a] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <p className="font-black text-white">
                Disponible para oportunidades
              </p>

              {form.available && (
                <span className="rounded-full border border-lime-400/20 bg-lime-400/10 px-3 py-1 text-[10px] font-black uppercase text-lime-400">
                  Disponible
                </span>
              )}
            </div>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
              Clubes y visores podrán identificar que estás abierto a nuevos procesos deportivos.
            </p>
          </div>

          <Switch
            checked={form.available}
            onChange={(value) =>
              updateField("available", value)
            }
          />
        </div>
      </EditorSection>

      <EditorSection
        title="Trayectoria deportiva"
        description="Agrega equipos, academias y experiencia competitiva. Cada experiencia se guarda de forma independiente."
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={addCareer}
            className="rounded-xl border border-lime-400/30 bg-lime-400/5 px-5 py-3 text-sm font-black text-lime-400 transition hover:bg-lime-400 hover:text-black"
          >
            + Agregar experiencia
          </button>
        </div>

        {careers.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-white/10 bg-[#080b0a] p-8 text-center">
            <p className="font-black text-white">
              Aún no tienes trayectoria registrada
            </p>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-zinc-500">
              Agrega tu primer equipo, academia o experiencia competitiva.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {careers.map((career) => (
              <CareerEditor
                key={career.id}
                career={career}
                onChange={(changes) =>
                  updateCareer(career.id, changes)
                }
                onSave={() => saveCareer(career)}
                onDelete={() => deleteCareer(career)}
              />
            ))}
          </div>
        )}
      </EditorSection>

      <section className="sticky bottom-4 z-20 rounded-2xl border border-white/10 bg-[#101411]/95 p-4 shadow-2xl backdrop-blur-lg">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-black text-white">
              {saved
                ? "Cambios del perfil guardados correctamente ✓"
                : "¿Terminaste de editar tu perfil?"}
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              El perfil se guarda con este botón. La trayectoria se guarda desde cada tarjeta.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/jugador/perfil"
              className="rounded-xl border border-white/10 px-5 py-3 text-center text-sm font-bold text-zinc-300 transition hover:bg-white/5"
            >
              Cancelar
            </Link>

            <button
              type="submit"
              disabled={isSaving}
              className="rounded-xl bg-lime-400 px-6 py-3 text-sm font-black text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving
                ? "Guardando..."
                : saved
                  ? "Guardado ✓"
                  : "Guardar cambios"}
            </button>
          </div>
        </div>
      </section>
    </form>
  );
}

function CareerEditor({
  career,
  onChange,
  onSave,
  onDelete,
}: {
  career: CareerItem;
  onChange: (changes: Partial<CareerItem>) => void;
  onSave: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#080b0a] p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-black text-white">
            {career.isNew
              ? "Nueva experiencia"
              : career.teamName || "Experiencia deportiva"}
          </p>

          <p className="mt-1 text-xs text-zinc-600">
            {career.isNew
              ? "Completa los datos y presiona Guardar experiencia."
              : "Puedes modificar estos datos y volver a guardarlos."}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            disabled={career.isSaving}
            onClick={onDelete}
            className="rounded-xl border border-red-500/20 px-4 py-2 text-xs font-black text-red-300 transition hover:bg-red-500/10 disabled:opacity-50"
          >
            Eliminar
          </button>

          <button
            type="button"
            disabled={career.isSaving}
            onClick={onSave}
            className="rounded-xl bg-lime-400 px-4 py-2 text-xs font-black text-black transition hover:bg-lime-300 disabled:opacity-50"
          >
            {career.isSaving
              ? "Guardando..."
              : "Guardar experiencia"}
          </button>
        </div>
      </div>

      {career.error && (
        <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3">
          <p className="text-xs font-semibold text-red-300">
            {career.error}
          </p>
        </div>
      )}

      <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <Field label="Equipo / Academia">
          <input
            className="input"
            value={career.teamName}
            maxLength={120}
            placeholder="Ej. Academia Vallarta"
            onChange={(event) =>
              onChange({ teamName: event.target.value })
            }
          />
        </Field>

        <Field label="Categoría">
          <input
            className="input"
            value={career.category}
            maxLength={50}
            placeholder="Ej. Sub-20"
            onChange={(event) =>
              onChange({ category: event.target.value })
            }
          />
        </Field>

        <Field label="Posición">
          <select
            className="input"
            value={career.position}
            onChange={(event) =>
              onChange({ position: event.target.value })
            }
          >
            <option value="">No especificada</option>
            {positions.map((position) => (
              <option key={position.value} value={position.value}>
                {position.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Desde">
          <input
            type="number"
            min="1950"
            max={new Date().getFullYear() + 1}
            className="input"
            value={career.startYear}
            onChange={(event) =>
              onChange({ startYear: event.target.value })
            }
          />
        </Field>

        <Field label="Hasta">
          <input
            type="number"
            min="1950"
            max={new Date().getFullYear() + 1}
            disabled={career.current}
            className="input disabled:cursor-not-allowed disabled:opacity-40"
            value={career.endYear}
            placeholder={career.current ? "Actual" : "2026"}
            onChange={(event) =>
              onChange({ endYear: event.target.value })
            }
          />
        </Field>

        <div className="sm:col-span-2 xl:col-span-3">
          <Field label="Descripción">
            <textarea
              rows={3}
              maxLength={500}
              value={career.description}
              onChange={(event) =>
                onChange({ description: event.target.value })
              }
              className="w-full resize-none rounded-xl border border-white/10 bg-white/4 p-4 text-sm leading-6 text-white outline-none transition placeholder:text-zinc-600 focus:border-lime-400"
              placeholder="Ej. Liga regional, torneos disputados, logros o funciones dentro del equipo."
            />
          </Field>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-5 rounded-xl border border-white/10 bg-white/3 p-4">
        <div>
          <p className="text-sm font-black text-white">
            Actualmente pertenezco a este equipo
          </p>
          <p className="mt-1 text-xs text-zinc-600">
            Si está activado, el año final se guardará vacío.
          </p>
        </div>

        <Switch
          checked={career.current}
          onChange={(value) =>
            onChange({
              current: value,
              endYear: value ? "" : career.endYear,
            })
          }
        />
      </div>
    </div>
  );
}

function EditorSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-white/10 bg-[#101411] p-6 sm:p-8">
      <div className="border-b border-white/10 pb-6">
        <h2 className="text-xl font-black text-white">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-zinc-500">
          {description}
        </p>
      </div>

      <div className="pt-6">{children}</div>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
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

function Switch({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-12 shrink-0 rounded-full transition ${
        checked ? "bg-lime-400" : "bg-white/10"
      }`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );
}

function Tip({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-lime-400/10 bg-[#080b0a]/50 p-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime-400/10 text-[10px] font-black text-lime-400">
        ✓
      </span>

      <p className="text-xs font-semibold text-zinc-400">{text}</p>
    </div>
  );
}
