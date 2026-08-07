const roles = [
  {
    number: "01",
    title: "Jugador",
    subtitle: "Convierte tu talento en una oportunidad.",
    description:
      "Crea tu perfil deportivo, muestra tus mejores jugadas y encuentra visorías que se adapten a tu edad, posición y ubicación.",
    steps: [
      "Crea tu perfil deportivo",
      "Sube videos de tus jugadas",
      "Encuentra visorías verificadas",
      "Sé descubierto por visores",
    ],
  },
  {
    number: "02",
    title: "Padre o tutor",
    subtitle: "Acompaña su sueño de forma segura.",
    description:
      "Cuando el jugador es menor de edad, su padre, madre o tutor administra el perfil y mantiene el control de contactos y oportunidades.",
    steps: [
      "Administra el perfil del menor",
      "Supervisa conversaciones",
      "Autoriza solicitudes a visorías",
      "Controla privacidad y seguridad",
    ],
  },
  {
    number: "03",
    title: "Visor",
    subtitle: "Encuentra talento donde otros no buscan.",
    description:
      "Los visores acreditados pueden descubrir jugadores, crear listas de seguimiento y publicar oportunidades reales dentro de la plataforma.",
    steps: [
      "Verifica identidad e institución",
      "Busca jugadores con filtros",
      "Guarda talento potencial",
      "Publica visorías oficiales",
    ],
  },
];

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="relative border-t border-white/10 bg-[#0b0e0c] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Encabezado */}
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-lime-400">
            Cómo funciona
          </p>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Un camino más corto entre
            <span className="block text-lime-400">
              el talento y la oportunidad.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            Talento de Llano conecta jugadores, familias y profesionales del
            fútbol dentro de un ecosistema diseñado para descubrir talento de
            manera segura.
          </p>
        </div>

        {/* Roles */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {roles.map((role) => (
            <article
              key={role.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111513] p-7 transition duration-300 hover:-translate-y-1 hover:border-lime-400/30"
            >
              {/* Número */}
              <div className="mb-8 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-400 text-sm font-black text-black">
                  {role.number}
                </div>

                <span className="text-xs font-bold uppercase tracking-widest text-zinc-600">
                  Talento de Llano
                </span>
              </div>

              <h3 className="text-2xl font-black text-white">{role.title}</h3>

              <p className="mt-2 font-semibold text-lime-400">
                {role.subtitle}
              </p>

              <p className="mt-5 leading-7 text-zinc-400">
                {role.description}
              </p>

              <div className="my-7 h-px bg-white/10" />

              <ul className="space-y-4">
                {role.steps.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm text-zinc-300"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime-400/10 text-xs font-bold text-lime-400">
                      ✓
                    </span>

                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Mensaje inferior */}
        <div className="mt-12 rounded-3xl border border-lime-400/20 bg-lime-400/5 px-6 py-7 sm:flex sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="font-bold text-white">
              Una plataforma. Un mismo objetivo.
            </p>

            <p className="mt-1 text-sm text-zinc-400">
              Que una oportunidad no dependa de tener contactos para ser visto.
            </p>
          </div>

          <p className="mt-5 text-sm font-bold text-lime-400 sm:mt-0">
            Talento → Visibilidad → Oportunidad
          </p>
        </div>
      </div>
    </section>
  );
}