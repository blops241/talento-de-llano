const filters = [
  "Posición",
  "Edad",
  "Estado",
  "Pierna hábil",
  "Estatura",
  "Disponibilidad",
];

const players = [
  {
    initials: "JM",
    name: "José Martínez",
    position: "DFC",
    age: "17 años",
    state: "Jalisco",
  },
  {
    initials: "AR",
    name: "Andrés Ramírez",
    position: "MCD",
    age: "16 años",
    state: "Nayarit",
  },
  {
    initials: "CL",
    name: "Carlos López",
    position: "DC",
    age: "18 años",
    state: "Colima",
  },
];

export default function Scouts() {
  return (
    <section
      id="visores"
      className="border-t border-white/10 bg-[#0b0e0c] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Mockup */}
          <div className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-[#111513] shadow-2xl">
              <div className="border-b border-white/10 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime-400">
                  Buscar talento
                </p>

                <h3 className="mt-2 text-2xl font-black text-white">
                  Descubre jugadores
                </h3>

                <div className="mt-5 flex h-12 items-center rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-zinc-500">
                  Buscar jugador, posición o región...
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {filters.map((filter) => (
                    <span
                      key={filter}
                      className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-300"
                    >
                      {filter} ↓
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3 p-5">
                <div className="flex items-center justify-between px-2">
                  <p className="text-xs text-zinc-500">
                    124 jugadores encontrados
                  </p>

                  <p className="text-xs font-semibold text-lime-400">
                    Mejor coincidencia
                  </p>
                </div>

                {players.map((player) => (
                  <article
                    key={player.name}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0d100f] p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-400/10 font-black text-lime-400">
                        {player.initials}
                      </div>

                      <div>
                        <p className="font-bold text-white">{player.name}</p>

                        <p className="mt-1 text-xs text-zinc-500">
                          {player.position} · {player.age} · {player.state}
                        </p>
                      </div>
                    </div>

                    <button className="rounded-xl border border-white/10 px-4 py-2 text-xs font-bold text-white transition hover:border-lime-400/30 hover:text-lime-400">
                      Ver perfil
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Texto */}
          <div className="order-1 lg:order-2">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-lime-400">
              Para visores
            </p>

            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Encontrar talento también puede ser
              <span className="block text-lime-400">
                más inteligente.
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
              Los profesionales verificados podrán buscar jugadores según las
              necesidades deportivas de su institución y organizar su proceso
              de scouting desde una sola plataforma.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                "Búsqueda avanzada",
                "Perfiles deportivos",
                "Jugadores guardados",
                "Shortlists",
                "Visorías",
                "Seguimiento",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="font-bold text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}