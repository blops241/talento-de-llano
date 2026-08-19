"use client";

import { FormEvent, useState } from "react";

type SettingsTab =
  | "account"
  | "privacy"
  | "notifications"
  | "security";

export default function PlayerSettingsPage() {
  const [tab, setTab] =
    useState<SettingsTab>("account");

  return (
    <div className="space-y-5">
      {/* HEADER */}
      <section>
        <p className="text-sm font-black uppercase tracking-[0.22em] text-lime-400">
          Configuración
        </p>

        <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
          Administra tu cuenta
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400 sm:text-base">
          Controla tu información de acceso, privacidad,
          notificaciones y seguridad dentro de Talento de
          Llano.
        </p>
      </section>

      <section className="grid gap-5 xl:grid-cols-[260px_1fr]">
        {/* NAVEGACIÓN */}
        <aside className="h-fit rounded-3xl border border-white/10 bg-[#101411] p-3">
          <SettingsButton
            active={tab === "account"}
            icon="◉"
            title="Cuenta"
            description="Datos de acceso"
            onClick={() => setTab("account")}
          />

          <SettingsButton
            active={tab === "privacy"}
            icon="◌"
            title="Privacidad"
            description="Visibilidad y datos"
            onClick={() => setTab("privacy")}
          />

          <SettingsButton
            active={tab === "notifications"}
            icon="♢"
            title="Notificaciones"
            description="Qué quieres recibir"
            onClick={() => setTab("notifications")}
          />

          <SettingsButton
            active={tab === "security"}
            icon="◇"
            title="Seguridad"
            description="Contraseña y sesiones"
            onClick={() => setTab("security")}
          />
        </aside>

        {/* CONTENIDO */}
        <div>
          {tab === "account" && <AccountSettings />}
          {tab === "privacy" && <PrivacySettings />}
          {tab === "notifications" && (
            <NotificationSettings />
          )}
          {tab === "security" && <SecuritySettings />}
        </div>
      </section>
    </div>
  );
}

/* =========================================================
   CUENTA
========================================================= */

function AccountSettings() {
  const [saved, setSaved] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    setSaved(true);

    window.setTimeout(() => {
      setSaved(false);
    }, 2500);
  }

  return (
    <div className="space-y-5">
      <SettingsCard
        title="Información de la cuenta"
        description="Estos datos se utilizan para acceder a Talento de Llano y comunicarnos contigo."
      >
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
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

            <Field label="Teléfono">
              <input
                type="tel"
                className="input"
                defaultValue="+52 322 000 0000"
              />
            </Field>
          </div>

          <Field label="Correo electrónico">
            <input
              type="email"
              className="input"
              defaultValue="juan@ejemplo.com"
            />
          </Field>

          <div className="rounded-2xl border border-white/10 bg-white/3 p-4">
            <p className="text-xs font-bold text-zinc-300">
              Correo de acceso
            </p>

            <p className="mt-2 text-xs leading-5 text-zinc-500">
              Si cambias tu correo electrónico, más adelante
              solicitaremos una verificación antes de aplicar
              el cambio.
            </p>
          </div>

          <SaveArea saved={saved} />
        </form>
      </SettingsCard>

      <SettingsCard
        title="Idioma y región"
        description="Preferencias generales de la plataforma."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Idioma">
            <select className="input" defaultValue="es">
              <option value="es">
                Español
              </option>
              <option value="en">
                English
              </option>
            </select>
          </Field>

          <Field label="País">
            <select className="input" defaultValue="mx">
              <option value="mx">
                México
              </option>
            </select>
          </Field>
        </div>

        <button
          type="button"
          className="mt-6 rounded-xl bg-lime-400 px-5 py-3 text-sm font-black text-black transition hover:bg-lime-300"
        >
          Guardar preferencias
        </button>
      </SettingsCard>

      <DangerZone />
    </div>
  );
}

/* =========================================================
   PRIVACIDAD
========================================================= */

function PrivacySettings() {
  const [discoverable, setDiscoverable] =
    useState(true);

  const [showMunicipality, setShowMunicipality] =
    useState(true);

  const [showAvailability, setShowAvailability] =
    useState(true);

  const [verifiedScoutsOnly, setVerifiedScoutsOnly] =
    useState(false);

  return (
    <div className="space-y-5">
      <SettingsCard
        title="Visibilidad del perfil"
        description="Controla cómo pueden encontrarte otros usuarios."
      >
        <div className="divide-y divide-white/10">
          <ToggleRow
            title="Aparecer en búsquedas"
            description="Permite que visores y clubes encuentren tu perfil deportivo."
            checked={discoverable}
            onChange={setDiscoverable}
          />

          <ToggleRow
            title="Mostrar municipio"
            description="Tu estado seguirá siendo visible aunque ocultes el municipio."
            checked={showMunicipality}
            onChange={setShowMunicipality}
          />

          <ToggleRow
            title="Mostrar disponibilidad"
            description="Permite mostrar si estás abierto a nuevas oportunidades."
            checked={showAvailability}
            onChange={setShowAvailability}
          />

          <ToggleRow
            title="Solo visores verificados"
            description="Limita ciertos datos y contenidos a visores con identidad y afiliación confirmadas."
            checked={verifiedScoutsOnly}
            onChange={setVerifiedScoutsOnly}
          />
        </div>
      </SettingsCard>

      <SettingsCard
        title="Datos que nunca mostramos"
        description="Algunos datos de tu cuenta permanecen privados independientemente de tus preferencias."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <PrivateDataCard
            title="Correo electrónico"
            text="No aparece en tu perfil público."
          />

          <PrivateDataCard
            title="Contraseña"
            text="Nunca se almacena ni muestra como texto visible."
          />

          <PrivateDataCard
            title="Fecha exacta de nacimiento"
            text="El perfil muestra tu edad, no la fecha completa."
          />

          <PrivateDataCard
            title="Teléfono"
            text="No se muestra públicamente a otros usuarios."
          />
        </div>
      </SettingsCard>

      <SettingsCard
        title="Usuarios bloqueados"
        description="Los usuarios bloqueados no podrán continuar contactándote."
      >
        <div className="flex min-h-36 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/2 px-6">
          <div className="text-center">
            <p className="font-black text-white">
              No tienes usuarios bloqueados
            </p>

            <p className="mt-2 text-sm text-zinc-500">
              Si bloqueas algún contacto aparecerá aquí.
            </p>
          </div>
        </div>
      </SettingsCard>
    </div>
  );
}

/* =========================================================
   NOTIFICACIONES
========================================================= */

function NotificationSettings() {
  const [messages, setMessages] = useState(true);
  const [tryouts, setTryouts] = useState(true);
  const [applications, setApplications] =
    useState(true);
  const [profileActivity, setProfileActivity] =
    useState(true);
  const [platform, setPlatform] = useState(false);
  const [email, setEmail] = useState(true);

  return (
    <div className="space-y-5">
      <SettingsCard
        title="Notificaciones dentro de la plataforma"
        description="Elige qué actividad quieres ver en tu centro de notificaciones."
      >
        <div className="divide-y divide-white/10">
          <ToggleRow
            title="Mensajes"
            description="Nuevos mensajes de contactos autorizados."
            checked={messages}
            onChange={setMessages}
          />

          <ToggleRow
            title="Nuevas visorías"
            description="Oportunidades compatibles con tu perfil."
            checked={tryouts}
            onChange={setTryouts}
          />

          <ToggleRow
            title="Cambios en postulaciones"
            description="Cuando una postulación avance de estado."
            checked={applications}
            onChange={setApplications}
          />

          <ToggleRow
            title="Actividad del perfil"
            description="Visitas relevantes, perfiles guardados y actividad de tus videos."
            checked={profileActivity}
            onChange={setProfileActivity}
          />

          <ToggleRow
            title="Novedades de Talento de Llano"
            description="Noticias y actualizaciones generales de la plataforma."
            checked={platform}
            onChange={setPlatform}
          />
        </div>
      </SettingsCard>

      <SettingsCard
        title="Correo electrónico"
        description="Controla si quieres recibir información importante también por correo."
      >
        <ToggleRow
          title="Recibir correos importantes"
          description="Incluye seguridad, postulaciones y comunicaciones relevantes de tu cuenta."
          checked={email}
          onChange={setEmail}
          noBorder
        />
      </SettingsCard>

      <div className="rounded-3xl border border-lime-400/15 bg-lime-400/5 p-6">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-lime-400">
          Importante
        </p>

        <p className="mt-3 text-sm leading-6 text-zinc-400">
          Algunos avisos relacionados con seguridad,
          cambios importantes de cuenta o privacidad no
          podrán desactivarse.
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   SEGURIDAD
========================================================= */

function SecuritySettings() {
  const [passwordChanged, setPasswordChanged] =
    useState(false);

  function changePassword(event: FormEvent) {
    event.preventDefault();

    setPasswordChanged(true);

    window.setTimeout(() => {
      setPasswordChanged(false);
    }, 2500);
  }

  return (
    <div className="space-y-5">
      <SettingsCard
        title="Cambiar contraseña"
        description="Utiliza una contraseña segura y diferente a las que usas en otros servicios."
      >
        <form
          onSubmit={changePassword}
          className="space-y-5"
        >
          <Field label="Contraseña actual">
            <input
              type="password"
              className="input"
              placeholder="••••••••"
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Nueva contraseña">
              <input
                type="password"
                className="input"
                placeholder="Mínimo 8 caracteres"
              />
            </Field>

            <Field label="Confirmar contraseña">
              <input
                type="password"
                className="input"
                placeholder="Repite la contraseña"
              />
            </Field>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/3 p-4">
            <p className="text-xs font-black text-zinc-300">
              La contraseña deberá contener:
            </p>

            <div className="mt-3 grid gap-2 text-xs text-zinc-500 sm:grid-cols-2">
              <span>✓ Mínimo 8 caracteres</span>
              <span>✓ Una letra mayúscula</span>
              <span>✓ Al menos un número</span>
              <span>✓ No ser fácil de adivinar</span>
            </div>
          </div>

          <button
            type="submit"
            className="rounded-xl bg-lime-400 px-5 py-3 text-sm font-black text-black transition hover:bg-lime-300"
          >
            {passwordChanged
              ? "Contraseña actualizada ✓"
              : "Actualizar contraseña"}
          </button>
        </form>
      </SettingsCard>

      <SettingsCard
        title="Sesiones activas"
        description="Dispositivos donde tu cuenta tiene una sesión iniciada."
      >
        <div className="space-y-3">
          <SessionCard
            device="Windows · Microsoft Edge"
            location="Jalisco, México"
            time="Sesión actual"
            current
          />

          <SessionCard
            device="iPhone · Safari"
            location="Jalisco, México"
            time="Última actividad hace 2 días"
          />
        </div>

        <button
          type="button"
          className="mt-5 rounded-xl border border-red-400/20 px-5 py-3 text-sm font-bold text-red-300 transition hover:bg-red-400/5"
        >
          Cerrar las demás sesiones
        </button>
      </SettingsCard>

      <SettingsCard
        title="Seguridad de la cuenta"
        description="Funciones adicionales para proteger tu acceso."
      >
        <div className="rounded-2xl border border-white/10 bg-[#080b0a] p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-black text-white">
                Verificación en dos pasos
              </p>

              <p className="mt-2 text-sm leading-6 text-zinc-500">
                Agrega una segunda comprobación al iniciar
                sesión desde un dispositivo nuevo.
              </p>
            </div>

            <span className="shrink-0 rounded-lg border border-amber-400/20 bg-amber-400/10 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-amber-300">
              Próximamente
            </span>
          </div>
        </div>
      </SettingsCard>
    </div>
  );
}

/* =========================================================
   COMPONENTES
========================================================= */

function SettingsButton({
  active,
  icon,
  title,
  description,
  onClick,
}: {
  active: boolean;
  icon: string;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-2xl p-4 text-left transition ${
        active
          ? "bg-lime-400/10"
          : "hover:bg-white/5"
      }`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-sm font-black ${
          active
            ? "border-lime-400/20 bg-lime-400/10 text-lime-400"
            : "border-white/10 bg-white/5 text-zinc-500"
        }`}
      >
        {icon}
      </div>

      <div className="min-w-0">
        <p
          className={`text-sm font-black ${
            active
              ? "text-lime-400"
              : "text-white"
          }`}
        >
          {title}
        </p>

        <p className="mt-0.5 text-xs text-zinc-600">
          {description}
        </p>
      </div>
    </button>
  );
}

function SettingsCard({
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

        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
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

function ToggleRow({
  title,
  description,
  checked,
  onChange,
  noBorder = false,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  noBorder?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-5 py-5 first:pt-0 last:pb-0 ${
        noBorder ? "" : ""
      }`}
    >
      <div>
        <p className="text-sm font-black text-white">
          {title}
        </p>

        <p className="mt-1 max-w-2xl text-xs leading-5 text-zinc-500">
          {description}
        </p>
      </div>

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
    </div>
  );
}

function PrivateDataCard({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#080b0a] p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/5 text-xs font-black text-lime-400">
          ✓
        </span>

        <div>
          <p className="text-sm font-black text-white">
            {title}
          </p>

          <p className="mt-1 text-xs leading-5 text-zinc-500">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}

function SaveArea({
  saved,
}: {
  saved: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
      <p
        className={`text-xs font-bold transition ${
          saved
            ? "text-lime-400"
            : "text-zinc-600"
        }`}
      >
        {saved
          ? "Cambios guardados correctamente ✓"
          : "Los cambios todavía son una simulación de frontend."}
      </p>

      <button
        type="submit"
        className="rounded-xl bg-lime-400 px-5 py-3 text-sm font-black text-black transition hover:bg-lime-300"
      >
        Guardar cambios
      </button>
    </div>
  );
}

function SessionCard({
  device,
  location,
  time,
  current = false,
}: {
  device: string;
  location: string;
  time: string;
  current?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#080b0a] p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400">
          ◫
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-black text-white">
              {device}
            </p>

            {current && (
              <span className="rounded-md bg-lime-400/10 px-2 py-1 text-[9px] font-black uppercase text-lime-400">
                Actual
              </span>
            )}
          </div>

          <p className="mt-1 text-xs text-zinc-500">
            {location}
          </p>

          <p className="mt-1 text-[10px] text-zinc-600">
            {time}
          </p>
        </div>
      </div>

      {!current && (
        <button
          type="button"
          className="text-xs font-bold text-zinc-500 transition hover:text-red-300"
        >
          Cerrar sesión
        </button>
      )}
    </div>
  );
}

function DangerZone() {
  return (
    <section className="rounded-3xl border border-red-500/15 bg-red-500/3 p-6 sm:p-8">
      <p className="text-xs font-black uppercase tracking-[0.2em] text-red-300">
        Zona de riesgo
      </p>

      <h2 className="mt-3 text-xl font-black text-white">
        Eliminar cuenta
      </h2>

      <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-500">
        La eliminación de una cuenta será un proceso
        confirmado y no se realizará inmediatamente desde un
        solo botón.
      </p>

      <button
        type="button"
        className="mt-6 rounded-xl border border-red-400/20 px-5 py-3 text-sm font-bold text-red-300 transition hover:bg-red-400/5"
      >
        Solicitar eliminación de cuenta
      </button>
    </section>
  );
}