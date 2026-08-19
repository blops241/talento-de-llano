"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import AuthHeader from "@/components/auth/AuthHeader";

type LoginResponse = {
  ok: boolean;
  message?: string;
  redirectTo?: string;
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    const cleanEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!cleanEmail) {
      setError("Ingresa tu correo electrónico.");
      return;
    }

    if (!emailRegex.test(cleanEmail)) {
      setError("Ingresa un correo electrónico válido.");
      return;
    }

    if (!password) {
      setError("Ingresa tu contraseña.");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify({
          email: cleanEmail,
          password,
          rememberMe,
        }),
      });

      const data = (await response.json()) as LoginResponse;

      if (!response.ok || !data.ok) {
        setError(
          data.message ??
            "No fue posible iniciar sesión. Verifica tus datos e inténtalo nuevamente."
        );
        return;
      }

      router.replace(data.redirectTo ?? "/");
      router.refresh();
    } catch (requestError) {
      console.error("Error enviando login:", requestError);
      setError(
        "No pudimos conectar con el servidor. Inténtalo nuevamente."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#080b0a] text-white">
      <AuthHeader />

      {/* Fondo */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-125 w-125 -translate-x-1/2 rounded-full bg-lime-400/7 blur-[150px]" />

        <div className="absolute bottom-0 left-0 h-100 w-100 rounded-full bg-lime-400/3 blur-[130px]" />
      </div>

      <section className="relative mx-auto flex min-h-dvh max-w-7xl items-center px-6 pb-16 pt-32 lg:px-8">
        <div className="grid w-full items-center gap-16 lg:grid-cols-[1fr_480px]">
          {/* IZQUIERDA */}
          <div className="hidden lg:block">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-lime-400">
              Bienvenido de nuevo
            </p>

            <h1 className="mt-5 max-w-2xl text-6xl font-black leading-[0.95] tracking-tight text-white">
              El talento sigue
              <span className="block text-lime-400">
                esperando ser visto.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-zinc-400">
              Accede a tu cuenta para continuar construyendo tu perfil,
              administrar jugadores o descubrir nuevo talento.
            </p>

            <div className="mt-10 grid max-w-xl gap-4">
              <Feature
                number="01"
                title="Jugadores"
                text="Mantén actualizado tu perfil deportivo y encuentra nuevas oportunidades."
              />

              <Feature
                number="02"
                title="Padres y tutores"
                text="Administra perfiles de menores y supervisa su actividad dentro de la plataforma."
              />

              <Feature
                number="03"
                title="Visores"
                text="Busca talento, administra seguimientos y accede a herramientas profesionales."
              />
            </div>
          </div>

          {/* LOGIN */}
          <div>
            <div className="rounded-4xl border border-white/10 bg-[#101411] p-6 shadow-2xl shadow-black/40 sm:p-8">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.22em] text-lime-400 lg:hidden">
                  Bienvenido
                </p>

                <h2 className="mt-2 text-3xl font-black text-white sm:text-4xl lg:mt-0">
                  Iniciar sesión
                </h2>

                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  Ingresa con el correo y contraseña asociados a tu cuenta.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-8">
                {/* EMAIL */}
                <label className="block">
                  <span className="text-sm font-bold text-zinc-200">
                    Correo electrónico
                  </span>

                  <input
                    type="email"
                    autoComplete="email"
                    disabled={isSubmitting}
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setError("");
                    }}
                    className="input mt-2"
                    placeholder="tu@correo.com"
                  />
                </label>

                {/* CONTRASEÑA */}
                <label className="mt-6 block">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-bold text-zinc-200">
                      Contraseña
                    </span>

                    <button
                      type="button"
                      className="text-xs font-bold text-lime-400 transition hover:text-lime-300"
                      onClick={() => {
                        alert(
                          "Construiremos la recuperación de contraseña cuando conectemos el sistema de autenticación."
                        );
                      }}
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>

                  <div className="relative mt-2">
                    <input
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      disabled={isSubmitting}
                      value={password}
                      onChange={(event) => {
                        setPassword(event.target.value);
                        setError("");
                      }}
                      className="input pr-20"
                      placeholder="Tu contraseña"
                    />

                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() =>
                        setShowPassword((current) => !current)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-zinc-500 transition hover:text-white"
                    >
                      {showPassword ? "Ocultar" : "Mostrar"}
                    </button>
                  </div>
                </label>

                {/* RECORDAR */}
                <label className="mt-5 flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    disabled={isSubmitting}
                    onChange={(event) =>
                      setRememberMe(event.target.checked)
                    }
                    className="h-4 w-4 accent-lime-400"
                  />

                  <span className="text-sm text-zinc-400">
                    Mantener mi sesión iniciada
                  </span>
                </label>

                {/* ERROR */}
                {error && (
                  <div className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3">
                    <p className="text-sm font-semibold text-red-300">
                      {error}
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-7 flex h-13 w-full items-center justify-center rounded-xl bg-lime-400 px-6 text-sm font-black text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Iniciando sesión..." : "Iniciar sesión"}
                </button>
              </form>

              {/* SEPARADOR */}
              <div className="my-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />

                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-600">
                  O
                </span>

                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* REGISTRO */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
                <p className="text-sm text-zinc-400">
                  ¿Todavía no tienes una cuenta?
                </p>

                <Link
                  href="/registro"
                  className="mt-3 inline-flex font-black text-lime-400 transition hover:text-lime-300"
                >
                  Crear cuenta →
                </Link>
              </div>

              {/* SEGURIDAD */}
              <div className="mt-6 flex items-start gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-xs">
                  🔒
                </div>

                <p className="text-xs leading-5 text-zinc-600">
                  Nunca solicitaremos tu contraseña por mensaje, correo
                  electrónico o fuera de Talento de Llano.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Feature({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border border-white/10 bg-white/3 p-5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lime-400/10 text-xs font-black text-lime-400">
        {number}
      </div>

      <div>
        <p className="font-bold text-white">
          {title}
        </p>

        <p className="mt-1 text-sm leading-6 text-zinc-500">
          {text}
        </p>
      </div>
    </div>
  );
}