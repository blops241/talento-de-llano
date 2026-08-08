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

const organizationTypes = [
  "Club profesional",
  "Club semiprofesional",
  "Academia de fútbol",
  "Escuela de fútbol",
  "Agencia / representación deportiva",
  "Liga",
  "Federación / asociación",
  "Universidad",
  "Otra institución deportiva",
];

const scoutRoles = [
  "Visor / Scout",
  "Jefe de scouting",
  "Director deportivo",
  "Coordinador deportivo",
  "Entrenador",
  "Auxiliar técnico",
  "Responsable de fuerzas básicas",
  "Reclutador deportivo",
  "Otro",
];

type FormData = {
  firstName: string;
  paternalLastName: string;
  maternalLastName: string;
  birthDate: string;

  email: string;
  phone: string;
  password: string;
  confirmPassword: string;

  acceptTerms: boolean;
  acceptPrivacy: boolean;
  confirmAdult: boolean;

  organizationName: string;
  organizationType: string;
  role: string;
  customRole: string;
  institutionalEmail: string;
  country: string;
  state: string;
  municipality: string;
  website: string;
  experienceYears: string;
  professionalBio: string;

  confirmProfessionalInfo: boolean;
  acceptVerification: boolean;
};

export default function ScoutRegisterPage() {
  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    paternalLastName: "",
    maternalLastName: "",
    birthDate: "",

    email: "",
    phone: "",
    password: "",
    confirmPassword: "",

    acceptTerms: false,
    acceptPrivacy: false,
    confirmAdult: false,

    organizationName: "",
    organizationType: "",
    role: "",
    customRole: "",
    institutionalEmail: "",
    country: "México",
    state: "",
    municipality: "",
    website: "",
    experienceYears: "",
    professionalBio: "",

    confirmProfessionalInfo: false,
    acceptVerification: false,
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

    const monthDifference =
      today.getMonth() - birthDate.getMonth();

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
      !formData.birthDate
    ) {
      setError("Completa todos los campos obligatorios.");
      return false;
    }

    if (calculateAge(formData.birthDate) < 18) {
      setError(
        "Para registrarte como visor debes ser mayor de 18 años."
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

    if (!formData.phone.trim()) {
      setError("Ingresa un número de teléfono.");
      return false;
    }

    if (formData.password.length < 8) {
      setError(
        "La contraseña debe tener al menos 8 caracteres."
      );
      return false;
    }

    if (!/[A-Z]/.test(formData.password)) {
      setError(
        "La contraseña debe incluir al menos una letra mayúscula."
      );
      return false;
    }

    if (!/[0-9]/.test(formData.password)) {
      setError(
        "La contraseña debe incluir al menos un número."
      );
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return false;
    }

    if (
      !formData.confirmAdult ||
      !formData.acceptTerms ||
      !formData.acceptPrivacy
    ) {
      setError(
        "Debes aceptar y confirmar todos los apartados obligatorios."
      );
      return false;
    }

    return true;
  }

  function validateStepThree() {
    if (
      !formData.organizationName.trim() ||
      !formData.organizationType ||
      !formData.role ||
      !formData.state ||
      !formData.municipality.trim()
    ) {
      setError(
        "Completa todos los datos profesionales obligatorios."
      );
      return false;
    }

    if (
      formData.role === "Otro" &&
      !formData.customRole.trim()
    ) {
      setError("Especifica tu cargo o función profesional.");
      return false;
    }

    if (formData.institutionalEmail.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(formData.institutionalEmail)) {
        setError(
          "Ingresa un correo institucional válido."
        );
        return false;
      }
    }

    if (formData.experienceYears) {
      const years = Number(formData.experienceYears);

      if (years < 0 || years > 60) {
        setError(
          "Ingresa una cantidad válida de años de experiencia."
        );
        return false;
      }
    }

    return true;
  }

  function validateStepFour() {
    if (
      !formData.confirmProfessionalInfo ||
      !formData.acceptVerification
    ) {
      setError(
        "Debes confirmar la información profesional y aceptar el proceso de verificación."
      );
      return false;
    }

    return true;
  }

  function nextStep() {
    let valid = false;

    if (step === 1) valid = validateStepOne();
    if (step === 2) valid = validateStepTwo();
    if (step === 3) valid = validateStepThree();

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

  function submitRegistration() {
    if (!validateStepFour()) return;

    console.log("Registro de visor:", formData);

    setCompleted(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  const professionalRole =
    formData.role === "Otro"
      ? formData.customRole
      : formData.role;

  if (completed) {
    return (
      <main className="relative min-h-dvh overflow-hidden bg-[#080b0a] text-white">
        <AuthHeader />

        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-20 h-125 w-125 -translate-x-1/2 rounded-full bg-lime-400/8 blur-[150px]" />
        </div>

        <section className="relative mx-auto flex min-h-dvh max-w-3xl items-center px-6 pb-16 pt-32">
          <div className="w-full rounded-4xl border border-white/10 bg-[#101411] p-8 shadow-2xl shadow-black/40 sm:p-12">
            <div className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-amber-400/20 bg-amber-400/10 text-3xl">
                ⏳
              </div>

              <p className="mt-8 text-sm font-black uppercase tracking-[0.25em] text-amber-400">
                Verificación pendiente
              </p>

              <h1 className="mt-4 text-4xl font-black text-white sm:text-5xl">
                Tu cuenta fue creada.
              </h1>

              <p className="mx-auto mt-5 max-w-xl leading-7 text-zinc-400">
                Para proteger a jugadores y familias, las funciones
                profesionales de visor permanecerán limitadas hasta
                completar la verificación de identidad y relación
                institucional.
              </p>
            </div>

            <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                    Visor
                  </p>

                  <p className="mt-2 text-xl font-black text-white">
                    {formData.firstName}{" "}
                    {formData.paternalLastName}
                  </p>

                  <p className="mt-1 text-sm text-zinc-400">
                    {professionalRole}
                  </p>
                </div>

                <span className="w-fit rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-xs font-black text-amber-300">
                  ● Pendiente
                </span>
              </div>

              <div className="my-6 h-px bg-white/10" />

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Institución declarada
                </p>

                <p className="mt-2 font-bold text-white">
                  {formData.organizationName}
                </p>

                <p className="mt-1 text-sm text-zinc-500">
                  {formData.organizationType} ·{" "}
                  {formData.state}, {formData.country}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-white/10 bg-[#080b0a] p-6">
              <p className="font-black text-white">
                Próximos pasos
              </p>

              <div className="mt-5 space-y-4">
                <VerificationItem
                  number="1"
                  title="Verificar correo y teléfono"
                  description="Confirmaremos tus medios de contacto."
                />

                <VerificationItem
                  number="2"
                  title="Verificar identidad"
                  description="El proceso se realizará mediante un sistema seguro de verificación."
                />

                <VerificationItem
                  number="3"
                  title="Verificar institución"
                  description="Comprobaremos tu relación con el club, academia u organización indicada."
                />
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-sm text-zinc-500">
                Por ahora este flujo funciona como demostración de
                frontend. Construiremos la verificación en una etapa
                independiente.
              </p>

              <Link
                href="/"
                className="mt-7 inline-flex rounded-xl bg-lime-400 px-7 py-3.5 font-black text-black transition hover:bg-lime-300"
              >
                Volver al inicio
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const progress = [
    ["01", "Personal"],
    ["02", "Cuenta"],
    ["03", "Profesional"],
    ["04", "Confirmación"],
  ];

  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#080b0a] text-white">
      <AuthHeader />

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-125 w-125 -translate-x-1/2 rounded-full bg-lime-400/6 blur-[150px]" />
      </div>

      <section className="relative mx-auto max-w-5xl px-6 pb-20 pt-32 lg:px-8">
        <Link
          href="/registro"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 transition hover:text-white"
        >
          ← Volver a tipos de cuenta
        </Link>

        <div className="mt-10">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-lime-400">
            Registro de visor
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Encuentra talento con
            <span className="block text-lime-400">
              identidad y confianza.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-zinc-400">
            Crea tu cuenta profesional. Posteriormente
            verificaremos tu identidad y tu relación con la
            institución que representas.
          </p>
        </div>

        {/* PROGRESO */}
        <div className="mt-12 grid grid-cols-4 gap-3">
          {progress.map(([number, title], index) => {
            const stepNumber = index + 1;
            const active = step === stepNumber;
            const done = step > stepNumber;

            return (
              <div key={number}>
                <div
                  className={`h-1 rounded-full ${
                    active || done
                      ? "bg-lime-400"
                      : "bg-white/10"
                  }`}
                />

                <div className="mt-3">
                  <p
                    className={`text-xs font-black ${
                      active || done
                        ? "text-lime-400"
                        : "text-zinc-600"
                    }`}
                  >
                    {number}
                  </p>

                  <p
                    className={`mt-1 hidden text-sm font-bold sm:block ${
                      active
                        ? "text-white"
                        : "text-zinc-500"
                    }`}
                  >
                    {title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* FORMULARIO */}
        <div className="mt-10 rounded-4xl border border-white/10 bg-[#101411] p-6 shadow-2xl shadow-black/30 sm:p-8 lg:p-10">

          {/* PASO 1 */}
          {step === 1 && (
            <>
              <StepHeader
                number="1"
                title="Datos personales"
                description="Estos datos corresponden a la persona que utilizará la cuenta profesional."
              />

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field label="Nombre(s)" required>
                  <input
                    className="input"
                    value={formData.firstName}
                    onChange={(event) =>
                      updateField(
                        "firstName",
                        event.target.value
                      )
                    }
                    placeholder="Ej. Carlos Alberto"
                  />
                </Field>

                <Field label="Primer apellido" required>
                  <input
                    className="input"
                    value={formData.paternalLastName}
                    onChange={(event) =>
                      updateField(
                        "paternalLastName",
                        event.target.value
                      )
                    }
                    placeholder="Ej. Hernández"
                  />
                </Field>

                <Field label="Segundo apellido" optional>
                  <input
                    className="input"
                    value={formData.maternalLastName}
                    onChange={(event) =>
                      updateField(
                        "maternalLastName",
                        event.target.value
                      )
                    }
                    placeholder="Ej. García"
                  />
                </Field>

                <Field
                  label="Fecha de nacimiento"
                  required
                  note="Privada. Se utilizará para confirmar que eres mayor de edad."
                >
                  <input
                    type="date"
                    className="input"
                    value={formData.birthDate}
                    onChange={(event) =>
                      updateField(
                        "birthDate",
                        event.target.value
                      )
                    }
                  />
                </Field>
              </div>
            </>
          )}

          {/* PASO 2 */}
          {step === 2 && (
            <>
              <StepHeader
                number="2"
                title="Crea tu cuenta"
                description="Estos datos serán privados y se utilizarán para acceder y proteger tu cuenta."
              />

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field
                  label="Correo electrónico"
                  required
                  note="Privado"
                >
                  <input
                    type="email"
                    className="input"
                    value={formData.email}
                    onChange={(event) =>
                      updateField(
                        "email",
                        event.target.value
                      )
                    }
                    placeholder="tu@correo.com"
                  />
                </Field>

                <Field
                  label="Teléfono"
                  required
                  note="Privado. Se utilizará para contacto y seguridad."
                >
                  <input
                    type="tel"
                    className="input"
                    value={formData.phone}
                    onChange={(event) =>
                      updateField(
                        "phone",
                        event.target.value
                      )
                    }
                    placeholder="Ej. 322 123 4567"
                  />
                </Field>

                <Field label="Contraseña" required>
                  <input
                    type="password"
                    className="input"
                    value={formData.password}
                    onChange={(event) =>
                      updateField(
                        "password",
                        event.target.value
                      )
                    }
                    placeholder="Mínimo 8 caracteres"
                  />
                </Field>

                <Field
                  label="Confirmar contraseña"
                  required
                >
                  <input
                    type="password"
                    className="input"
                    value={formData.confirmPassword}
                    onChange={(event) =>
                      updateField(
                        "confirmPassword",
                        event.target.value
                      )
                    }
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
                <Checkbox
                  checked={formData.confirmAdult}
                  onChange={(checked) =>
                    updateField(
                      "confirmAdult",
                      checked
                    )
                  }
                >
                  Confirmo que soy mayor de 18 años.
                </Checkbox>

                <Checkbox
                  checked={formData.acceptTerms}
                  onChange={(checked) =>
                    updateField(
                      "acceptTerms",
                      checked
                    )
                  }
                >
                  Acepto los{" "}
                  <strong className="text-white">
                    Términos y Condiciones
                  </strong>
                  .
                </Checkbox>

                <Checkbox
                  checked={formData.acceptPrivacy}
                  onChange={(checked) =>
                    updateField(
                      "acceptPrivacy",
                      checked
                    )
                  }
                >
                  Confirmo que he leído el{" "}
                  <strong className="text-white">
                    Aviso de Privacidad
                  </strong>
                  .
                </Checkbox>
              </div>
            </>
          )}

          {/* PASO 3 */}
          {step === 3 && (
            <>
              <StepHeader
                number="3"
                title="Información profesional"
                description="Cuéntanos para qué institución trabajas y cuál es tu función dentro de ella."
              />

              <div className="mt-8 rounded-2xl border border-lime-400/15 bg-lime-400/5 p-5">
                <p className="font-bold text-white">
                  Esto todavía no te verifica
                </p>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  La información declarada será revisada
                  posteriormente. Una institución escrita en este
                  formulario no aparecerá como verificada hasta
                  completar ese proceso.
                </p>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field
                  label="Institución u organización"
                  required
                >
                  <input
                    className="input"
                    value={formData.organizationName}
                    onChange={(event) =>
                      updateField(
                        "organizationName",
                        event.target.value
                      )
                    }
                    placeholder="Ej. Club Deportivo..."
                  />
                </Field>

                <Field
                  label="Tipo de institución"
                  required
                >
                  <select
                    className="input"
                    value={formData.organizationType}
                    onChange={(event) =>
                      updateField(
                        "organizationType",
                        event.target.value
                      )
                    }
                  >
                    <option value="">
                      Selecciona una opción
                    </option>

                    {organizationTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field
                  label="Cargo o función"
                  required
                >
                  <select
                    className="input"
                    value={formData.role}
                    onChange={(event) =>
                      updateField(
                        "role",
                        event.target.value
                      )
                    }
                  >
                    <option value="">
                      Selecciona una opción
                    </option>

                    {scoutRoles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </Field>

                {formData.role === "Otro" && (
                  <Field
                    label="Especifica tu cargo"
                    required
                  >
                    <input
                      className="input"
                      value={formData.customRole}
                      onChange={(event) =>
                        updateField(
                          "customRole",
                          event.target.value
                        )
                      }
                      placeholder="Ej. Coordinador regional"
                    />
                  </Field>
                )}

                <Field
                  label="Correo institucional"
                  optional
                  note="Puede ayudarnos posteriormente a verificar tu vínculo."
                >
                  <input
                    type="email"
                    className="input"
                    value={formData.institutionalEmail}
                    onChange={(event) =>
                      updateField(
                        "institutionalEmail",
                        event.target.value
                      )
                    }
                    placeholder="nombre@club.com"
                  />
                </Field>

                <Field label="País" required>
                  <select
                    className="input"
                    value={formData.country}
                    onChange={(event) =>
                      updateField(
                        "country",
                        event.target.value
                      )
                    }
                  >
                    <option value="México">México</option>
                  </select>
                </Field>

                <Field label="Estado" required>
                  <select
                    className="input"
                    value={formData.state}
                    onChange={(event) =>
                      updateField(
                        "state",
                        event.target.value
                      )
                    }
                  >
                    <option value="">
                      Selecciona un estado
                    </option>

                    {mexicanStates.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field
                  label="Municipio / Ciudad"
                  required
                >
                  <input
                    className="input"
                    value={formData.municipality}
                    onChange={(event) =>
                      updateField(
                        "municipality",
                        event.target.value
                      )
                    }
                    placeholder="Ej. Guadalajara"
                  />
                </Field>

                <Field
                  label="Sitio web institucional"
                  optional
                >
                  <input
                    type="url"
                    className="input"
                    value={formData.website}
                    onChange={(event) =>
                      updateField(
                        "website",
                        event.target.value
                      )
                    }
                    placeholder="https://..."
                  />
                </Field>

                <Field
                  label="Años de experiencia"
                  optional
                >
                  <input
                    type="number"
                    min="0"
                    max="60"
                    className="input"
                    value={formData.experienceYears}
                    onChange={(event) =>
                      updateField(
                        "experienceYears",
                        event.target.value
                      )
                    }
                    placeholder="Ej. 5"
                  />
                </Field>
              </div>

              <div className="mt-6">
                <Field
                  label="Descripción profesional"
                  optional
                  note="Podrás editarla posteriormente."
                >
                  <textarea
                    value={formData.professionalBio}
                    onChange={(event) =>
                      updateField(
                        "professionalBio",
                        event.target.value
                      )
                    }
                    maxLength={500}
                    rows={5}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/4 p-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-lime-400 focus:ring-3 focus:ring-lime-400/8"
                    placeholder="Cuéntanos brevemente sobre tu experiencia dentro del fútbol..."
                  />

                  <p className="mt-2 text-right text-xs text-zinc-600">
                    {formData.professionalBio.length}/500
                  </p>
                </Field>
              </div>
            </>
          )}

          {/* PASO 4 */}
          {step === 4 && (
            <>
              <StepHeader
                number="4"
                title="Revisa tu solicitud"
                description="Confirma la información antes de crear tu cuenta profesional."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <SummaryCard
                  label="Nombre"
                  value={`${formData.firstName} ${formData.paternalLastName}`}
                />

                <SummaryCard
                  label="Cargo"
                  value={professionalRole}
                />

                <SummaryCard
                  label="Institución"
                  value={formData.organizationName}
                />

                <SummaryCard
                  label="Tipo"
                  value={formData.organizationType}
                />

                <SummaryCard
                  label="Ubicación"
                  value={`${formData.municipality}, ${formData.state}`}
                />

                <SummaryCard
                  label="Correo"
                  value={formData.email}
                  privateValue
                />
              </div>

              <div className="mt-8 rounded-3xl border border-amber-400/20 bg-amber-400/5 p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-lg">
                    ⏳
                  </div>

                  <div>
                    <p className="font-black text-white">
                      Tu perfil no estará verificado todavía
                    </p>

                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                      Después de crear la cuenta deberás completar
                      un proceso independiente para comprobar tu
                      identidad y tu relación con la institución
                      indicada.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <Checkbox
                  checked={
                    formData.confirmProfessionalInfo
                  }
                  onChange={(checked) =>
                    updateField(
                      "confirmProfessionalInfo",
                      checked
                    )
                  }
                >
                  Confirmo que la información profesional que he
                  proporcionado es verdadera.
                </Checkbox>

                <Checkbox
                  checked={formData.acceptVerification}
                  onChange={(checked) =>
                    updateField(
                      "acceptVerification",
                      checked
                    )
                  }
                >
                  Comprendo que deberé completar un proceso de
                  verificación antes de acceder a las funciones
                  profesionales de visor.
                </Checkbox>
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

          {/* NAVEGACIÓN */}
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

            {step < 4 ? (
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
                className="rounded-xl bg-lime-400 px-7 py-3.5 text-sm font-black text-black transition hover:bg-lime-300"
              >
                Crear cuenta de visor
              </button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function StepHeader({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div>
      <p className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500">
        Paso {number} de 4
      </p>

      <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">
        {title}
      </h2>

      <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
        {description}
      </p>
    </div>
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

function Checkbox({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) =>
          onChange(event.target.checked)
        }
        className="mt-1 h-4 w-4 accent-lime-400"
      />

      <span className="text-sm leading-6 text-zinc-400">
        {children}{" "}
        <span className="text-lime-400">*</span>
      </span>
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

function SummaryCard({
  label,
  value,
  privateValue,
}: {
  label: string;
  value: string;
  privateValue?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
          {label}
        </p>

        {privateValue && (
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-600">
            Privado
          </span>
        )}
      </div>

      <p className="mt-2 font-bold text-white">
        {value || "No especificado"}
      </p>
    </div>
  );
}

function VerificationItem({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs font-black text-zinc-400">
        {number}
      </div>

      <div>
        <p className="text-sm font-bold text-white">
          {title}
        </p>

        <p className="mt-1 text-sm leading-6 text-zinc-500">
          {description}
        </p>
      </div>
    </div>
  );
}