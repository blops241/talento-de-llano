"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

const positions = [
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
];

const categories = [
  "Sub-15",
  "Sub-17",
  "Sub-20",
  "Sub-23",
  "Libre",
];

export default function EditPlayerProfilePage() {
  const [saved, setSaved] = useState(false);

  const [available, setAvailable] = useState(true);

  const [showMunicipality, setShowMunicipality] =
    useState(true);

  const [secondaryPositions, setSecondaryPositions] =
    useState<string[]>([
      "Extremo izquierdo",
      "Extremo derecho",
    ]);

  function toggleSecondaryPosition(position: string) {
    setSecondaryPositions((current) =>
      current.includes(position)
        ? current.filter((item) => item !== position)
        : [...current, position]
    );
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    setSaved(true);

    window.setTimeout(() => {
      setSaved(false);
    }, 2500);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      {/* HEADER */}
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
            Mantén tu información actualizada para que
            clubes y visores puedan conocerte mejor.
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
            className="rounded-xl bg-lime-400 px-6 py-3 text-sm font-black text-black transition hover:bg-lime-300"
          >
            {saved ? "Cambios guardados ✓" : "Guardar cambios"}
          </button>
        </div>
      </section>

      {/* FOTO + RESUMEN */}
      <section className="grid gap-5 xl:grid-cols-[360px_1fr]">
        <div className="rounded-3xl border border-white/10 bg-[#101411] p-6">
          <h2 className="text-lg font-black text-white">
            Foto de perfil
          </h2>

          <p className="mt-2 text-sm leading-6 text-zinc-500">
            Utiliza una fotografía clara donde pueda
            identificarse correctamente tu rostro.
          </p>

          <div className="mt-7 flex flex-col items-center">
            <div className="flex h-36 w-36 items-center justify-center rounded-3xl border-4 border-[#080b0a] bg-lime-400 text-4xl font-black text-black">
              JP
            </div>

            <label className="mt-5 cursor-pointer rounded-xl border border-lime-400/30 px-5 py-3 text-sm font-black text-lime-400 transition hover:bg-lime-400 hover:text-black">
              Cambiar fotografía

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
              />
            </label>

            <p className="mt-3 text-center text-xs leading-5 text-zinc-600">
              JPG, PNG o WebP.
              <br />
              La carga real se conectará después al backend.
            </p>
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
            Los datos deportivos, trayectoria y videos son
            algunos de los elementos que utilizarán los
            visores para comprender tu perfil.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Tip text="Información deportiva actualizada" />
            <Tip text="Foto clara y reciente" />
            <Tip text="Trayectoria verificable" />
            <Tip text="Videos que muestren tu nivel" />
          </div>
        </div>
      </section>

      {/* INFORMACIÓN PERSONAL */}
      <EditorSection
        title="Información personal"
        description="Datos básicos asociados a tu identidad."
      >
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <Field label="Nombre">
            <input
              className="input"
              defaultValue="Juan"
            />
          </Field>

          <Field label="Apellido paterno">
            <input
              className="input"
              defaultValue="Pérez"
            />
          </Field>

          <Field label="Apellido materno">
            <input
              className="input"
              defaultValue="García"
            />
          </Field>

          <Field label="Fecha de nacimiento">
            <input
              type="date"
              className="input"
              defaultValue="2008-03-12"
            />
          </Field>

          <Field label="Estado">
            <select
              className="input"
              defaultValue="Jalisco"
            >
              <option>Jalisco</option>
              <option>Nayarit</option>
              <option>Sinaloa</option>
              <option>Colima</option>
            </select>
          </Field>

          <Field label="Municipio">
            <input
              className="input"
              defaultValue="Puerto Vallarta"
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
                Tu estado puede seguir siendo visible aunque
                ocultes el municipio.
              </p>
            </div>

            <Switch
              checked={showMunicipality}
              onChange={setShowMunicipality}
            />
          </div>
        </div>
      </EditorSection>

      {/* DATOS DEPORTIVOS */}
      <EditorSection
        title="Datos deportivos"
        description="Información utilizada para búsquedas, recomendaciones y visorías."
      >
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <Field label="Posición principal">
            <select
              className="input"
              defaultValue="Delantero centro"
            >
              {positions.map((position) => (
                <option key={position}>
                  {position}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Pierna hábil">
            <select
              className="input"
              defaultValue="Derecha"
            >
              <option>Derecha</option>
              <option>Izquierda</option>
              <option>Ambas</option>
            </select>
          </Field>

          <Field label="Estatura">
            <div className="relative">
              <input
                type="number"
                min="120"
                max="230"
                className="input pr-14"
                defaultValue="182"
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
                defaultValue="76"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-zinc-600">
                kg
              </span>
            </div>
          </Field>

          <Field label="Categoría">
            <select
              className="input"
              defaultValue="Sub-20"
            >
              {categories.map((category) => (
                <option key={category}>
                  {category}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Equipo actual">
            <input
              className="input"
              defaultValue=""
              placeholder="Ej. Academia Vallarta"
            />
          </Field>
        </div>

        <div className="mt-7">
          <p className="text-sm font-black text-white">
            Posiciones secundarias
          </p>

          <p className="mt-1 text-xs text-zinc-500">
            Selecciona las posiciones en las que también
            puedes desempeñarte.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {positions.map((position) => {
              const selected =
                secondaryPositions.includes(position);

              return (
                <button
                  key={position}
                  type="button"
                  onClick={() =>
                    toggleSecondaryPosition(position)
                  }
                  disabled={position === "Delantero centro"}
                  className={`rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                    selected
                      ? "border-lime-400/30 bg-lime-400/10 text-lime-400"
                      : "border-white/10 bg-white/5 text-zinc-500 hover:text-white"
                  } ${
                    position === "Delantero centro"
                      ? "cursor-not-allowed opacity-30"
                      : ""
                  }`}
                >
                  {selected && "✓ "}
                  {position}
                </button>
              );
            })}
          </div>
        </div>
      </EditorSection>

      {/* SOBRE MÍ */}
      <EditorSection
        title="Sobre mí"
        description="Una breve presentación deportiva para clubes y visores."
      >
        <Field label="Biografía deportiva">
          <textarea
            rows={6}
            maxLength={600}
            defaultValue="Delantero con movilidad ofensiva, buen juego entre líneas y capacidad para atacar espacios. Busco continuar desarrollando mi carrera y participar en nuevas oportunidades deportivas."
            className="w-full resize-none rounded-xl border border-white/10 bg-white/4 p-4 text-sm leading-6 text-white outline-none transition placeholder:text-zinc-600 focus:border-lime-400"
          />
        </Field>

        <div className="mt-3 flex justify-between text-xs text-zinc-600">
          <span>
            Evita incluir teléfonos, correos o datos personales.
          </span>

          <span>Máx. 600</span>
        </div>
      </EditorSection>

      {/* DISPONIBILIDAD */}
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

              {available && (
                <span className="rounded-full border border-lime-400/20 bg-lime-400/10 px-3 py-1 text-[10px] font-black uppercase text-lime-400">
                  Disponible
                </span>
              )}
            </div>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
              Clubes y visores podrán identificar que
              actualmente estás abierto a participar en
              nuevos procesos deportivos.
            </p>
          </div>

          <Switch
            checked={available}
            onChange={setAvailable}
          />
        </div>
      </EditorSection>

      {/* TRAYECTORIA */}
      <EditorSection
        title="Trayectoria deportiva"
        description="Equipos, academias y experiencia competitiva."
      >
        <CareerEditor
          team="Academia Vallarta"
          category="Sub-20"
          startYear="2025"
          endYear="2026"
        />

        <CareerEditor
          team="Deportivo Bahía"
          category="Sub-17"
          startYear="2023"
          endYear="2025"
        />

        <button
          type="button"
          className="mt-4 w-full rounded-2xl border border-dashed border-white/10 bg-white/2 py-4 text-sm font-black text-zinc-500 transition hover:border-lime-400/30 hover:text-lime-400"
        >
          + Agregar experiencia deportiva
        </button>
      </EditorSection>

      {/* GUARDAR */}
      <section className="sticky bottom-4 z-20 rounded-2xl border border-white/10 bg-[#101411]/95 p-4 shadow-2xl backdrop-blur-lg">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-black text-white">
              {saved
                ? "Cambios guardados correctamente ✓"
                : "¿Terminaste de editar?"}
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Por ahora los cambios se simulan solamente en
              frontend.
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
              className="rounded-xl bg-lime-400 px-6 py-3 text-sm font-black text-black transition hover:bg-lime-300"
            >
              {saved
                ? "Guardado ✓"
                : "Guardar cambios"}
            </button>
          </div>
        </div>
      </section>
    </form>
  );
}

function EditorSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-white/10 bg-[#101411] p-6 sm:p-8">
      <div className="border-b border-white/10 pb-6">
        <h2 className="text-xl font-black text-white">
          {title}
        </h2>

        <p className="mt-2 text-sm leading-6 text-zinc-500">
          {description}
        </p>
      </div>

      <div className="pt-6">
        {children}
      </div>
    </section>
  );
}

function Field({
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
        checked
          ? "bg-lime-400"
          : "bg-white/10"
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

function Tip({
  text,
}: {
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-lime-400/10 bg-[#080b0a]/50 p-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime-400/10 text-[10px] font-black text-lime-400">
        ✓
      </span>

      <p className="text-xs font-semibold text-zinc-400">
        {text}
      </p>
    </div>
  );
}

function CareerEditor({
  team,
  category,
  startYear,
  endYear,
}: {
  team: string;
  category: string;
  startYear: string;
  endYear: string;
}) {
  return (
    <div className="mb-4 rounded-2xl border border-white/10 bg-[#080b0a] p-5 last:mb-0">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <Field label="Equipo / Academia">
          <input
            className="input"
            defaultValue={team}
          />
        </Field>

        <Field label="Categoría">
          <input
            className="input"
            defaultValue={category}
          />
        </Field>

        <Field label="Desde">
          <input
            type="number"
            className="input"
            defaultValue={startYear}
          />
        </Field>

        <Field label="Hasta">
          <input
            type="number"
            className="input"
            defaultValue={endYear}
          />
        </Field>
      </div>

      <div className="mt-5 flex justify-end">
        <button
          type="button"
          className="text-xs font-bold text-zinc-600 transition hover:text-red-300"
        >
          Eliminar experiencia
        </button>
      </div>
    </div>
  );
}