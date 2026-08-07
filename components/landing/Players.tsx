const benefits = [
  "Perfil deportivo completo",
  "Videos y jugadas destacadas",
  "Visorías verificadas",
  "Disponibilidad para oportunidades",
  "Trayectoria y datos deportivos",
];

export default function Players() {
  return (
    <section
      id="jugadores"
      className="relative overflow-hidden border-t border-white/10 bg-[#080b0a] py-24 sm:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* TEXTO */}
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-lime-400">
              Para jugadores
            </p>

            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Tu carrera comienza con
              <span className="block text-lime-400">
                mostrar lo que sabes hacer.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
              Construye una identidad deportiva que permita a visores conocer
              quién eres, dónde juegas y qué puedes aportar dentro de una
              cancha.
            </p>

            <div className="mt-10 space-y-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3 text-zinc-300"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lime-400/10 text-xs font-black text-lime-400">
                    ✓
                  </span>

                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* MOCKUP PERFIL */}
          <div className="relative">
            <div className="rounded-4xl border border-white/10 bg-[#101411] p-6 shadow-2xl shadow-black/40 sm:p-8">

              {/* PERFIL */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl bg-lime-400 text-xl font-black text-black">
                    JP
                  </div>

                  <div>
                    <h3 className="text-2xl font-black text-white">
                      Juan Pérez
                    </h3>

                    <p className="mt-1 text-sm font-bold text-lime-400">
                      DC · EI
                    </p>

                    <p className="mt-1 text-sm text-zinc-400">
                      17 años · Jalisco, México
                    </p>
                  </div>
                </div>

                <span className="w-fit rounded-full border border-lime-400/20 bg-lime-400/10 px-3 py-1.5 text-xs font-bold text-lime-400">
                  ● Disponible
                </span>
              </div>

              {/* DIVISIÓN */}
              <div className="my-7 h-px bg-white/10" />

              {/* DATOS */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs text-zinc-500">
                    Estatura
                  </p>

                  <p className="mt-1 text-lg font-black text-white">
                    1.82 m
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs text-zinc-500">
                    Pierna
                  </p>

                  <p className="mt-1 text-lg font-black text-white">
                    Derecha
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs text-zinc-500">
                    Videos
                  </p>

                  <p className="mt-1 text-lg font-black text-white">
                    12
                  </p>
                </div>
              </div>

              {/* VIDEO */}
              <div className="relative mt-6 flex h-60 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#070908]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(183,255,42,0.08),transparent_45%)]" />

                <button
                  type="button"
                  aria-label="Reproducir video destacado"
                  className="relative flex h-16 w-16 items-center justify-center rounded-full bg-lime-400 text-xl text-black transition hover:scale-105 hover:bg-lime-300"
                >
                  ▶
                </button>
              </div>

              {/* INFO VIDEO */}
              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
                  Video destacado
                </p>

                <p className="mt-2 text-lg font-bold text-white">
                  Gol y movimientos ofensivos
                </p>

                <p className="mt-1 text-sm text-zinc-500">
                  Liga regional · Julio 2026
                </p>
              </div>

              {/* ACCIONES */}
              <div className="mt-6 flex gap-3 border-t border-white/10 pt-6">
                <button
                  type="button"
                  className="flex-1 rounded-xl bg-lime-400 px-5 py-3 text-sm font-black text-black transition hover:bg-lime-300"
                >
                  Ver perfil completo
                </button>

                <button
                  type="button"
                  className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  ♡
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}