"use client";

import Link from "next/link";
import { useState } from "react";
import AuthHeader from "@/components/auth/AuthHeader";

const mexicanStates = [
  "Aguascalientes",
  "Baja California",
  "Baja California Sur",
  "Campeche",
  "Chiapas",
  "Chihuahua",
  "Ciudad de México",
  "Coahuila",
  "Colima",
  "Durango",
  "Estado de México",
  "Guanajuato",
  "Guerrero",
  "Hidalgo",
  "Jalisco",
  "Michoacán",
  "Morelos",
  "Nayarit",
  "Nuevo León",
  "Oaxaca",
  "Puebla",
  "Querétaro",
  "Quintana Roo",
  "San Luis Potosí",
  "Sinaloa",
  "Sonora",
  "Tabasco",
  "Tamaulipas",
  "Tlaxcala",
  "Veracruz",
  "Yucatán",
  "Zacatecas",
];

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

type FormData = {
  firstName: string;
  paternalLastName: string;
  maternalLastName: string;
  birthDate: string;
  country: string;
  state: string;
  municipality: string;

  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
  acceptPrivacy: boolean;

  primaryPosition: string;
  secondaryPositions: string[];
  dominantFoot: string;
  height: string;
  currentClub: string;
  category: string;
};

export default function PlayerRegisterPage() {
  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    paternalLastName: "",
    maternalLastName: "",
    birthDate: "",
    country: "México",
    state: "",
    municipality: "",

    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
    acceptPrivacy: false,

    primaryPosition: "",
    secondaryPositions: [],
    dominantFoot: "",
    height: "",
    currentClub: "",
    category: "",
  });

  function updateField<K extends keyof FormData>(
    field: K,
    value: FormData[K]
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
  }

  function calculateAge(date: string) {
    if (!date) return 0;

    const birthDate = new Date(`${date}T00:00:00`);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 &&
        today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  }

  function validateStepOne() {
    if (
      !formData.firstName.trim() ||
      !formData.paternalLastName.trim() ||
      !formData.birthDate ||
      !formData.state ||
      !formData.municipality.trim()
    ) {
      setError("Completa todos los campos obligatorios.");
      return false;
    }

    const age = calculateAge(formData.birthDate);

    if (age < 18) {
      setError(
        "Este registro es únicamente para jugadores mayores de 18 años. Si eres menor, tu padre, madre o tutor debe crear la cuenta."
      );
      return false;
    }

    return true;
  }

  function validateStepTwo() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      setError("Ingresa un correo electrónico válido.");
      return false;
    }

    if (formData.password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return false;
    }

    if (!/[A-Z]/.test(formData.password)) {
      setError("La contraseña debe incluir al menos una letra mayúscula.");
      return false;
    }

    if (!/[0-9]/.test(formData.password)) {
      setError("La contraseña debe incluir al menos un número.");
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return false;
    }

    if (!formData.acceptTerms || !formData.acceptPrivacy) {
      setError(
        "Debes aceptar los Términos y Condiciones y confirmar que leíste el Aviso de Privacidad."
      );
      return false;
    }

    return true;
  }

  function validateStepThree() {
    if (
      !formData.primaryPosition ||
      !formData.dominantFoot ||
      !formData.height
    ) {
      setError("Completa los datos deportivos obligatorios.");
      return false;
    }

    const height = Number(formData.height);

    if (height < 1.2 || height > 2.3) {
      setError("Ingresa una estatura válida en metros.");
      return false;
    }

    return true;
  }

  function nextStep() {
    let valid = false;

    if (step === 1) {
      valid = validateStepOne();
    }

    if (step === 2) {
      valid = validateStepTwo();
    }

    if (!valid) return;

    setError("");
    setStep((current) => current + 1);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function previousStep() {
    setError("");
    setStep((current) => current - 1);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function toggleSecondaryPosition(position: string) {
    if (position === formData.primaryPosition) {
      return;
    }

    setFormData((previous) => {
      const alreadySelected =
        previous.secondaryPositions.includes(position);

      return {
        ...previous,
        secondaryPositions: alreadySelected
          ? previous.secondaryPositions.filter(
              (selected) => selected !== position
            )
          : [...previous.secondaryPositions, position],
      };
    });
  }

  async function submitRegistration() {
    if (!validateStepThree() || isSubmitting) return;

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/register/player", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          paternalSurname: formData.paternalLastName.trim(),
          maternalSurname: formData.maternalLastName.trim(),
          birthDate: formData.birthDate,
          country: formData.country,
          state: formData.state,
          municipality: formData.municipality.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
          password: formData.password,
          primaryPosition: formData.primaryPosition,
          secondaryPositions: formData.secondaryPositions,
          dominantFoot: formData.dominantFoot,
          heightCm: Math.round(Number(formData.height) * 100),
          currentClub: formData.currentClub.trim(),
          category: formData.category.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(
          result?.message ??
            "No pudimos crear la cuenta. Revisa los datos e inténtalo nuevamente."
        );
        return;
      }

      setCompleted(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (registrationError) {
      console.error("Error al registrar jugador:", registrationError);

      setError(
        "No pudimos conectar con el servidor. Verifica tu conexión e inténtalo nuevamente."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (completed) {
    return (
      <main className="relative min-h-dvh bg-[#080b0a] text-white">
        <AuthHeader />

        <div className="absolute left-1/2 top-20 h-125 w-125 -translate-x-1/2 rounded-full bg-lime-400/8 blur-[150px]" />

        <section className="relative mx-auto flex min-h-dvh max-w-3xl items-center px-6 pb-16 pt-32">
          <div className="w-full rounded-4xl border border-white/10 bg-[#101411] p-8 text-center shadow-2xl shadow-black/40 sm:p-12">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-lime-400 text-3xl font-black text-black">
              ✓
            </div>

            <p className="mt-8 text-sm font-black uppercase tracking-[0.25em] text-lime-400">
              Registro completado
            </p>

            <h1 className="mt-4 text-4xl font-black text-white sm:text-5xl">
              Tu cuenta está lista.
            </h1>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-zinc-400">
              Tu cuenta y tu perfil deportivo inicial fueron guardados
              correctamente. El siguiente paso será conectar el inicio de
              sesión real para acceder a tu dashboard.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 text-left">
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                Jugador
              </p>

              <p className="mt-2 text-lg font-bold text-white">
                {formData.firstName} {formData.paternalLastName}
              </p>

              <p className="mt-1 text-sm text-zinc-400">
                {formData.primaryPosition} · {formData.state}, México
              </p>
            </div>

            <p className="mt-8 text-sm text-zinc-500">
              El correo de verificación se integrará en una siguiente etapa.
              Tu registro ya está almacenado en la base de datos.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/login"
                className="inline-flex justify-center rounded-xl bg-lime-400 px-7 py-3.5 font-black text-black transition hover:bg-lime-300"
              >
                Ir al inicio de sesión
              </Link>

              <Link
                href="/"
                className="inline-flex justify-center rounded-xl border border-white/10 bg-white/5 px-7 py-3.5 font-bold text-white transition hover:bg-white/10"
              >
                Volver al inicio
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#080b0a] text-white">
      <AuthHeader />

      {/* Fondo */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-125 w-125 -translate-x-1/2 rounded-full bg-lime-400/6 blur-[150px]" />
      </div>

      <section className="relative mx-auto max-w-5xl px-6 pb-20 pt-32 lg:px-8">
        {/* Volver */}
        <Link
          href="/registro"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 transition hover:text-white"
        >
          ← Volver a tipos de cuenta
        </Link>

        {/* Cabecera */}
        <div className="mt-10">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-lime-400">
            Registro de jugador
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Construye tu identidad
            <span className="block text-lime-400">deportiva.</span>
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-zinc-400">
            Este registro es para jugadores de 18 años o más. Solo pediremos
            la información necesaria para crear tu cuenta y comenzar tu perfil.
          </p>
        </div>

        {/* Progreso */}
        <div className="mt-12 grid grid-cols-3 gap-3">
          {[
            ["01", "Datos personales"],
            ["02", "Tu cuenta"],
            ["03", "Perfil deportivo"],
          ].map(([number, title], index) => {
            const stepNumber = index + 1;
            const active = step === stepNumber;
            const completedStep = step > stepNumber;

            return (
              <div key={number}>
                <div
                  className={`h-1 rounded-full ${
                    active || completedStep
                      ? "bg-lime-400"
                      : "bg-white/10"
                  }`}
                />

                <div className="mt-3">
                  <p
                    className={`text-xs font-black ${
                      active || completedStep
                        ? "text-lime-400"
                        : "text-zinc-600"
                    }`}
                  >
                    {number}
                  </p>

                  <p
                    className={`mt-1 hidden text-sm font-bold sm:block ${
                      active ? "text-white" : "text-zinc-500"
                    }`}
                  >
                    {title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Formulario */}
        <div className="mt-10 rounded-4xl border border-white/10 bg-[#101411] p-6 shadow-2xl shadow-black/30 sm:p-8 lg:p-10">
          {/* =========================
              PASO 1
          ========================== */}
          {step === 1 && (
            <>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500">
                  Paso 1 de 3
                </p>

                <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">
                  Datos personales
                </h2>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  Estos datos nos permiten identificar tu cuenta y mostrar
                  solamente la información deportiva necesaria.
                </p>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field label="Nombre(s)" required>
                  <input
                    value={formData.firstName}
                    onChange={(event) =>
                      updateField("firstName", event.target.value)
                    }
                    className="input"
                    placeholder="Ej. Juan Carlos"
                  />
                </Field>

                <Field label="Primer apellido" required>
                  <input
                    value={formData.paternalLastName}
                    onChange={(event) =>
                      updateField(
                        "paternalLastName",
                        event.target.value
                      )
                    }
                    className="input"
                    placeholder="Ej. Pérez"
                  />
                </Field>

                <Field label="Segundo apellido" optional>
                  <input
                    value={formData.maternalLastName}
                    onChange={(event) =>
                      updateField(
                        "maternalLastName",
                        event.target.value
                      )
                    }
                    className="input"
                    placeholder="Ej. García"
                  />
                </Field>

                <Field
                  label="Fecha de nacimiento"
                  required
                  note="Tu fecha exacta no será pública."
                >
                  <input
                    type="date"
                    value={formData.birthDate}
                    onChange={(event) =>
                      updateField("birthDate", event.target.value)
                    }
                    className="input"
                  />
                </Field>

                <Field label="País" required>
                  <select
                    value={formData.country}
                    onChange={(event) =>
                      updateField("country", event.target.value)
                    }
                    className="input"
                  >
                    <option value="México">México</option>
                  </select>
                </Field>

                <Field
                  label="Estado"
                  required
                  note="Puede mostrarse en tu perfil deportivo."
                >
                  <select
                    value={formData.state}
                    onChange={(event) =>
                      updateField("state", event.target.value)
                    }
                    className="input"
                  >
                    <option value="">Selecciona un estado</option>

                    {mexicanStates.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field
                  label="Municipio"
                  required
                  note="La visibilidad podrá configurarse después."
                >
                  <input
                    value={formData.municipality}
                    onChange={(event) =>
                      updateField(
                        "municipality",
                        event.target.value
                      )
                    }
                    className="input"
                    placeholder="Ej. Zapopan"
                  />
                </Field>
              </div>
            </>
          )}

          {/* =========================
              PASO 2
          ========================== */}
          {step === 2 && (
            <>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500">
                  Paso 2 de 3
                </p>

                <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">
                  Crea tu cuenta
                </h2>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  Tu correo y teléfono son privados y no aparecerán
                  públicamente en tu perfil.
                </p>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field
                  label="Correo electrónico"
                  required
                  note="Privado"
                >
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(event) =>
                      updateField("email", event.target.value)
                    }
                    className="input"
                    placeholder="tu@correo.com"
                  />
                </Field>

                <Field
                  label="Teléfono"
                  optional
                  note="Privado. Podrá utilizarse para seguridad."
                >
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(event) =>
                      updateField("phone", event.target.value)
                    }
                    className="input"
                    placeholder="Ej. 322 123 4567"
                  />
                </Field>

                <Field label="Contraseña" required>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(event) =>
                      updateField("password", event.target.value)
                    }
                    className="input"
                    placeholder="Mínimo 8 caracteres"
                  />
                </Field>

                <Field label="Confirmar contraseña" required>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(event) =>
                      updateField(
                        "confirmPassword",
                        event.target.value
                      )
                    }
                    className="input"
                    placeholder="Repite tu contraseña"
                  />
                </Field>
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="font-bold text-white">
                  Tu contraseña debe incluir:
                </p>

                <div className="mt-4 grid gap-3 text-sm text-zinc-400 sm:grid-cols-3">
                  <PasswordRequirement
                    valid={formData.password.length >= 8}
                    text="8 caracteres"
                  />

                  <PasswordRequirement
                    valid={/[A-Z]/.test(formData.password)}
                    text="Una mayúscula"
                  />

                  <PasswordRequirement
                    valid={/[0-9]/.test(formData.password)}
                    text="Un número"
                  />
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={formData.acceptTerms}
                    onChange={(event) =>
                      updateField(
                        "acceptTerms",
                        event.target.checked
                      )
                    }
                    className="mt-1 h-4 w-4 accent-lime-400"
                  />

                  <span className="text-sm leading-6 text-zinc-400">
                    Acepto los{" "}
                    <span className="font-semibold text-white">
                      Términos y Condiciones
                    </span>
                    . <span className="text-lime-400">*</span>
                  </span>
                </label>

                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={formData.acceptPrivacy}
                    onChange={(event) =>
                      updateField(
                        "acceptPrivacy",
                        event.target.checked
                      )
                    }
                    className="mt-1 h-4 w-4 accent-lime-400"
                  />

                  <span className="text-sm leading-6 text-zinc-400">
                    Confirmo que he leído el{" "}
                    <span className="font-semibold text-white">
                      Aviso de Privacidad
                    </span>
                    . <span className="text-lime-400">*</span>
                  </span>
                </label>
              </div>
            </>
          )}

          {/* =========================
              PASO 3
          ========================== */}
          {step === 3 && (
            <>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500">
                  Paso 3 de 3
                </p>

                <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">
                  Perfil deportivo inicial
                </h2>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  No necesitas completar todo tu historial ahora. Solo
                  necesitamos los datos básicos para comenzar tu perfil.
                </p>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field label="Posición principal" required>
                  <select
                    value={formData.primaryPosition}
                    onChange={(event) => {
                      updateField(
                        "primaryPosition",
                        event.target.value
                      );

                      setFormData((previous) => ({
                        ...previous,
                        primaryPosition: event.target.value,
                        secondaryPositions:
                          previous.secondaryPositions.filter(
                            (position) =>
                              position !== event.target.value
                          ),
                      }));
                    }}
                    className="input"
                  >
                    <option value="">
                      Selecciona tu posición
                    </option>

                    {positions.map((position) => (
                      <option key={position} value={position}>
                        {position}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Pierna hábil" required>
                  <select
                    value={formData.dominantFoot}
                    onChange={(event) =>
                      updateField(
                        "dominantFoot",
                        event.target.value
                      )
                    }
                    className="input"
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="Derecha">Derecha</option>
                    <option value="Izquierda">Izquierda</option>
                    <option value="Ambas">Ambas</option>
                  </select>
                </Field>

                <Field
                  label="Estatura"
                  required
                  note="En metros. Ej. 1.82"
                >
                  <input
                    type="number"
                    min="1.2"
                    max="2.3"
                    step="0.01"
                    value={formData.height}
                    onChange={(event) =>
                      updateField("height", event.target.value)
                    }
                    className="input"
                    placeholder="1.82"
                  />
                </Field>

                <Field label="Equipo o academia actual" optional>
                  <input
                    value={formData.currentClub}
                    onChange={(event) =>
                      updateField(
                        "currentClub",
                        event.target.value
                      )
                    }
                    className="input"
                    placeholder="Ej. Academia Vallarta"
                  />
                </Field>

                <Field label="Categoría actual" optional>
                  <input
                    value={formData.category}
                    onChange={(event) =>
                      updateField("category", event.target.value)
                    }
                    className="input"
                    placeholder="Ej. Sub-20, Primera, Amateur..."
                  />
                </Field>
              </div>

              {/* Posiciones secundarias */}
              <div className="mt-8">
                <div>
                  <p className="font-bold text-white">
                    Posiciones secundarias
                  </p>

                  <p className="mt-1 text-sm text-zinc-500">
                    Opcional. Selecciona todas las posiciones que también
                    puedes jugar.
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {positions
                    .filter(
                      (position) =>
                        position !== formData.primaryPosition
                    )
                    .map((position) => {
                      const selected =
                        formData.secondaryPositions.includes(
                          position
                        );

                      return (
                        <button
                          key={position}
                          type="button"
                          onClick={() =>
                            toggleSecondaryPosition(position)
                          }
                          className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                            selected
                              ? "border-lime-400 bg-lime-400 text-black"
                              : "border-white/10 bg-white/5 text-zinc-400 hover:border-white/20 hover:text-white"
                          }`}
                        >
                          {selected ? "✓ " : ""}
                          {position}
                        </button>
                      );
                    })}
                </div>
              </div>

              {/* Próximamente */}
              <div className="mt-8 rounded-2xl border border-lime-400/15 bg-lime-400/5 p-5">
                <p className="font-bold text-white">
                  Después podrás completar tu perfil.
                </p>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  Foto, videos, peso, trayectoria, logros, descripción
                  deportiva y disponibilidad para visorías se agregarán desde
                  tu perfil después de crear la cuenta.
                </p>
              </div>
            </>
          )}

          {/* ERROR */}
          {error && (
            <div className="mt-8 rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4">
              <p className="text-sm font-semibold text-red-300">
                {error}
              </p>
            </div>
          )}

          {/* BOTONES */}
          <div className="mt-10 flex flex-col-reverse gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={previousStep}
                className="rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                ← Anterior
              </button>
            ) : (
              <span />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="rounded-xl bg-lime-400 px-7 py-3.5 text-sm font-black text-black transition hover:bg-lime-300"
              >
                Continuar →
              </button>
            ) : (
              <button
                type="button"
                onClick={submitRegistration}
                disabled={isSubmitting}
                className="rounded-xl bg-lime-400 px-7 py-3.5 text-sm font-black text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Creando cuenta..." : "Crear cuenta"}
              </button>
            )}
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-zinc-500">
          ¿Ya tienes una cuenta?{" "}
          <Link
            href="/login"
            className="font-bold text-lime-400 hover:text-lime-300"
          >
            Inicia sesión
          </Link>
        </p>
      </section>
    </main>
  );
}

function Field({
  label,
  required,
  optional,
  note,
  children,
}: {
  label: string;
  required?: boolean;
  optional?: boolean;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-2 flex items-center gap-2">
        <span className="text-sm font-bold text-zinc-200">
          {label}
        </span>

        {required && (
          <span className="text-xs font-bold text-lime-400">
            *
          </span>
        )}

        {optional && (
          <span className="text-xs text-zinc-600">
            Opcional
          </span>
        )}
      </div>

      {children}

      {note && (
        <p className="mt-2 text-xs leading-5 text-zinc-600">
          {note}
        </p>
      )}
    </label>
  );
}

function PasswordRequirement({
  valid,
  text,
}: {
  valid: boolean;
  text: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`flex h-5 w-5 items-center justify-center rounded-full text-xs font-black ${
          valid
            ? "bg-lime-400 text-black"
            : "bg-white/10 text-zinc-600"
        }`}
      >
        ✓
      </span>

      <span className={valid ? "text-zinc-300" : ""}>
        {text}
      </span>
    </div>
  );
}