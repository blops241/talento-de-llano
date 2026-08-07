const principles = [
  {
    number: "01",
    title: "Visibilidad",
    description:
      "Queremos que la ubicación, los contactos o el tamaño de una ciudad no determinen quién tiene la posibilidad de ser descubierto.",
  },
  {
    number: "02",
    title: "Confianza",
    description:
      "Buscamos construir un entorno donde jugadores, familias, visores e instituciones puedan saber con quién están tratando.",
  },
  {
    number: "03",
    title: "Mérito",
    description:
      "El talento y la trayectoria deportiva deben tener más peso que la popularidad, los seguidores o los contactos.",
  },
];

export default function About() {
  return (
    <section
      id="nosotros"
      className="relative overflow-hidden border-t border-white/10 bg-[#0b0e0c] py-24 sm:py-32"
    >
      {/* Luz decorativa */}
      <div className="absolute -left-40 top-20 h-100 w-100 rounded-full bg-lime-400/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Encabezado */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-lime-400">
              Nosotros
            </p>

            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              El talento no siempre está
              <span className="block text-lime-400">
                donde están los reflectores.
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-lg leading-8 text-zinc-300">
              Talento de Llano nace de una idea simple: existen futbolistas con
              capacidad que muchas veces no tienen los contactos, recursos o
              exposición necesarios para llegar ante la persona correcta.
            </p>

            <p className="mt-6 leading-7 text-zinc-400">
              En canchas de barrio, ligas locales, academias y equipos amateur
              hay jugadores que trabajan todos los días por una oportunidad.
              Queremos crear un espacio donde puedan construir su perfil
              deportivo, mostrar evidencia de su talento y acercarse a
              oportunidades reales.
            </p>
          </div>
        </div>

        {/* Mensaje principal */}
        <div className="mt-20 overflow-hidden rounded-3xl border border-lime-400/20 bg-[#111513]">
          <div className="grid lg:grid-cols-[0.75fr_1.25fr]">
            <div className="flex min-h-64 items-center justify-center border-b border-white/10 bg-lime-400 p-10 lg:border-b-0 lg:border-r">
              <div className="text-center text-black">
                <p className="text-sm font-black uppercase tracking-[0.25em]">
                  Nuestra misión
                </p>

                <p className="mt-5 text-4xl font-black leading-none sm:text-5xl">
                  HACER
                  <span className="block">VISIBLE</span>
                  EL TALENTO.
                </p>
              </div>
            </div>

            <div className="flex items-center p-8 sm:p-10 lg:p-14">
              <div>
                <p className="text-xl font-bold leading-8 text-white sm:text-2xl">
                  Queremos reducir la distancia entre un jugador que merece una
                  oportunidad y un profesional del fútbol que está buscando
                  talento.
                </p>

                <p className="mt-6 leading-7 text-zinc-400">
                  Talento de Llano no pretende reemplazar a entrenadores,
                  academias, clubes o procesos de formación. Queremos crear una
                  herramienta que ayude a que el talento pueda ser encontrado
                  de una manera más accesible, organizada y segura.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Principios */}
        <div className="mt-20">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-lime-400">
              Lo que queremos defender
            </p>

            <h3 className="mt-4 text-3xl font-black text-white sm:text-4xl">
              Tres principios desde el primer día.
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {principles.map((principle) => (
              <article
                key={principle.number}
                className="rounded-3xl border border-white/10 bg-[#111513] p-7 transition duration-300 hover:-translate-y-1 hover:border-lime-400/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-400/10 text-sm font-black text-lime-400">
                  {principle.number}
                </div>

                <h4 className="mt-8 text-2xl font-black text-white">
                  {principle.title}
                </h4>

                <p className="mt-4 leading-7 text-zinc-400">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Promesa */}
        <div className="mt-16 border-l-2 border-lime-400 pl-6 sm:pl-8">
          <p className="max-w-4xl text-2xl font-bold leading-9 text-white sm:text-3xl">
            No queremos prometer contratos.
            <span className="text-lime-400">
              {" "}
              Queremos abrir puertas para que el talento tenga la oportunidad de
              ser visto.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}