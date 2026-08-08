import Link from "next/link";
import AuthHeader from "@/components/auth/AuthHeader";

const roles = [
  {
    id: "jugador",
    label: "Jugador",
    age: "Para mayores de 18 años",
    description:
      "Crea tu perfil deportivo, sube tus mejores jugadas y encuentra oportunidades para mostrar tu talento.",
    href: "/registro/jugador",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-7 w-7"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="m9 8 3-2 3 2-1 4h-4L9 8Z" />
        <path d="m10 12-3 3M14 12l3 3M12 6V3" />
      </svg>
    ),
    features: [
      "Perfil deportivo",
      "Videos y trayectoria",
      "Acceso a visorías",
    ],
  },
  {
    id: "tutor",
    label: "Padre o tutor",
    age: "Para administrar a un menor",
    description:
      "Crea tu cuenta de adulto y administra de manera segura el perfil deportivo de un jugador menor de edad.",
    href: "/registro/tutor",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-7 w-7"
        aria-hidden="true"
      >
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="10" r="2" />
        <path d="M3 19c0-3.2 2.6-5.5 6-5.5s6 2.3 6 5.5" />
        <path d="M15 15c2.8 0 5 1.6 5 4" />
      </svg>
    ),
    features: [
      "Control del perfil",
      "Supervisión de mensajes",
      "Autorización de visorías",
    ],
  },
  {
    id: "visor",
    label: "Visor",
    age: "Para profesionales del fútbol",
    description:
      "Encuentra jugadores, crea listas de seguimiento y publica oportunidades después de verificar tu identidad.",
    href: "/registro/visor",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-7 w-7"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="6" />
        <path d="m16 16 4 4" />
        <path d="M8 11h6M11 8v6" />
      </svg>
    ),
    features: [
      "Verificación profesional",
      "Búsqueda de jugadores",
      "Publicación de visorías",
    ],
  },
];

export default function RegisterPage() {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#080b0a] text-white">
      <AuthHeader />

      {/* Fondo */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-125 w-125 -translate-x-1/2 rounded-full bg-lime-400/8 blur-[150px]" />

        <div className="absolute bottom-0 right-0 h-100 w-100 rounded-full bg-lime-400/4 blur-[130px]" />

        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/20" />
      </div>

      <section className="relative mx-auto flex min-h-dvh max-w-7xl flex-col justify-center px-6 pb-16 pt-32 lg:px-8">
        {/* Encabezado */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-lime-400">
            Crear cuenta
          </p>

          <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            ¿Cómo quieres usar
            <span className="block text-lime-400">
              Talento de Llano?
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            Selecciona el tipo de cuenta que necesitas. Cada experiencia está
            diseñada según el papel que tendrás dentro de la plataforma.
          </p>
        </div>

        {/* Roles */}
        <div className="mx-auto mt-14 grid w-full max-w-6xl gap-5 lg:grid-cols-3">
          {roles.map((role) => (
            <Link
              key={role.id}
              href={role.href}
              className="group relative flex min-h-105 flex-col overflow-hidden rounded-4xl border border-white/10 bg-[#101411] p-7 transition duration-300 hover:-translate-y-1 hover:border-lime-400/40 hover:bg-[#121713]"
            >
              {/* Número decorativo */}
              <div className="absolute right-6 top-4 text-7xl font-black text-white/3 transition group-hover:text-lime-400/5">
                {role.id === "jugador"
                  ? "01"
                  : role.id === "tutor"
                    ? "02"
                    : "03"}
              </div>

              {/* Icono */}
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-400/20 bg-lime-400/10 text-lime-400 transition group-hover:bg-lime-400 group-hover:text-black">
                {role.icon}
              </div>

              <div className="relative mt-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
                  {role.age}
                </p>

                <h2 className="mt-3 text-2xl font-black text-white">
                  {role.label}
                </h2>

                <p className="mt-4 leading-7 text-zinc-400">
                  {role.description}
                </p>
              </div>

              <div className="my-7 h-px bg-white/10" />

              <div className="space-y-3">
                {role.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-sm text-zinc-300"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime-400/10 text-xs font-bold text-lime-400">
                      ✓
                    </span>

                    {feature}
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-8">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition group-hover:border-lime-400/20 group-hover:bg-lime-400 group-hover:text-black">
                  <span className="text-sm font-black">
                    Continuar como {role.label.toLowerCase()}
                  </span>

                  <span className="text-xl transition group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Ayuda */}
        <div className="mx-auto mt-10 flex max-w-2xl items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime-400/10 text-xs font-black text-lime-400">
            i
          </div>

          <p className="text-sm leading-6 text-zinc-400">
            Si el jugador es menor de 18 años, la cuenta deberá ser creada
            mediante la opción{" "}
            <strong className="font-bold text-white">
              Padre o tutor
            </strong>
            .
          </p>
        </div>

        {/* Login */}
        <p className="mt-8 text-center text-sm text-zinc-500">
          ¿Ya tienes una cuenta?{" "}
          <Link
            href="/login"
            className="font-bold text-lime-400 transition hover:text-lime-300"
          >
            Inicia sesión
          </Link>
        </p>
      </section>
    </main>
  );
}