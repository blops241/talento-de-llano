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
  // Adulto
  tutorFirstName: string;
  tutorPaternalLastName: string;
  tutorMaternalLastName: string;
  tutorBirthDate: string;
  relationship: string;

  // Cuenta
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;

  acceptTerms: boolean;
  acceptPrivacy: boolean;
  confirmAdult: boolean;
  confirmResponsibility: boolean;

  // Menor
  playerFirstName: string;
  playerPaternalLastName: string;
  playerMaternalLastName: string;
  playerBirthDate: string;
  country: string;
  state: string;
  municipality: string;

  // Deportivo
  primaryPosition: string;
  secondaryPositions: string[];
  dominantFoot: string;
  height: string;
  currentClub: string;
  category: string;
};

export default function TutorRegisterPage() {
  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState<FormData>({
    tutorFirstName: "",
    tutorPaternalLastName: "",
    tutorMaternalLastName: "",
    tutorBirthDate: "",
    relationship: "",

    email: "",
    phone: "",
    password: "",
    confirmPassword: "",

    acceptTerms: false,
    acceptPrivacy: false,
    confirmAdult: false,
    confirmResponsibility: false,

    playerFirstName: "",
    playerPaternalLastName: "",
    playerMaternalLastName: "",
    playerBirthDate: "",
    country: "México",
    state: "",
    municipality: "",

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
      !formData.tutorFirstName.trim() ||
      !formData.tutorPaternalLastName.trim() ||
      !formData.tutorBirthDate ||
      !formData.relationship
    ) {
      setError("Completa todos los campos obligatorios.");
      return false;
    }

    if (calculateAge(formData.tutorBirthDate) < 18) {
      setError(
        "La persona responsable de la cuenta debe ser mayor de 18 años."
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
      setError(
        "El teléfono del padre, madre o tutor es obligatorio."
      );
      return false;
    }

    if (formData.password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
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
      !formData.acceptTerms ||
      !formData.acceptPrivacy ||
      !formData.confirmAdult ||
      !formData.confirmResponsibility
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
      !formData.playerFirstName.trim() ||
      !formData.playerPaternalLastName.trim() ||
      !formData.playerBirthDate ||
      !formData.state ||
      !formData.municipality.trim()
    ) {
      setError(
        "Completa todos los datos obligatorios del jugador."
      );
      return false;
    }

    const playerAge = calculateAge(formData.playerBirthDate);

    if (playerAge >= 18) {
      setError(
        "Este flujo es únicamente para jugadores menores de 18 años. Un jugador mayor de edad debe crear su propia cuenta."
      );
      return false;
    }

    if (playerAge < 5) {
      setError("Revisa la fecha de nacimiento del jugador.");
      return false;
    }

    return true;
  }

  function validateStepFour() {
    if (
      !formData.primaryPosition ||
      !formData.dominantFoot ||
      !formData.height
    ) {
      setError(
        "Completa los datos deportivos obligatorios."
      );
      return false;
    }

    const height = Number(formData.height);

    if (height < 0.8 || height > 2.3) {
      setError("Ingresa una estatura válida en metros.");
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

  function toggleSecondaryPosition(position: string) {
    if (position === formData.primaryPosition) return;

    setFormData((previous) => {
      const selected =
        previous.secondaryPositions.includes(position);

      return {
        ...previous,
        secondaryPositions: selected
          ? previous.secondaryPositions.filter(
              (item) => item !== position
            )
          : [...previous.secondaryPositions, position],
      };
    });
  }

  function submitRegistration() {
    if (!validateStepFour()) return;

    // Posteriormente se enviará al backend.
    console.log("Registro tutor + menor:", formData);

    setCompleted(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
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
              Perfil del jugador creado.
            </h1>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-zinc-400">
              La cuenta pertenece al adulto responsable. Desde ella
              podrás administrar el perfil deportivo del menor,
              revisar contactos y controlar sus oportunidades.
            </p>

            <div className="mt-8 grid gap-4 text-left sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Responsable
                </p>

                <p className="mt-2 font-bold text-white">
                  {formData.tutorFirstName}{" "}
                  {formData.tutorPaternalLastName}
                </p>

                <p className="mt-1 text-sm text-zinc-500">
                  {formData.relationship}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Jugador
                </p>

                <p className="mt-2 font-bold text-white">
                  {formData.playerFirstName}{" "}
                  {formData.playerPaternalLastName}
                </p>

                <p className="mt-1 text-sm text-zinc-500">
                  {formData.primaryPosition} · {formData.state}
                </p>
              </div>
            </div>

            <p className="mt-8 text-sm text-zinc-500">
              Este registro funciona por ahora como demostración de
              frontend.
            </p>

            <Link
              href="/"
              className="mt-8 inline-flex rounded-xl bg-lime-400 px-7 py-3.5 font-black text-black transition hover:bg-lime-300"
            >
              Volver al inicio
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const progress = [
    ["01", "Responsable"],
    ["02", "Cuenta"],
    ["03", "Jugador"],
    ["04", "Deportivo"],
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
            Padre / Tutor
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Acompaña su sueño
            <span className="block text-lime-400">
              de forma segura.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-zinc-400">
            Primero crearemos tu cuenta de adulto. Después
            registraremos el perfil deportivo del jugador menor de
            edad que estará bajo tu administración.
          </p>
        </div>

        {/* Progreso */}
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

        <div className="mt-10 rounded-4xl border border-white/10 bg-[#101411] p-6 shadow-2xl shadow-black/30 sm:p-8 lg:p-10">

          {/* PASO 1 */}
          {step === 1 && (
            <>
              <StepHeader
                number="1"
                title="Datos del adulto responsable"
                description="Estos datos pertenecen al padre, madre o tutor que administrará la cuenta."
              />

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field label="Nombre(s)" required>
                  <input
                    className="input"
                    value={formData.tutorFirstName}
                    onChange={(event) =>
                      updateField(
                        "tutorFirstName",
                        event.target.value
                      )
                    }
                    placeholder="Ej. María Elena"
                  />
                </Field>

                <Field label="Primer apellido" required>
                  <input
                    className="input"
                    value={formData.tutorPaternalLastName}
                    onChange={(event) =>
                      updateField(
                        "tutorPaternalLastName",
                        event.target.value
                      )
                    }
                    placeholder="Ej. González"
                  />
                </Field>

                <Field label="Segundo apellido" optional>
                  <input
                    className="input"
                    value={formData.tutorMaternalLastName}
                    onChange={(event) =>
                      updateField(
                        "tutorMaternalLastName",
                        event.target.value
                      )
                    }
                    placeholder="Ej. López"
                  />
                </Field>

                <Field
                  label="Fecha de nacimiento"
                  required
                  note="Privada. Se utiliza para comprobar que eres mayor de edad."
                >
                  <input
                    type="date"
                    className="input"
                    value={formData.tutorBirthDate}
                    onChange={(event) =>
                      updateField(
                        "tutorBirthDate",
                        event.target.value
                      )
                    }
                  />
                </Field>

                <Field
                  label="Relación con el jugador"
                  required
                >
                  <select
                    className="input"
                    value={formData.relationship}
                    onChange={(event) =>
                      updateField(
                        "relationship",
                        event.target.value
                      )
                    }
                  >
                    <option value="">
                      Selecciona una opción
                    </option>
                    <option value="Padre">Padre</option>
                    <option value="Madre">Madre</option>
                    <option value="Tutor legal">
                      Tutor legal
                    </option>
                    <option value="Representante autorizado">
                      Otro representante autorizado
                    </option>
                  </select>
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
                description="El correo y teléfono pertenecen al adulto responsable. No serán mostrados públicamente."
              />

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field label="Correo electrónico" required note="Privado">
                  <input
                    type="email"
                    className="input"
                    value={formData.email}
                    onChange={(event) =>
                      updateField("email", event.target.value)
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
                      updateField("phone", event.target.value)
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

                <Field label="Confirmar contraseña" required>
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
                  La contraseña debe incluir:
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
                    updateField("confirmAdult", checked)
                  }
                >
                  Confirmo que soy mayor de 18 años.
                </Checkbox>

                <Checkbox
                  checked={formData.confirmResponsibility}
                  onChange={(checked) =>
                    updateField(
                      "confirmResponsibility",
                      checked
                    )
                  }
                >
                  Confirmo que tengo autorización para crear y
                  administrar el perfil deportivo de este menor.
                </Checkbox>

                <Checkbox
                  checked={formData.acceptTerms}
                  onChange={(checked) =>
                    updateField("acceptTerms", checked)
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
                    updateField("acceptPrivacy", checked)
                  }
                >
                  Confirmo que he leído el{" "}
                  <strong className="text-white">
                    Aviso de Privacidad
                  </strong>
                  .
                </Checkbox>
              </div>

              <div className="mt-8 rounded-2xl border border-lime-400/15 bg-lime-400/5 p-5">
                <p className="font-bold text-white">
                  Sobre fotografías y videos
                </p>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  La autorización específica para publicar imágenes
                  o videos del menor se solicitará cuando ese
                  contenido vaya a ser agregado al perfil.
                </p>
              </div>
            </>
          )}

          {/* PASO 3 */}
          {step === 3 && (
            <>
              <StepHeader
                number="3"
                title="Datos del jugador"
                description="Ahora registraremos únicamente la información necesaria del menor para crear su perfil deportivo."
              />

              <div className="mt-8 rounded-2xl border border-lime-400/15 bg-lime-400/5 p-5">
                <p className="font-bold text-white">
                  Información protegida
                </p>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  No solicitamos teléfono, correo electrónico,
                  domicilio, escuela ni ubicación precisa del menor.
                </p>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field label="Nombre(s)" required>
                  <input
                    className="input"
                    value={formData.playerFirstName}
                    onChange={(event) =>
                      updateField(
                        "playerFirstName",
                        event.target.value
                      )
                    }
                    placeholder="Ej. Diego"
                  />
                </Field>

                <Field label="Primer apellido" required>
                  <input
                    className="input"
                    value={formData.playerPaternalLastName}
                    onChange={(event) =>
                      updateField(
                        "playerPaternalLastName",
                        event.target.value
                      )
                    }
                    placeholder="Ej. González"
                  />
                </Field>

                <Field label="Segundo apellido" optional>
                  <input
                    className="input"
                    value={formData.playerMaternalLastName}
                    onChange={(event) =>
                      updateField(
                        "playerMaternalLastName",
                        event.target.value
                      )
                    }
                    placeholder="Ej. López"
                  />
                </Field>

                <Field
                  label="Fecha de nacimiento"
                  required
                  note="La fecha exacta será privada. El perfil podrá mostrar únicamente la edad."
                >
                  <input
                    type="date"
                    className="input"
                    value={formData.playerBirthDate}
                    onChange={(event) =>
                      updateField(
                        "playerBirthDate",
                        event.target.value
                      )
                    }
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

                <Field
                  label="Estado"
                  required
                  note="Puede mostrarse en el perfil deportivo."
                >
                  <select
                    className="input"
                    value={formData.state}
                    onChange={(event) =>
                      updateField("state", event.target.value)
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
                  label="Municipio"
                  required
                  note="Su visibilidad podrá configurarse posteriormente."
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
                    placeholder="Ej. Puerto Vallarta"
                  />
                </Field>
              </div>
            </>
          )}

          {/* PASO 4 */}
          {step === 4 && (
            <>
              <StepHeader
                number="4"
                title="Perfil deportivo inicial"
                description="Solo necesitamos los datos deportivos básicos. El resto se podrá completar más adelante."
              />

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field label="Posición principal" required>
                  <select
                    className="input"
                    value={formData.primaryPosition}
                    onChange={(event) => {
                      const newPosition = event.target.value;

                      setFormData((previous) => ({
                        ...previous,
                        primaryPosition: newPosition,
                        secondaryPositions:
                          previous.secondaryPositions.filter(
                            (position) =>
                              position !== newPosition
                          ),
                      }));

                      setError("");
                    }}
                  >
                    <option value="">
                      Selecciona una posición
                    </option>

                    {positions.map((position) => (
                      <option
                        key={position}
                        value={position}
                      >
                        {position}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Pierna hábil" required>
                  <select
                    className="input"
                    value={formData.dominantFoot}
                    onChange={(event) =>
                      updateField(
                        "dominantFoot",
                        event.target.value
                      )
                    }
                  >
                    <option value="">
                      Selecciona una opción
                    </option>
                    <option value="Derecha">Derecha</option>
                    <option value="Izquierda">
                      Izquierda
                    </option>
                    <option value="Ambas">Ambas</option>
                  </select>
                </Field>

                <Field
                  label="Estatura"
                  required
                  note="En metros. Ej. 1.65"
                >
                  <input
                    type="number"
                    min="0.8"
                    max="2.3"
                    step="0.01"
                    className="input"
                    value={formData.height}
                    onChange={(event) =>
                      updateField(
                        "height",
                        event.target.value
                      )
                    }
                    placeholder="1.65"
                  />
                </Field>

                <Field
                  label="Equipo o academia actual"
                  optional
                >
                  <input
                    className="input"
                    value={formData.currentClub}
                    onChange={(event) =>
                      updateField(
                        "currentClub",
                        event.target.value
                      )
                    }
                    placeholder="Ej. Academia Vallarta"
                  />
                </Field>

                <Field label="Categoría actual" optional>
                  <input
                    className="input"
                    value={formData.category}
                    onChange={(event) =>
                      updateField(
                        "category",
                        event.target.value
                      )
                    }
                    placeholder="Ej. Sub-15"
                  />
                </Field>
              </div>

              <div className="mt-8">
                <p className="font-bold text-white">
                  Posiciones secundarias
                </p>

                <p className="mt-1 text-sm text-zinc-500">
                  Opcional. Selecciona las posiciones que también
                  puede desempeñar.
                </p>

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
                          type="button"
                          key={position}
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

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="font-bold text-white">
                  Después podrá completar su perfil
                </p>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  Foto, videos, trayectoria, logros, descripción,
                  peso y demás información deportiva se añadirán
                  posteriormente bajo la administración del tutor.
                </p>
              </div>
            </>
          )}

          {error && (
            <div className="mt-8 rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4">
              <p className="text-sm font-semibold text-red-300">
                {error}
              </p>
            </div>
          )}

          {/* Navegación */}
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
                Crear cuenta y perfil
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