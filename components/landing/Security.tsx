const securityFeatures = [
  {
    number: "01",
    title: "Visores verificados",
    description:
      "Antes de obtener acceso completo, cada visor deberá comprobar su identidad y su relación profesional con una institución deportiva.",
    detail: "Identidad + relación institucional",
  },
  {
    number: "02",
    title: "Instituciones verificadas",
    description:
      "Los clubes y academias tendrán procesos de validación para reducir perfiles falsos y oportunidades engañosas.",
    detail: "Clubes y academias acreditados",
  },
  {
    number: "03",
    title: "Protección de menores",
    description:
      "Los perfiles de jugadores menores de edad serán administrados por su padre, madre o tutor responsable.",
    detail: "Control parental y privacidad",
  },
  {
    number: "04",
    title: "Comunicación protegida",
    description:
      "Las conversaciones permanecerán dentro de la plataforma y existirán herramientas para bloquear, reportar y revisar conductas sospechosas.",
    detail: "Chat interno y sistema de reportes",
  },
];

export default function Security() {
  return (
    <section
      id="seguridad"
      className="relative overflow-hidden border-t border-white/10 bg-[#080b0a] py-24 sm:py-32"
    >
      {/* Luz decorativa */}
      <div className="absolute right-0 top-1/3 h-100 w-100 rounded-full bg-lime-400/5 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-start gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Texto principal */}
          <div className="lg:sticky lg:top-32">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-lime-400">
              Seguridad y confianza
            </p>

            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Una oportunidad nunca debería
              <span className="block text-lime-400">
                poner a alguien en riesgo.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
              Talento de Llano estará diseñado para reducir perfiles falsos,
              contactos sospechosos y oportunidades poco confiables dentro del
              fútbol.
            </p>

            <div className="mt-10 rounded-3xl border border-lime-400/20 bg-lime-400/5 p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lime-400 font-black text-black">
                  🛡
                </div>

                <div>
                  <p className="font-bold text-white">
                    La seguridad será parte del producto.
                  </p>

                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    No queremos agregar protección después de construir la
                    plataforma. La seguridad de jugadores, familias y visores
                    formará parte del diseño desde el principio.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Características */}
          <div className="grid gap-5">
            {securityFeatures.map((feature) => (
              <article
                key={feature.number}
                className="group rounded-3xl border border-white/10 bg-[#111513] p-6 transition duration-300 hover:border-lime-400/30 sm:p-8"
              >
                <div className="flex gap-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm font-black text-lime-400">
                    {feature.number}
                  </div>

                  <div>
                    <h3 className="text-xl font-black text-white sm:text-2xl">
                      {feature.title}
                    </h3>

                    <p className="mt-3 leading-7 text-zinc-400">
                      {feature.description}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />

                      <span className="text-xs font-semibold text-zinc-300">
                        {feature.detail}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Sistema de confianza */}
        <div className="mt-20 rounded-3xl border border-white/10 bg-[#0d100f] p-6 sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Paso 1
              </p>

              <h3 className="mt-3 text-xl font-black text-white">
                Identidad
              </h3>

              <p className="mt-2 text-sm leading-6 text-zinc-400">
                Confirmamos que la persona que solicita ser visor es quien dice
                ser.
              </p>
            </div>

            <div className="hidden text-2xl text-lime-400 lg:block">→</div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Paso 2
              </p>

              <h3 className="mt-3 text-xl font-black text-white">
                Institución
              </h3>

              <p className="mt-2 text-sm leading-6 text-zinc-400">
                Verificamos su relación con el club, academia u organización
                que representa.
              </p>
            </div>

            <div className="hidden text-2xl text-lime-400 lg:block">→</div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Paso 3
              </p>

              <h3 className="mt-3 text-xl font-black text-lime-400">
                Visor autorizado
              </h3>

              <p className="mt-2 text-sm leading-6 text-zinc-400">
                Solo después podrá aparecer como profesional verificado dentro
                de Talento de Llano.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}