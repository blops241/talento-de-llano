import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#0b0e0c] py-24">
      <div className="absolute left-1/2 top-1/2 h-100 w-100 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime-400/10 blur-[140px]" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-lime-400">
          Tu historia puede empezar aquí
        </p>

        <h2 className="mt-5 text-5xl font-black leading-none text-white sm:text-6xl lg:text-7xl">
          TU TALENTO MERECE
          <span className="block text-lime-400">
            UNA OPORTUNIDAD.
          </span>
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-zinc-400">
          Construye tu perfil deportivo y comienza a formar parte de una
          comunidad creada para conectar talento con oportunidades reales.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/registro"
            className="rounded-xl bg-lime-400 px-8 py-4 font-black text-black transition hover:-translate-y-0.5 hover:bg-lime-300"
          >
            Crear mi cuenta
          </Link>

          <Link
            href="#nosotros"
            className="rounded-xl border border-white/10 bg-white/5 px-8 py-4 font-bold text-white transition hover:bg-white/10"
          >
            Conocer nuestra misión
          </Link>
        </div>
      </div>
    </section>
  );
}